const examples = {
  "Checkout": [
    "public class Checkout {\n    static int cost(int cups) {\n        return cups * 3;\n    }\n\n    public static void main(String[] args) {\n        String[] orders = {\"2\", \"oops\", \"4\"};\n        int total = 0;\n        for (String order : orders) {\n            try {\n                int cups = Integer.parseInt(order);\n                if (cups > 0) {\n                    total += cost(cups);\n                }\n            } catch (NumberFormatException e) {\n                System.out.println(\"Skipped \" + order);\n            }\n        }\n        System.out.println(\"Sales $\" + total);\n    }\n}\n",
    "Skipped oops\nSales $18\n"
  ],
  "Discount": [
    "public class Discount {\n    public static void main(String[] args) {\n        int total = 10;\n        if (total >= 10) {\n            total = total - 2;\n        } else {\n            System.out.println(\"Regular price\");\n        }\n        System.out.println(\"Pay $\" + total);\n    }\n}\n",
    "Pay $8\n"
  ],
  "Menu": [
    "public class Menu {\n    public static void main(String[] args) {\n        String[] drinks = {\"Tea\", \"Coffee\", \"Cocoa\"};\n        for (int i = 0; i < drinks.length; i++) {\n            System.out.println((i + 1) + \". \" + drinks[i]);\n        }\n    }\n}\n",
    "1. Tea\n2. Coffee\n3. Cocoa\n"
  ],
  "Order": [
    "public class Order {\n    public static void main(String[] args) {\n        String drink = \"Tea\";\n        int cups = 3;\n        int price = 2;\n        int total = cups * price;\n        System.out.println(drink + \" costs $\" + total);\n    }\n}\n",
    "Tea costs $6\n"
  ],
  "Receipt": [
    "public class Receipt {\n    static int cost(int cups, int price) {\n        return cups * price;\n    }\n\n    public static void main(String[] args) {\n        int tea = cost(3, 2);\n        int coffee = cost(2, 4);\n        System.out.println(\"Pay $\" + (tea + coffee));\n    }\n}\n",
    "Pay $14\n"
  ],
  "Tickets": [
    "public class Tickets {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++) {\n            System.out.println(\"Order #\" + i);\n        }\n    }\n}\n",
    "Order #1\nOrder #2\nOrder #3\n"
  ],
  "Welcome": [
    "public class Welcome {\n    public static void main(String[] args) {\n        System.out.println(\"Welcome to Java Cafe!\");\n        System.out.println(\"Today's special is tea.\");\n    }\n}\n",
    "Welcome to Java Cafe!\nToday's special is tea.\n"
  ]
};
