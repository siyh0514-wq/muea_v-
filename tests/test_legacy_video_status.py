"""Run selected legacy methods without installing live API dependencies."""
import ast
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch, Mock

SOURCE = Path(__file__).resolve().parents[1] / 'auto_video_creator.py'


def isolated_class():
    module = ast.parse(SOURCE.read_text(encoding='utf-8'))
    klass = next(n for n in module.body if isinstance(n, ast.ClassDef) and n.name == 'AutoVideoCreator')
    methods = {'create_high_quality_video', 'process_all_images'}
    klass.body = [n for n in klass.body if isinstance(n, ast.FunctionDef) and n.name in methods]
    scope = {'os': os, 'json': __import__('json'), 'Path': Path}
    exec(compile(ast.Module(body=[klass], type_ignores=[]), str(SOURCE), 'exec'), scope)
    return scope['AutoVideoCreator']


class LegacyVideoTests(unittest.TestCase):
    def test_missing_key_does_not_claim_mp4(self):
        app = isolated_class()()
        app.quality = 'high'
        with tempfile.TemporaryDirectory() as root:
            previous = Path.cwd()
            try:
                os.chdir(root)
                image = Path('sample.jpg')
                image.write_bytes(b'fixture')
                with patch.dict(os.environ, {'DID_API_KEY': ''}):
                    result = app.create_high_quality_video(image, {'version_id': 'a'}, {})
                self.assertIsNone(result)
                self.assertFalse(list(Path('output/videos').glob('*.mp4')))
                self.assertTrue(list(Path('output/videos').glob('*.json')))
                self.assertTrue(image.is_file())
            finally:
                os.chdir(previous)

    def test_incomplete_batch_preserves_image(self):
        app = isolated_class()()
        app.auto_generate_from_image = Mock(return_value={'all_video_ready': False, 'videos': []})
        with tempfile.TemporaryDirectory() as root:
            previous = Path.cwd()
            try:
                os.chdir(root)
                folder = Path('input/images')
                folder.mkdir(parents=True)
                image = folder / 'sample.jpg'
                image.write_bytes(b'fixture')
                self.assertEqual(len(app.process_all_images()), 1)
                self.assertEqual(image.read_bytes(), b'fixture')
            finally:
                os.chdir(previous)


if __name__ == '__main__':
    unittest.main()
