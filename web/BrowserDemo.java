import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;

public class BrowserDemo {
    public static String run(boolean files, String samples) {
        PrintStream original = System.out;
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        try (PrintStream console = new PrintStream(output, true, StandardCharsets.UTF_8)) {
            System.setOut(console);
            if (files) {
                FileReadingExamples.main(new String[]{samples});
            } else {
                ExceptionExamples.main(new String[0]);
            }
        } finally {
            System.setOut(original);
        }
        return output.toString(StandardCharsets.UTF_8);
    }
}
