public class Receipt {
    static int cost(int cups, int price) {
        return cups * price;
    }

    public static void main(String[] args) {
        int tea = cost(3, 2);
        int coffee = cost(2, 4);
        System.out.println("Pay $" + (tea + coffee));
    }
}
