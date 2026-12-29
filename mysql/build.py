"""Run with python3 mysql/build.py [mysql client options] practice_database."""
import json, re, subprocess, sys
from pathlib import Path
folder = Path(__file__).resolve().parent
setup, *queries = re.split(r'^-- [1-7]\. .*\n', (folder/'cafe.sql').read_text(), flags=re.M)
examples = {}
for i, query in enumerate(queries, 1):
    sql = setup + query
    result = subprocess.check_output(['mysql', '--table', *sys.argv[1:]], input=sql, text=True)
    examples[i] = [sql.strip() if i==1 else query.strip(), result.strip()]
(folder/'examples.js').write_text('const examples = '+json.dumps(examples,indent=2)+';\n')
