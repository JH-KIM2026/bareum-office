# Bareum 5.2.8 source guide

The office and base folders contain selected upstream integration sources. The changes used by the packaged editor are in build, including the recovery extension and the version-specific transformation of 5.1 assets. Legacy verification code is retained for reference only. The public build does not launch automatic external verification. The local folder adapter is separate from the general recovery system.

The archive is a source selection. The runnable ZIPs and the complete notices are on the [download page](https://bareum-global.pirstpark.chatgpt.site/?lang=en#usb). Find the [MPL component sources and font notices](https://bareum-global.pirstpark.chatgpt.site/notices-en.html#rights) in the application and online.

Use the matching USB download for the editor tree, component licenses and SoundBank when rebuilding the launcher. The bundled manifest describes the distributed Editor tree. Do not add personal recovery data to a source or distribution package.


## Historical build 5.1.2

See build/README.md for exact extraction and compilation steps. Each executable contains its own read-only program assets. It uses the Bareum-Recovery directory alongside it, on a writable drive. A Windows build must use the Go linker flag `-H=windowsgui`. Use an empty folder for tests. Run `python qa/portable512.py /path/to/disposable-5.1.1/Bareum-Linux-x64 /path/to/5.1.2/Bareum-Linux-x64` with CHROMIUM_PATH set. The integration test creates sample documents only. Do not use a personal recovery folder.

## Release 5.1.3

See build/README.md and build/release_patch.py for the updater and publishing contract. Bump the app version and editor strings together, regenerate the manifest and editor.pack, compile five executables, create the distribution archives and run the patch builder before publishing. All five updates must be registered in versions.json on both hosts. New releases need a higher version. If either host is stale the app waits for another startup. Never upload editor.pack, private files or recovery folders to this repository. For Windows installation tests use a clean runner and the BAREUM_CI_SHA value from a verified executable. Only test fixture builds emulate earlier versions. They are never distributed.

## Publishing the next update

1. Start from the latest tagged binaries and matching sources. Keep a working copy of the last release. Use only test fixtures for migration, recovery and update tests.
2. Prepare all five ZIPs with the notices and terms included. Run the generator and verify the reconstructed programs. Compare the editor manifest and the hashes of every ZIP, executable and update. Test a change from the previous release before making the new records public.
3. Keep the web build and the five archives staged while preparing GitHub. Update the five stable `Bareum_Update_*.bup` files and `versions.json` together in one commit, along with the guide, source snapshot, lessons, checksums and test report. Never replace an already published version with different binaries.
4. Confirm the package check is green. Prepare the matching GitHub Release with tag `vMAJOR.MINOR.PATCH` and five ZIPs named exactly as in `versions.json`. Include usage terms, migration instructions and `SHA256SUMS.txt`. Keep the draft ready until the web edition and matching record are deployed. The client declines a mismatched version during the transition.
5. Publish the release and check the Windows run. The public integration test requires a matching GitHub release ZIP, both live ledgers and the same current version on main. The manual workflow trigger can repeat the check on the current main branch. Link the passing run from QA.md. Use the stable /releases/latest link for new users. Keep earlier versions in Git history and GitHub Releases.

## Release 5.1.4

Use the verified bundle from an official 5.1.4 ZIP with build/bundle.py and the included Go modules. Native assets include a prebuilt Windows resource object, its source, mac/Bareum.icns and the Finder bundle manifest. Build the Windows GUI using -H=windowsgui. Keep the bundle folder structure when packaging both macOS architectures.

The UI files in this archive include preview.js, preview.css, and selected editing engine sources. For all exact bundled files use the extraction instructions. On the document-swapped event, the main window dispatches view:zoom-100 once after layout. The preview uses an independent scale and leaves page printing unchanged. Changed resources must be shipped inside the patch payload. Verify reconstruction before publication. qa/desktop_upgrade.py uses the published Windows 5.1.3 ZIP to rebuild and hash the new executable. Pass directories containing the previous release and the new patches to run it offline. For subsequent releases update the reference release, digest and changed resources together.

## Release 5.1.5

`ai.js`, `ai-inner.css` and `ai.css` implement the optional workspace. The inner CSS replaces the AI_INNER comment when the script is appended to the studio bundle. The suite adapter forwards HWP images and protects linked cells before insertion. Use the matching portable archive to obtain all exact build inputs via build/bundle.py.

The web edition opens allowlisted official sites and accepts user-initiated pastes and imports. It has no API key entry or chat relay. The portable listener accepts authenticated same-origin POST requests on /_ai. Provider destinations are fixed. The client rejects redirects, suppresses provider error bodies and sends only after an explicit user action. The optional API key is session scoped by default. On Windows a user can opt into a generic, local machine-persistent credential named Bareum.Office/API/ plus the provider ID. Each API request uses the selected provider's HTTPS endpoint. History is off unless chosen and confirmed. The editor does not receive provider passwords, cookies or login confirmations.

Use `go test ./...` in the reconstructed build directory and the Python tests in qa. TestAIConnectors uses in-memory storage and simulated replies. ai515.py uses the Linux portable build with a local fixture. web515.py takes a staged web client directory and intercepts external URLs for testing. Neither test needs a personal API key.

## Release 5.2.0

The portable editor calls POST /_browser on loopback with an origin check and the current editor capability. Only a service identifier, a mode and a language cross this boundary. Direct AI clicks open official websites. Shift+click and AI tools retain the optional workspace. No document transfer occurs on launch.

The Windows application starts its own GUI process with local browser controls in build/navigator.html and build/navigator.js. Only the trusted local controls send browser commands. Separate WebView2 controllers for online pages have host objects and native web messaging disabled. Bareum does not inspect sign-in forms, import browser cookies or export sessions. Use the compatible window on a service's first screen if embedded sign-in is restricted. The site can require reauthentication. Companion uses the official ChatGPT web UI. The Windows compatibility window and macOS/Linux require a supported installed Chromium engine. The web edition uses the current browser.

Use build/bundle.py with the 5.2.0 executable and matching manifest. The two navigator assets in Editor also match those in build. TestNavigatorWindows exercises WebView2 against a loopback fixture. For browser checks see qa/navigator520.py, qa/profiles520.py, qa/shortcuts520.py and qa/ai520.py. Older numbered tests document their respective releases.

Reference flows include [Whale address bar](https://help.whale.naver.com/ko/desktop/addressbar/), [Whale sidebar](https://help.whale.naver.com/ko/desktop/sidebar/) and [ChatGPT Windows companion](https://help.openai.com/en/articles/9982051-using-the-chatgpt-windows-app). These links describe other products. Bareum is independent.

## Face Cut 5.2.1

The file entry point is office/bridge521.js in the packaged resources. It is loaded on the host and editable frames before any app-specific drag handlers. File recognition goes through the existing local importer. On PDF, the first dialog chooses between opening a file and working with PDF. A second dialog offers page actions. Conversion uses a separate HWP document or an isolated, temporary Office frame. A failed input is discarded before the current PDF's edit history changes. pdf521.js contains the packaged integration with the PDF module. touch521.css and the feature check in bridge521.js enable tablet controls in the web edition. qa/drop521.py exercises routing, visible sheets, PDF actions and malformed inputs. qa/tablet521.py emulates touch in Chromium. No native tablet binaries are supplied.

The local Photo Editor imports office/face/ui.mjs in paint mode. The integration uses checkpoint and replace so that normal undo, redo, project recovery and transfer use the editor's existing raster path. The review dialog never writes to the source file. Manual changes to the mask are temporary until applied or exported.

Run python build/bundle.py extract PROGRAM NEW_DIRECTORY on the matching 5.2.3 portable executable. This verifies all resources against build/manifest.json and provides Editor/office/face including the four model files, browser runtime and ready-to-run worker. The face directory here contains the editable modules. The packaged worker has SHA-256 values for all four models. face/convert_models.py describes weight conversion from the original uncompressed assets using ONNX and NumPy, with the npm runtime under lib/package/dist. Attribution and licenses are in notices/FaceCut.txt.

qa/face521.py requires two local close-up WebP portraits in FACE_SAMPLES, a Linux x64 build in BAREUM_EXECUTABLE and CHROMIUM_PATH. Use photographs you can test privately. The release has no sample portraits. The three refinements cover rotation and jaw geometry, multi-scale hair and ear segmentation, and connected foreground plus local edge color cleanup. Fine flyaways and objects behind the subject can need manual correction.

## 5.2.2 maintenance

The release assets are authoritative. The office, base and root adapter sources are historical integration inputs. In particular, do not deploy the original protection check from office/font.js or legacy vault logic on their own. build/upgrade522.py supplies the replacement using build/permissions.js and build/recovery.js. See build/README.md for reproduction.

Open and drop both recognize inactive XLSX protection settings. Supported XLSX, DOCX and PPTX documents with active editing restrictions open in read-only mode. Save returns an unchanged copy. Encrypted, damaged, macro-enabled or signed files may be unsupported.

Autosave skips empty and untouched documents. Recovery starts about two seconds after an edit. Timed saves and quick recovery share one file per workspace. Save now creates a separate snapshot. Older copies and source documents stay intact. Save completed work in your preferred format.

## 5.2.3

Extract 5.2.2 using the matching 5.2.2 bundle.py. Run python build/upgrade523.py EXTRACTED_DIR once and rebuild with this release’s bundle.py. The hosted radio is separate. The launcher opens only the official HTTPS address. This archive includes the client, radio relay and SQL migration in radio/main. Keep the old editor and radio data separate. See radio/README.md for tests.

## 5.2.4

Use upgrade524.py once on a 5.2.3 export, then bundle and build with this release. The native startup check has a 30 second budget, below the 35 second browser cancellation. The original comparison and consent requirements still apply.


## 5.2.5

Apply build/upgrade525.py once to the matching 5.2.4 export after the previous upgrades. Bundle and build with the same procedure. The launcher's scan endpoint accepts only an authorized request from its own loopback origin. See shield.go and the platform providers. Run the relay migration 0002_shield.sql after 0001_walkie.sql before deploying the updated relay. The release uses a Go 1.27.5 toolchain.


## 5.2.6

The desktop launcher checks a volume identity, relative path and two small local records. It uses Argon2id with a 16-byte random salt, 64 MiB, 3 iterations and 4 lanes. Separate halves of the derived material verify access and wrap a random workspace key. AES-256-GCM protects each new recovery payload with its name as additional authenticated data. Changing the password rewraps the workspace key. No password is sent to a remote service. The launcher uses a loopback service and a process-specific cookie. Web access uses Web Crypto PBKDF2-HMAC-SHA-256 with 1,200,000 rounds and a non-exportable browser key in IndexedDB. Keep the original 5.2.6 domain label in 528/web.js stable for compatibility. Preserve the old record format in future versions.

Use bundle.py in the matching 5.2.5 release to export the old assets into an empty directory, then run upgrade526.py on that directory exactly once and bundle with this version. Keep the 526 directory beside the Go files. Verification uses disposable credentials and disposable directories. Never run tests on personal recovery folders. Password prompts do not protect an already unlocked session, exports, earlier plaintext snapshots or a compromised operating system. Files can still be moved or copied. Loss of the record, original storage identity, browser state or password may be permanent.


## 5.2.8

Use bundle.py from 5.2.7 to export that release into a fresh directory. Run upgrade528.py once on that directory and bundle.py bundle with 5.2.8. The application uses separate program and work keys. Native wraps use Argon2id with independent salts and AES-256-GCM. Browser wraps use PBKDF2-SHA256 and AES-GCM with the prior device key. Only the program key is available from a saved recovery code. There is no delivery backend. A code is valid until it is replaced. A copy of a previous profile is outside this revocation boundary.

The encrypted workspace is not a mounted volume. Folder names, file sizes and times can remain visible. Use a long independent folder passphrase. An attacker with a copy can try short PINs offline. Protect the machine and clipboard. Folder mirrors and explicit external exports are outside local reset. Keep backups of important work. If updating from 5.2.7, close other instances first. Preserve the two local folders and do not rename or move app-managed files. Never test resets on user data.
