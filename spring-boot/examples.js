const examples = [
  [
    "package cafe;\n\nimport org.springframework.boot.SpringApplication;\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class CafeApplication {\n    public static void main(String[] args) {\n        SpringApplication.run(CafeApplication.class, args);\n    }\n}\n",
    "GET /hello\nWelcome, guest!"
  ],
  [
    "@GetMapping(\"/hello\")\n    public String hello(@RequestParam(defaultValue = \"guest\") String name) {\n        return \"Welcome, \" + name + \"!\";\n    }",
    "GET /hello?name=Ana\nWelcome, Ana!"
  ],
  [
    "public record Drink(int id, String name, int cents) {}\n\n    public List<Drink> menu() {\n        return List.of(\n            new Drink(1, \"Tea\", 200),\n            new Drink(2, \"Coffee\", 350)\n        );\n    }\n\n@GetMapping(\"/menu\")\n    public List<Drink> menu() {\n        return service.menu();\n    }",
    "GET /menu\n[{\"id\":1,\"name\":\"Tea\",\"cents\":200},\n {\"id\":2,\"name\":\"Coffee\",\"cents\":350}]"
  ],
  [
    "@RestController\npublic class CafeController {\n    private final MenuService service;\n\n    public CafeController(MenuService service) {\n        this.service = service;\n    }\n}\n\n@Service\npublic class MenuService {\n    // menu and find methods\n}",
    "GET /menu/2\n{\"id\":2,\"name\":\"Coffee\",\"cents\":350}"
  ],
  [
    "@GetMapping(\"/menu/{id}\")\n    public ResponseEntity<Drink> drink(@PathVariable int id) {\n        Drink item = service.find(id);\n        if (item == null) {\n            return ResponseEntity.notFound().build();\n        }\n        return ResponseEntity.ok(item);\n    }",
    "GET /menu/99\nHTTP 404 Not Found"
  ],
  [
    "public record Order(int id, int cups) {}\n    public record Quote(int totalCents) {}\n\n    @PostMapping(\"/quote\")\n    public ResponseEntity<Quote> quote(@RequestBody Order order) {\n        if (order.cups() < 1 || order.cups() > 20) {\n            return ResponseEntity.badRequest().build();\n        }\n        Drink item = service.find(order.id());\n        if (item == null) {\n            return ResponseEntity.notFound().build();\n        }\n        return ResponseEntity.ok(new Quote(item.cents() * order.cups()));\n    }",
    "POST /quote\n{\"id\":2,\"cups\":3}\n\nHTTP 200 OK\n{\"totalCents\":1050}"
  ],
  [
    "curl -i -H 'Content-Type: application/json' \\\n  -d '{\"id\":1,\"cups\":0}' \\\n  http://127.0.0.1:8080/quote",
    "HTTP 400 Bad Request"
  ]
];
