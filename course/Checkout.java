public class Checkout {
    static int cost(int cups) {
        return cups * 3;
    }

    public static void main(String[] args) {
        String[] orders = {"2", "oops", "4"};
        int total = 0;
        for (String order : orders) {
            try {
                int cups = Integer.parseInt(order);
                if (cups > 0) {
                    total += cost(cups);
                }
            } catch (NumberFormatException e) {
                System.out.println("Skipped " + order);
            }
        }
        System.out.println("Sales $" + total);
    }
}
