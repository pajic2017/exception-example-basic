import java.util.InputMismatchException;
import java.util.Scanner;

public class ExceptionExamples {
    public static void main(String[] args) {
        // These examples deliberately cause errors so you can see how catch works.
        System.out.println("1. Integer division by zero");
        try {
            int divisor = 0;
            System.out.println(10 / divisor);
        } catch (ArithmeticException e) {
            System.out.println("Choose a nonzero divisor.");
        }

        System.out.println("\n2. Invalid array index");
        try {
            int[] scores = {85, 90, 75};
            System.out.println(scores[3]); // Valid indexes are 0, 1 and 2.
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("There is no fourth score.");
        }

        System.out.println("\n3. Missing value");
        try {
            String name = null;
            System.out.println(name.length());
        } catch (NullPointerException e) {
            // In real code, check for null first if a value may be missing.
            System.out.println("No name was provided.");
        }

        System.out.println("\n4. Recover with a default value");
        int quantity;
        try {
            quantity = Integer.parseInt("three");
        } catch (NumberFormatException e) {
            quantity = 1;
        }
        System.out.println("Quantity = " + quantity);

        System.out.println("\n5. Different catch blocks for different problems");
        for (String input : new String[]{"two", "0", "4"}) {
            try {
                int divisor = Integer.parseInt(input);
                System.out.println("20 / " + divisor + " = " + (20 / divisor));
            } catch (NumberFormatException e) {
                System.out.println(input + " is not a whole number.");
            } catch (ArithmeticException e) {
                System.out.println("Cannot divide by zero.");
            }
        }

        System.out.println("\n6. Finally runs after success or failure");
        for (String input : new String[]{"42", "oops"}) {
            try {
                System.out.println("Parsed " + Integer.parseInt(input));
            } catch (NumberFormatException e) {
                System.out.println("Invalid number.");
            } finally {
                System.out.println("Finished processing " + input);
            }
        }

        System.out.println("\n7. Throw an exception yourself");
        try {
            setPrice(-5);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }

        System.out.println("\n8. Custom checked exception");
        try {
            withdraw(50, 80);
        } catch (InsufficientFundsException e) {
            System.out.println(e.getMessage());
        }

        System.out.println("\n9. Try-with-resources");
        // Java closes the scanner automatically, even if nextInt fails.
        try (Scanner scanner = new Scanner("hello")) {
            System.out.println(scanner.nextInt());
        } catch (InputMismatchException e) {
            System.out.println("Expected an integer but received text.");
        }

        System.out.println("\nAll examples finished.");
    }

    static void setPrice(int price) {
        if (price < 0) {
            throw new IllegalArgumentException("Price cannot be negative.");
        }
        System.out.println("Price = " + price);
    }

    // 'throws' tells callers which checked exception they must catch or declare.
    static void withdraw(int balance, int amount) throws InsufficientFundsException {
        if (amount > balance) {
            // 'throw' actually raises the exception.
            throw new InsufficientFundsException("You need " + (amount - balance) + " more.");
        }
        System.out.println("Remaining balance = " + (balance - amount));
    }

    static class InsufficientFundsException extends Exception {
        InsufficientFundsException(String message) {
            super(message);
        }
    }
}
