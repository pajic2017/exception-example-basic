"""Compile, run and bundle the lessons for GitHub Pages with Python 3 and JDK 11+."""
from pathlib import Path
from subprocess import run, check_output
from tempfile import TemporaryDirectory
import json, zipfile
folder = Path(__file__).resolve().parent
files = sorted(folder.glob('*.java'))
with TemporaryDirectory() as tmp:
    run(['javac', '--release', '11', '-d', tmp, *files], check=True)
    data = {f.stem: [f.read_text(), check_output(['java', '-cp', tmp, f.stem], text=True)] for f in files}
(folder/'examples.js').write_text('const examples = ' + json.dumps(data, indent=2) + ';\n')
with zipfile.ZipFile(folder/'JavaBasics.zip', 'w') as archive:
    for f in files:
        archive.write(f, f.name)
