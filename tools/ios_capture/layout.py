"""Rewrites SpringBoard's IconState.plist for a capture.

  python3 layout.py <original IconState.plist> <A|B> <destination IconState.plist>

A: page 1 = Maps + Calendar small widgets, then News, Health, Contacts, Reminders, Photos, Maps
   (the same slots as the portfolio phone), page 2 = Safari, Calendar, Siri, Files, Preview, Shortcuts,
   Passwords, Watch; dock = Wallet, Fitness, Messages, Settings.
B: nothing on the home screen and an empty dock (bare wallpaper + glass dock + Search pill).
"""
import plistlib
import sys

src, mode, dst = sys.argv[1], sys.argv[2], sys.argv[3]
p = plistlib.load(open(src, 'rb'))
w_maps, w_stack = p['iconLists'][0][0], p['iconLists'][0][1]  # default Maps widget + Calendar widget stack
if mode == 'A':
    p['iconLists'] = [
        [w_maps, w_stack, 'com.apple.news', 'com.apple.Health', 'com.apple.MobileAddressBook', 'com.apple.reminders',
         'com.apple.mobileslideshow', 'com.apple.Maps'],
        ['com.apple.mobilesafari', 'com.apple.mobilecal', 'com.apple.SiriApp', 'com.apple.DocumentsApp',
         'com.apple.Preview', 'com.apple.shortcuts', 'com.apple.Passwords', 'com.apple.Bridge'],
    ]
    p['buttonBar'] = ['com.apple.Passbook', 'com.apple.Fitness', 'com.apple.MobileSMS', 'com.apple.Preferences']
else:
    p['iconLists'] = [[]]
    p['buttonBar'] = []
ids = p['listUniqueIdentifiers']
p['listUniqueIdentifiers'] = (ids + ['0B0B0B0B-0000-4000-8000-%012d' % i for i in range(4)])[:len(p['iconLists'])]
plistlib.dump(p, open(dst, 'wb'), fmt=plistlib.FMT_BINARY)
