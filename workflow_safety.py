"""Local workflow safeguards; standard library only."""
import json
import secrets
import shutil
import tempfile
import threading
import time
from collections import OrderedDict
from pathlib import Path


class AnalysisStore:
    """Bounded, expiring server-side analysis records keyed by opaque tokens."""

    def __init__(self, limit=32, ttl=1800):
        self.limit = limit
        self.ttl = ttl
        self._records = OrderedDict()
        self._lock = threading.Lock()

    def put(self, analysis):
        token = secrets.token_urlsafe(32)
        with self._lock:
            self._records[token] = (time.monotonic() + self.ttl, analysis)
            while len(self._records) > self.limit:
                self._records.popitem(last=False)
        return token

    def get(self, token):
        if not isinstance(token, str) or len(token) > 128:
            return None
        with self._lock:
            record = self._records.get(token)
            if record is None:
                return None
            if record[0] <= time.monotonic():
                del self._records[token]
                return None
            return record[1]


def validate_selection(analysis, indices, title_index):
    keywords = [kw['keyword'] for kw in analysis['high_revenue_keywords']]
    keywords.extend(analysis['longtail_keywords'])
    titles = analysis['recommended_titles']
    if not isinstance(indices, list) or not indices or len(indices) > len(keywords):
        raise ValueError('Select at least one valid keyword')
    if any(type(i) is not int or not 0 <= i < len(keywords) for i in indices):
        raise ValueError('Invalid keyword index')
    if len(set(indices)) != len(indices):
        raise ValueError('Duplicate keyword index')
    if type(title_index) is not int or not 0 <= title_index < len(titles):
        raise ValueError('Invalid title index')
    return [keywords[i] for i in indices], titles[title_index]['title']


def save_unique_script(directory, data, filename=None):
    directory = Path(directory)
    directory.mkdir(parents=True, exist_ok=True)
    if filename is None:
        filename = 'keyword_selected_' + time.strftime('%Y%m%d_%H%M%S') + '_' + secrets.token_hex(6) + '.json'
    if not isinstance(filename, str) or '/' in filename or '\\' in filename or Path(filename).name != filename or Path(filename).suffix.lower() != '.json':
        raise ValueError('Expected a plain JSON filename')
    payload = json.dumps(data, ensure_ascii=False, indent=2, allow_nan=False)
    path = directory / filename
    with path.open('x', encoding='utf-8') as dest:
        dest.write(payload + '\n')
    return str(path)


def archive_pair(pair, completed_dir):
    """Preserve both inputs and use an exclusive per-job archive directory."""
    sources = [Path(pair['image']), Path(pair['script'])]
    if any(not p.is_file() or p.is_symlink() for p in sources):
        raise ValueError('Expected two existing regular input files')
    if sources[0].name == sources[1].name:
        raise ValueError('Archive inputs must have different filenames')
    completed_dir = Path(completed_dir)
    completed_dir.mkdir(parents=True, exist_ok=True)
    target = Path(tempfile.mkdtemp(prefix='job-', dir=completed_dir))
    moved = []
    try:
        for source in sources:
            dest = target / source.name
            shutil.move(str(source), str(dest))
            moved.append((source, dest))
    except Exception:
        for source, dest in reversed(moved):
            if not source.exists() and dest.exists():
                shutil.move(str(dest), str(source))
        if not any(target.iterdir()):
            target.rmdir()
        raise
    return target
