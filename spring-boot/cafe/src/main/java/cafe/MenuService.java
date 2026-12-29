package cafe;

import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class MenuService {
    public record Drink(int id, String name, int cents) {}

    public List<Drink> menu() {
        return List.of(
            new Drink(1, "Tea", 200),
            new Drink(2, "Coffee", 350)
        );
    }

    public Drink find(int id) {
        for (Drink drink : menu()) {
            if (drink.id() == id) {
                return drink;
            }
        }
        return null;
    }
}
