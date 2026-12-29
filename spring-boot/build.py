"""Rebuild lesson excerpts and the student ZIP with python3 spring-boot/build.py."""
import json, zipfile
from pathlib import Path
root = Path(__file__).resolve().parent
src = root/'cafe/src/main/java/cafe'
app, controller, service = [(src/(name+'.java')).read_text() for name in ['CafeApplication','CafeController','MenuService']]
def excerpt(text, start, end=None):
    return text[text.index(start):text.index(end) if end else -2].strip()
examples = [
    [app, 'GET /hello\nWelcome, guest!'],
    [excerpt(controller,'@GetMapping("/hello")','@GetMapping("/menu")'), 'GET /hello?name=Ana\nWelcome, Ana!'],
    [excerpt(service, 'public record','public Drink find')+'\n\n'+excerpt(controller,'@GetMapping("/menu")','@GetMapping("/menu/{id}")'), 'GET /menu\n[{"id":1,"name":"Tea","cents":200},\n {"id":2,"name":"Coffee","cents":350}]'],
    [excerpt(controller,'@RestController','@GetMapping')+'\n}\n\n'+excerpt(service,'@Service','public record')+'\n    // menu and find methods\n}', 'GET /menu/2\n{"id":2,"name":"Coffee","cents":350}'],
    [excerpt(controller,'@GetMapping("/menu/{id}")','public record'), 'GET /menu/99\nHTTP 404 Not Found'],
    [excerpt(controller,'public record Order'), 'POST /quote\n{"id":2,"cups":3}\n\nHTTP 200 OK\n{"totalCents":1050}'],
    ["""curl -i -H 'Content-Type: application/json' \\
  -d '{"id":1,"cups":0}' \\
  http://127.0.0.1:8080/quote""", 'HTTP 400 Bad Request']
]
(root/'examples.js').write_text('const examples = '+json.dumps(examples,indent=2)+';\n')
with zipfile.ZipFile(root/'CafeAPI.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in [root/'cafe/pom.xml',root/'cafe/README.md',*(root/'cafe/src').rglob('*')]:
        if f.is_file():
            z.write(f,f.relative_to(root))
