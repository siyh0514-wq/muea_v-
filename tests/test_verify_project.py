import tempfile
import unittest
from pathlib import Path
from verify_project import verify


class PreflightTests(unittest.TestCase):
    def test_valid_and_broken_tree(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'main.py').write_text('value = 1\n')
            (root / 'config.json').write_text('{}\n')
            folder = root / '.agents' / 'skills' / 'test-skill'
            folder.mkdir(parents=True)
            (folder / 'SKILL.md').write_text('---\nname: test-skill\ndescription: Test skill.\n---\n# Test\n')
            self.assertEqual(verify(root), ({'python': 1, 'json': 1, 'skills': 1}, []))
            (root / 'main.py').write_text('def broken(:\n')
            (root / 'config.json').write_text('{')
            (folder / 'SKILL.md').write_text('---\nname: wrong-name\ndescription: Test skill.\n---\n# Test\n')
            counts, errors = verify(root)
            self.assertEqual(len(errors), 3)

    def test_broken_local_link(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'main.py').write_text('pass\n')
            (root / 'config.json').write_text('{}\n')
            folder = root / '.agents' / 'skills' / 'test-skill'
            folder.mkdir(parents=True)
            (folder / 'SKILL.md').write_text('---\nname: test-skill\ndescription: Test skill.\n---\n[Missing](references/missing.md)\n')
            self.assertTrue(any('broken or out-of-repository link' in e for e in verify(root)[1]))


if __name__ == '__main__':
    unittest.main()
