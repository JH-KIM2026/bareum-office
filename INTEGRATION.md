# Bareum 5.1.3 source guide

The office and base folders contain selected upstream integration sources. The changes used by the packaged editor are in build, including the recovery extension and the version-specific transformation of 5.1 assets. Legacy verification code is retained for reference only. The public build does not launch automatic external verification. The local folder adapter is separate from the general recovery system.

The archive is a source selection. The runnable ZIPs and the complete notices are on the [download page](https://bareum-global.pirstpark.chatgpt.site/?lang=en#usb). Find the [MPL component sources and font notices](https://bareum-global.pirstpark.chatgpt.site/notices-en.html#rights) in the application and online.

Use the matching USB download for the editor tree, component licenses and SoundBank when rebuilding the launcher. The bundled manifest describes the distributed Editor tree. Do not add personal recovery data to a source or distribution package.


## Build 5.1.2

See build/README.md for exact extraction and compilation steps. Each executable contains its own read-only program assets. It uses the Bareum-Recovery directory alongside it, on a writable drive. A Windows build must use the Go linker flag `-H=windowsgui`. Use an empty folder for tests. Run `python qa/portable512.py /path/to/disposable-5.1.1/Bareum-Linux-x64 /path/to/5.1.2/Bareum-Linux-x64` with CHROMIUM_PATH set. The integration test creates sample documents only. Do not use a personal recovery folder.

## Release 5.1.3

See build/README.md and build/release_patch.py for the updater and publishing contract. Bump the app version and editor strings together, regenerate the manifest and editor.pack, compile five executables, create the distribution archives and run the patch builder before publishing. All five updates must be registered in versions.json on both hosts. New releases need a higher version. If either host is stale the app waits for another startup. Never upload editor.pack, private files or recovery folders to this repository. For Windows installation tests use a clean runner and the BAREUM_CI_SHA value from a verified executable. Only test fixture builds emulate earlier versions. They are never distributed.
