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
