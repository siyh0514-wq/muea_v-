import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from workflow_safety import AnalysisStore, archive_pair, save_unique_script, validate_selection


class SafetyTests(unittest.TestCase):
    def setUp(self):
        self.analysis = {'high_revenue_keywords': [{'keyword': 'A'}], 'longtail_keywords': ['B'], 'recommended_titles': [{'title': 'T'}]}

    def test_valid_selection(self):
        self.assertEqual(validate_selection(self.analysis, [0, 1], 0), (['A', 'B'], 'T'))

    def test_reject_negative_boolean_string_duplicate_and_out_of_range_indices(self):
        for indices, title in [([-1], 0), ([True], 0), (['0'], 0), ([0, 0], 0), ([2], 0), ([0], -1), ([0], True), ([0], 1)]:
            with self.subTest(indices=indices, title=title), self.assertRaises(ValueError):
                validate_selection(self.analysis, indices, title)

    def test_store_isolation_and_capacity(self):
        store = AnalysisStore(limit=2)
        a, b = store.put({'a': 1}), store.put({'b': 2})
        self.assertEqual(store.get(a), {'a': 1})
        self.assertEqual(store.get(b), {'b': 2})
        store.put({'c': 3})
        self.assertIsNone(store.get(a))
        self.assertIsNone(store.get([]))

    def test_store_expiry(self):
        store = AnalysisStore(ttl=1)
        with patch('workflow_safety.time.monotonic', return_value=0):
            token = store.put(self.analysis)
        with patch('workflow_safety.time.monotonic', return_value=2):
            self.assertIsNone(store.get(token))

    def test_unique_save_and_path_rejection(self):
        with tempfile.TemporaryDirectory() as tmp:
            a = save_unique_script(tmp, {'x': 1})
            b = save_unique_script(tmp, {'x': 2})
            self.assertNotEqual(a, b)
            self.assertEqual(json.loads(Path(a).read_text()), {'x': 1})
            for name in ('../outside.json', 'a/b.json', 'a\\b.json', 'a.txt'):
                with self.subTest(name=name), self.assertRaises(ValueError):
                    save_unique_script(tmp, {}, name)
            save_unique_script(tmp, {}, 'fixed.json')
            with self.assertRaises(FileExistsError):
                save_unique_script(tmp, {'overwrite': True}, 'fixed.json')

    def test_archive_does_not_overwrite_previous_job(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            image, script = root/'same.jpg', root/'same.json'
            out = root/'completed'
            for value in (b'first', b'second'):
                image.write_bytes(value)
                script.write_bytes(value)
                target = archive_pair({'image': image, 'script': script}, out)
                self.assertEqual((target/'same.jpg').read_bytes(), value)
                self.assertFalse(image.exists())
                self.assertFalse(script.exists())
            self.assertEqual({p.read_bytes() for p in out.glob('*/same.jpg')}, {b'first', b'second'})

    def test_missing_archive_input_preserves_other_input(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            image = root/'same.jpg'
            image.write_bytes(b'original')
            with self.assertRaises(ValueError):
                archive_pair({'image': image, 'script': root/'missing.json'}, root/'completed')
            self.assertEqual(image.read_bytes(), b'original')

    def test_archive_rollback_on_second_move_failure(self):
        import shutil
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            image, script = root/'same.jpg', root/'same.json'
            image.write_bytes(b'image')
            script.write_bytes(b'script')
            real_move = shutil.move
            def move(src, dest):
                if Path(src) == script:
                    raise OSError('simulated move failure')
                return real_move(src, dest)
            with patch('workflow_safety.shutil.move', side_effect=move), self.assertRaises(OSError):
                archive_pair({'image': image, 'script': script}, root/'completed')
            self.assertEqual(image.read_bytes(), b'image')
            self.assertEqual(script.read_bytes(), b'script')


if __name__ == '__main__':
    unittest.main()
