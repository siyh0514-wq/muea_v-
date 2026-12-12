#!/usr/bin/env python3
"""Offline source and Agent Skills preflight; never accesses APIs or changes files."""
import argparse
import json
import re
import sys
from pathlib import Path

EXCLUDED = {'.git', '.venv', 'venv', 'node_modules', '__pycache__', 'output', 'input', '.pytest_cache'}


def checked_paths(root, suffix):
    for path in sorted(root.rglob('*' + suffix)):
        if not any(part in EXCLUDED for part in path.relative_to(root).parts) and path.is_file():
            yield path


def verify(root):
    errors = []
    counts = {'python': 0, 'json': 0, 'skills': 0}
    for path in checked_paths(root, '.py'):
        counts['python'] += 1
        try:
            compile(path.read_bytes(), str(path), 'exec')
        except (OSError, SyntaxError, ValueError) as exc:
            errors.append(f'{path.relative_to(root)}: {exc}')
    for path in checked_paths(root, '.json'):
        counts['json'] += 1
        try:
            json.loads(path.read_text(encoding='utf-8-sig'))
        except (OSError, ValueError) as exc:
            errors.append(f'{path.relative_to(root)}: invalid JSON ({exc})')
    skills = root / '.agents' / 'skills'
    names = set()
    for folder in sorted(skills.iterdir()) if skills.is_dir() else []:
        if not folder.is_dir():
            continue
        path = folder / 'SKILL.md'
        counts['skills'] += 1
        names.add(folder.name)
        try:
            text = path.read_text(encoding='utf-8')
            if not text.startswith('---\n') or '\n---\n' not in text[4:]:
                raise ValueError('missing YAML frontmatter')
            front = text.split('\n---\n', 1)[0]
            name = re.search(r'^name:\s*([a-z0-9-]+)\s*$', front, re.M)
            desc = re.search(r'^description:\s*(.+)$', front, re.M)
            if not name or name.group(1) != folder.name or not desc:
                raise ValueError('name must match folder and description must exist')
            if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', folder.name) or len(folder.name) > 64:
                raise ValueError('invalid skill name')
            if len(desc.group(1).strip('"\'')) > 1024:
                raise ValueError('description is too long')
            # Verify local Markdown links, without attempting remote downloads.
            for target in re.findall(r'\]\(([^)]+)\)', text):
                if ':' in target or target.startswith('#'):
                    continue
                rel = target.split('#', 1)[0]
                dest = (folder / rel).resolve()
                if not dest.is_relative_to(root.resolve()) or not dest.exists():
                    raise ValueError(f'broken or out-of-repository link: {rel}')
        except (OSError, ValueError) as exc:
            errors.append(f'{path.relative_to(root)}: {exc}')
    cases = skills / 'skill-evaluation' / 'evals' / 'cases.json'
    if cases.is_file():
        try:
            raw = json.loads(cases.read_text(encoding='utf-8'))
            seen = set()
            for case in raw['cases']:
                case_id, route = case['id'], case['route']
                if not isinstance(case_id, str) or case_id in seen or route not in names or not case.get('expected'):
                    raise ValueError('duplicate/invalid case or missing skill route')
                seen.add(case_id)
        except (OSError, ValueError, KeyError, TypeError) as exc:
            errors.append(f'{cases.relative_to(root)}: {exc}')
    roster = root / 'config' / 'employee_roster.json'
    if roster.is_file():
        try:
            raw = json.loads(roster.read_text(encoding='utf-8'))
            ids = [r['id'] for r in raw['roles']]
            if len(ids) != len(set(ids)) or set(ids + [raw['manager']]) != names:
                raise ValueError('Employee roster does not match skill directories')
            if not (root / 'people_operations.cjs').is_file():
                raise ValueError('Missing staffing planner')
        except (OSError, ValueError, KeyError, TypeError) as exc:
            errors.append(f'Employee roster: {exc}')
    if not all(counts.values()):
        errors.append('Missing Python, JSON or skill files; run against the actual repository root')
    return counts, errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parent)
    args = parser.parse_args()
    counts, errors = verify(args.root.resolve())
    print(json.dumps({'status': 'failed' if errors else 'passed', 'checked': counts, 'errors': errors, 'scope': 'source syntax and skill structure only'}, ensure_ascii=False, indent=2))
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
