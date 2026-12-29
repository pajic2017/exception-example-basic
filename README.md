# exception-example-basic

Run nine Java exception examples from the repository directory with JDK 11 or newer.

```sh
java ExceptionExamples.java
```

No input is required. Each example catches its own exception so the program can continue.

- Examples 1–4 cover division by zero, invalid array indexes, null references, and a fallback value for invalid numbers.
- Examples 5–6 show how Java chooses a catch block and when finally runs.
- Examples 7–8 show how to throw an exception and define a custom checked exception.
- Example 9 uses try-with-resources to close a Scanner automatically.

Try changing `withdraw(50, 80)` to `withdraw(50, 20)` in Example 8. Run the program again to see the remaining balance instead of the insufficient funds message.

## Reading files

Run the four file examples from the repository root with JDK 11 or newer.

```sh
java FileReadingExamples.java
```

1. `Files.readString` reads all of [fruit.txt](samples/fruit.txt) into one string.
2. The program deliberately opens a missing file to demonstrate `NoSuchFileException`.
3. `BufferedReader` reads and numbers one line at a time, which also works well for large files.
4. `Files.readAllLines` loads [numbers.txt](samples/numbers.txt) into a list. The loop skips `unknown` and adds 10 and 25 to get 35.

Try replacing `unknown` with `5` and run again. The total should be 40.

## Browser version

The GitHub Pages site in `docs/` uses CheerpJ 4.2 to run the same Java classes in your browser. The first run downloads a Java runtime from Leaning Technologies. The sample files are loaded into a temporary browser filesystem.

After changing the Java files or sample data, run `sh web/build.sh` with JDK 11 or newer and commit the updated files in `docs/`. Publish from the `master` branch and `/ (root)` folder in Settings → Pages.

## Java Basics course

[Open the course](https://pajic2017.github.io/exception-example-basic/). After editing lesson sources, run `python3 course/build.py` with JDK 11+ and commit the generated examples and ZIP.

## MySQL Basics

[Open the seven lessons](https://pajic2017.github.io/exception-example-basic/mysql/) or download [the SQL script](mysql/cafe.sql). Use a fresh practice connection to MySQL 8.4. To refresh the example outputs, run `python3 mysql/build.py practice_database` with a configured MySQL client and an existing practice database.

## Spring Boot Basics

[Open the course](https://pajic2017.github.io/exception-example-basic/spring-boot/). Run Maven in spring-boot/cafe. Regenerate the download and lesson excerpts with `python3 spring-boot/build.py`.
