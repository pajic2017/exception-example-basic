# Café API by Dragan Pajic

Install JDK 17 or 21 and Maven 3.9. In this folder run `mvn spring-boot:run`.
Allow time for the first download. Visit http://127.0.0.1:8080/menu in your browser.
Stop with Ctrl+C and restart after editing. All prices are in cents. No database is required.

In a second Bash terminal try these requests.

```sh
curl 'http://127.0.0.1:8080/hello?name=Ana'
curl http://127.0.0.1:8080/menu/2
curl -i http://127.0.0.1:8080/menu/99
curl -i -H 'Content-Type: application/json' -d '{"id":2,"cups":3}' http://127.0.0.1:8080/quote
```

For a challenge, add Cocoa at 400 cents. Verify that two cups cost 800 cents.

If port 8080 is busy, add server.port=8081 on a new line in src/main/resources/application.properties and restart. Use 8081 in the URLs.
