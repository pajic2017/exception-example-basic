package cafe;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import cafe.MenuService.Drink;

@RestController
public class CafeController {
    private final MenuService service;

    public CafeController(MenuService service) {
        this.service = service;
    }

    @GetMapping("/hello")
    public String hello(@RequestParam(defaultValue = "guest") String name) {
        return "Welcome, " + name + "!";
    }

    @GetMapping("/menu")
    public List<Drink> menu() {
        return service.menu();
    }

    @GetMapping("/menu/{id}")
    public ResponseEntity<Drink> drink(@PathVariable int id) {
        Drink item = service.find(id);
        if (item == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(item);
    }

    public record Order(int id, int cups) {}
    public record Quote(int totalCents) {}

    @PostMapping("/quote")
    public ResponseEntity<Quote> quote(@RequestBody Order order) {
        if (order.cups() < 1 || order.cups() > 20) {
            return ResponseEntity.badRequest().build();
        }
        Drink item = service.find(order.id());
        if (item == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(new Quote(item.cents() * order.cups()));
    }
}
