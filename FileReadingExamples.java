import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;

public class FileReadingExamples {
    public static void main(String[] args) {
        Path samples = Path.of(args.length == 0 ? "samples" : args[0]);
        Path fruit = samples.resolve("fruit.txt");

        System.out.println("1. Read a small file as one string");
        printFile(fruit);

        System.out.println("2. Handle a missing file");
        printFile(samples.resolve("missing.txt"));

        System.out.println("3. Read one line at a time");
        // Try-with-resources closes the reader even if reading fails.
        try (BufferedReader reader = Files.newBufferedReader(fruit)) {
            String line;
            int lineNumber = 0;
            // readLine returns null at the end of the file.
            while ((line = reader.readLine()) != null) {
                lineNumber++;
                System.out.println(lineNumber + " - " + line);
            }
        } catch (IOException e) {
            System.out.println("Could not read fruit list. " + e.getMessage());
        }

        System.out.println("4. Add numbers and skip invalid lines");
        try {
            int total = sumNumbers(samples.resolve("numbers.txt"));
            System.out.println("Total = " + total);
        } catch (IOException e) {
            System.out.println("Could not read numbers. " + e.getMessage());
        }
    }

    static void printFile(Path path) {
        try {
            System.out.println(Files.readString(path));
        } catch (NoSuchFileException e) {
            // Catch this specific kind of IOException before the general one.
            System.out.println("File not found: " + path);
        } catch (IOException e) {
            System.out.println("Could not read " + path + ". " + e.getMessage());
        }
    }

    // Let the caller handle file errors. Handle invalid numbers here.
    static int sumNumbers(Path path) throws IOException {
        int total = 0;
        for (String line : Files.readAllLines(path)) {
            try {
                total += Integer.parseInt(line.trim());
            } catch (NumberFormatException e) {
                // Catching inside the loop lets us continue with the next line.
                System.out.println("Skipping invalid number: " + line);
            }
        }
        return total;
    }
}
