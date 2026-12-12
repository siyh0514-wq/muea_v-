"""Regression tests for honest workflow status; no network or API credentials."""
import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch, Mock

from main import YouTubeAutomation


class WorkflowStatusTests(unittest.TestCase):
    def setUp(self):
        self.app = YouTubeAutomation.__new__(YouTubeAutomation)

    def test_unimplemented_research_does_not_claim_availability(self):
        result = self.app.research_product({})
        self.assertIsNone(result["selling"])
        self.assertEqual(result["platforms"], [])
        self.assertEqual(result["status"], "unverified")

    def test_unimplemented_upload_does_not_return_fake_url(self):
        self.assertIsNone(self.app.upload_to_youtube("video.mp4", "thumb.png", {}))

    def test_missing_keys_noninteractive_does_not_prompt(self):
        with patch.dict(os.environ, {"GEMINI_API_KEY": "", "DID_API_KEY": ""}):
            with patch("sys.stdin.isatty", return_value=False):
                with patch("builtins.input", side_effect=AssertionError("Must not prompt")):
                    self.app.check_api_keys()

    def test_missing_keys_closed_interactive_input(self):
        with patch.dict(os.environ, {"GEMINI_API_KEY": "", "DID_API_KEY": ""}):
            with patch("sys.stdin.isatty", return_value=True):
                with patch("builtins.input", side_effect=EOFError):
                    self.app.check_api_keys()

    def test_offline_preview_and_thumbnail_preserve_extension(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            original = Path.cwd()
            try:
                os.chdir(root)
                for extension in (".png", ".jpg"):
                    source = root / ("sample" + extension)
                    source.write_bytes(b"fixture")
                    with patch.dict(os.environ, {"DID_API_KEY": ""}):
                        preview = Path(self.app.create_video_with_did(source, "Demo", "voice"))
                    thumb = Path(self.app.create_thumbnail(source, {}))
                    for output in (preview, thumb):
                        self.assertEqual(output.suffix, extension)
                        self.assertEqual(output.read_bytes(), source.read_bytes())
                    self.assertTrue(source.exists())
            finally:
                os.chdir(original)

    def test_preview_and_failure_preserve_inputs(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            image = root / "sample.jpg"
            image.write_bytes(b"preview")
            script = root / "sample.json"
            script.write_text(json.dumps({"title": "Example", "script_text": "Demo"}))
            pair = {"name": "sample", "image": image, "script": script}
            for result in (None, str(image), str(root / "missing.mp4")):
                with self.subTest(result=result):
                    self.app.analyze_image_with_gemini = Mock(return_value={"is_product": False})
                    self.app.optimize_keywords = Mock(return_value={"title": "Example", "hashtags": []})
                    self.app.create_thumbnail = Mock(return_value=str(image))
                    self.app.create_video_with_did = Mock(return_value=result)
                    self.app.save_metadata = Mock(return_value="metadata.json")
                    self.app.upload_to_youtube = Mock(return_value=None)
                    self.app.move_to_completed = Mock()
                    with patch.dict(os.environ, {"YOUTUBE_CLIENT_ID": "test"}):
                        output = self.app.process_file_pair(pair)
                    self.assertFalse(output["video_ready"])
                    self.assertIsNone(output["youtube_url"])
                    self.app.move_to_completed.assert_not_called()
                    self.app.upload_to_youtube.assert_not_called()
                    self.assertTrue(image.exists())
                    self.assertTrue(script.exists())


if __name__ == "__main__":
    unittest.main()
