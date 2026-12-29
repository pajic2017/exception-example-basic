public class Discount {
    public static void main(String[] args) {
        int total = 10;
        if (total >= 10) {
            total = total - 2;
        } else {
            System.out.println("Regular price");
        }
        System.out.println("Pay $" + total);
    }
}
