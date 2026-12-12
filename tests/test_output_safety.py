import ast
import json
import os
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load_methods(filename, cls, methods):
    tree = ast.parse((ROOT / filename).read_text(encoding='utf-8'))
    node = next(n for n in tree.body if isinstance(n, ast.ClassDef) and n.name == cls)
    node.body = [n for n in node.body if isinstance(n, ast.FunctionDef) and n.name in methods]
    scope = {'Path': Path, 'json': json, 'tempfile': tempfile}
    exec(compile(ast.Module(body=[node], type_ignores=[]), filename, 'exec'), scope)
    return scope[cls]()


class OutputSafetyTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.previous = Path.cwd()
        os.chdir(self.temp.name)
        self.addCleanup(self.temp.cleanup)
        self.addCleanup(os.chdir, self.previous)

    def test_shorts_unsafe_names_remain_data_and_no_overwrite(self):
        app = load_methods('shorts_creator.py', 'ShortFormCreator', {'_save_result', '_generate_youtube_upload_link'})
        app.platform, app.language, app.video_length = 'youtube', 'ko', 30
        self.assertEqual(app._generate_youtube_upload_link('demo', [], ''), 'https://studio.youtube.com/')
        data = {'product': '../../outside', 'script': [{'narration': 'demo'}], 'youtube_upload_url': 'https://studio.youtube.com/'}
        app._save_result(data)
        app._save_result(data)
        stories = list(Path('output/shorts').glob('job-*/story.json'))
        self.assertEqual(len(stories), 2)
        self.assertTrue(all(json.loads(p.read_text())['product'] == '../../outside' for p in stories))
        self.assertEqual(len(list(Path('output/shorts').glob('job-*/youtube_upload_info.txt'))), 2)
        self.assertFalse(Path('outside_youtube_ko_30s.json').exists())

    def test_localization_unique_batches(self):
        app = load_methods('multilingual_selector.py', 'MultilingualKeywordSelector', {'save_versions'})
        data = [{'language': '../../outside', 'version_id': '../x'}]
        a, b = app.save_versions(data), app.save_versions(data)
        self.assertNotEqual(a, b)
        for p in a+b:
            self.assertTrue(Path(p).resolve().is_relative_to(Path('input/scripts/versions').resolve()))
            self.assertEqual(json.loads(Path(p).read_text()), data[0])
        self.assertEqual(app.save_versions([]), [])


if __name__ == '__main__':
    unittest.main()
