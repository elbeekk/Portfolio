#!/bin/bash
# Captures one home-screen reference from the iOS Simulator.
#
#   tools/ios_capture/capture.sh <layout A|B> <light|dark> <name>
#
# A = the portfolio's slot layout (widgets + icons + 4-icon dock), B = empty home screen (bare wallpaper,
# glass dock and Search pill). Re-lays out SpringBoard, reboots the simulator, freezes the status bar at 9:41
# and saves work/ref/<name>.png. Set DEVICE to another simulator UDID if needed (default: the iPhone 17).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
D=${DEVICE:-$(xcrun simctl list devices available | grep -m1 "iPhone 17 (" | grep -oE '[0-9A-F-]{36}')}
SB=~/Library/Developer/CoreSimulator/Devices/$D/data/Library/SpringBoard
mkdir -p "$HERE/work/ref"
[ -f "$HERE/work/ref/IconState.orig.plist" ] || cp "$SB/IconState.plist" "$HERE/work/ref/IconState.orig.plist"
xcrun simctl shutdown "$D" 2>/dev/null || true; sleep 2
python3 "$HERE/layout.py" "$HERE/work/ref/IconState.orig.plist" "$1" "$SB/IconState.plist"
cp "$SB/IconState.plist" "$SB/DesiredIconState.plist"
xcrun simctl boot "$D"; xcrun simctl bootstatus "$D" -b >/dev/null 2>&1
xcrun simctl ui "$D" appearance "$2"
xcrun simctl status_bar "$D" override --time "9:41" --batteryState charged --batteryLevel 100 --cellularBars 4 --wifiBars 3 --dataNetwork wifi --operatorName ""
sleep 50   # let SpringBoard finish rendering widgets and icons
xcrun simctl io "$D" screenshot "$HERE/work/ref/$3.png" >/dev/null 2>&1
echo "saved work/ref/$3.png"
