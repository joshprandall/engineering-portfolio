"""Build a local Learn overlay from the inspected OSU snapshot. No network or server writes."""
from hashlib import sha256
from pathlib import Path
import argparse
import json

ROOT = Path(__file__).resolve().parents[1]
PAGES = ('learn.html', 'lesson.html', 'learn-browse.html', 'learn-glossary.html',
         'learn-labs.html', 'learn-map.html', 'learn-mastery.html', 'learn-paths.html',
         'learn-practice.html', 'learn-verify.html')
REPLACE = ('knowledge-data.js', 'knowledge.js')
ADDITIONS = ('learning-guides.js', 'learning-cases.js', 'learning-practice.js', 'learning-playback.js',
             'learning-practice.css', 'learning-lab-index.js', 'learn-workshop.html',
             'learning-workshop.css', 'learning-workshop.js',
             'deep-learning/ai/model-evaluation.json', 'deep-learning/robotics/controls.json',
             'deep-learning/robotics/advanced-controls.json', 'deep-learning/robotics/field-estimation.json')
# Combined SHA-256 over sorted relative names and raw file hashes, 2026-12-28.
BASELINE = '29313fb7a51f316ce8ed0602264c5df50ec4677641160549559f9fe813cadaa0'
LAYOUT = {
    'site-navigation.js': '147a1c422a4ef4490cfc10e092f2eec6f2b303ff84ab02c631667b2721ee2349',
    'quantum-cube.js': 'e841b335e77b7745d11cdf11963601681276aa750a8efc79da9ff3eefd776c16'
}


def snapshot_files():
    index = 'deep-learning/index.json'
    packs = ['deep-learning/' + path for path in json.loads((ROOT / index).read_text()).values()]
    return [*PAGES, *REPLACE, index, *packs]


def fingerprint(snapshot):
    digest = sha256()
    for name in sorted(snapshot_files()):
        digest.update(name.encode() + b'\0' + sha256((snapshot / name).read_bytes()).digest())
    return digest.hexdigest()


def page(name, data):
    text = data.decode().replace('20260929-ambience-phone-v2', '20261002-audio-planets-v4')
    text = text.replace('20260929-glass-controls', '20261109-site-uniform-v1')
    if name == 'learn.html':
        text = text.replace('src="solar-navigation.js"',
                            'src="solar-v7-isolated-20261109/solar-navigation.js?v=20261109-solar-v8-home-stage"')
        text = text.replace('</head>', '<!-- solar-v7-isolated-20261109 --></head>')
    return text.encode()


def stage(snapshot, output, with_layout=False):
    if output.exists() or snapshot in output.resolve().parents:
        raise ValueError('Choose a new local directory outside the captured site.')
    if fingerprint(snapshot) != BASELINE:
        raise ValueError('Snapshot differs from the inspected Learn release. Compare the changes first.')
    files = {}
    if with_layout:
        for name, expected in LAYOUT.items():
            if sha256((snapshot / name).read_bytes()).hexdigest() != expected:
                raise ValueError('Shared script has changed since inspection: ' + name)
            files[name] = (ROOT / name).read_bytes()
    # These two previously deployed paths also have newer, audited Learn interfaces.
    for name,expected in {
        'learning-next.js':'4022294b21e2c0308ea45ea839ddaf1ce81207a6f314d4737066c453c2a1a8ae',
        'learn-capstones.html':'3493f6217703672c67276d6fde87e1216ab8f94aae6eefb6aaecc4cf149129c5',
    }.items():
        if sha256((snapshot / name).read_bytes()).hexdigest() != expected:
            raise ValueError('Learn dependency has changed since inspection: ' + name)
        files[name]=(ROOT / name).read_bytes()
    for name in snapshot_files() + list(ADDITIONS):
        data = (ROOT / name).read_bytes()
        current = snapshot / name
        if name in ADDITIONS and current.exists():
            raise ValueError('New path already exists in the snapshot: ' + name)
        if name.endswith('.html'):
            data = page(name, data)
        if not current.exists() or current.read_bytes() != data:
            files[name] = data
    output.mkdir(parents=True)
    for name, data in files.items():
        path = output / name
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_bytes(data)
    return len(files)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('snapshot', type=Path, help='Local copy of the inspected OSU Learn files')
    parser.add_argument('output', type=Path, help='New local directory for changed files only')
    parser.add_argument('--with-layout', action='store_true', help='Include both verified shared layout changes')
    args = parser.parse_args()
    print('Staged', stage(args.snapshot.resolve(), args.output.resolve(), args.with_layout), 'files for local preview.')
