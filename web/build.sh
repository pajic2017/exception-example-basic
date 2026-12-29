#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
classes=$(mktemp -d)
trap 'rm -rf "$classes"' EXIT
javac --release 11 -d "$classes" ExceptionExamples.java FileReadingExamples.java web/BrowserDemo.java
jar cf docs/examples.jar -C "$classes" .
mkdir -p docs/samples
cp samples/*.txt docs/samples/
