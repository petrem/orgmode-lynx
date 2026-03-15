#!/bin/bash

set -e

BUILD_DIR="build"
FIREFOX_DIR="$BUILD_DIR/firefox"
CHROME_DIR="$BUILD_DIR/chrome"

echo "Building Firefox and Chrome extensions..."

rm -rf "$BUILD_DIR"
mkdir -p "$FIREFOX_DIR" "$CHROME_DIR"

COMMON_FILES="common.js popup.css README.md LICENSE"
ICON="assets/cat-with-orglink.svg"

echo "Building Firefox version..."
cp manifest_firefox.json "$FIREFOX_DIR/manifest.json"
cp popup_firefox.html "$FIREFOX_DIR/popup.html"
cp popup_firefox.js "$FIREFOX_DIR/popup.js"
cp background_firefox.js "$FIREFOX_DIR/background.js"
cp $COMMON_FILES "$FIREFOX_DIR/"
mkdir -p "$FIREFOX_DIR/icons"
cp "$ICON" "$FIREFOX_DIR/icons/icon.svg"

echo "Building Chrome version..."
cp manifest_chrome.json "$CHROME_DIR/manifest.json"
cp popup_chrome.html "$CHROME_DIR/popup.html"
cp popup_chrome.js "$CHROME_DIR/popup.js"
cp background_chrome.js "$CHROME_DIR/background.js"
cp $COMMON_FILES "$CHROME_DIR/"
mkdir -p "$CHROME_DIR/icons"
cp "$ICON" "$CHROME_DIR/icons/icon.svg"

echo "Build finished!"
echo "Firefox build: $FIREFOX_DIR"
echo "Chrome build: $CHROME_DIR"

echo "Zipping Firefox build"
pushd "$FIREFOX_DIR"
zip -r -FS "../orgmode-lynx-extension.zip" *
popd
echo "Zipping finished!"
