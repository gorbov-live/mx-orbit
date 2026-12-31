**English** · [Русский](README.ru.md) · [Interactive guide](https://gorbov-live.github.io/mx-orbit/en/)

[![MX ORBIT for Logitech MX Master. Watch the 48-second Mac demo in English.](media/en/cover.jpg)](https://gorbov-live.github.io/mx-orbit/en/#video)

<p align="center">
  <a href="https://github.com/gorbov-live/mx-orbit/releases/download/v0.19.0/MX-ORBIT-0.19.0-arm64.dmg"><img src="media/en/download.svg" width="216" height="48" alt="Download for Mac, DMG"></a>
  <a href="https://github.com/gorbov-live/mx-orbit/releases/download/windows-v0.1.0-alpha.3/MX-ORBIT-Windows-x64-0.1.0-alpha.3.zip"><img src="media/en/windows.svg" width="252" height="48" alt="Download Windows Alpha 3, ZIP"></a><br>
  <a href="https://github.com/gorbov-live/mx-orbit/releases/tag/v0.19.0"><strong>Mac 0.19.0</strong></a> · macOS 26+ · Apple Silicon · 45.9 MB<br>
  <a href="https://github.com/gorbov-live/mx-orbit/releases/tag/windows-v0.1.0-alpha.3"><strong>Windows Alpha 3</strong></a> · Windows 10 22H2 or 11 · x64 · 40.5 MB<br>
  <a href="#set-up-on-mac">Mac setup</a> · <a href="#windows-alpha-3">Windows setup</a> · <a href="https://gorbov-live.github.io/mx-orbit/en/#video">Watch the demo</a> · <a href="https://gorbov-live.github.io/mx-orbit/en/#faq">FAQ</a>
</p>

**MX ORBIT** puts a radial menu under your pointer. Hold the thumb button on a Logitech MX Master to open the menu, or keep it down and scroll to switch apps. You can also hold the scroll wheel to dictate a message offline.

**New in Mac 0.19.0 and Windows Alpha 3** · The app opens in Russian if it’s your system’s primary language and in English otherwise. Switch languages instantly in **Settings → App language** on Mac or **Language** in the Windows sidebar. Your mappings and dictation language stay the same.

[Set up English dictation](#english-dictation) · [Mac setup guide (PDF)](https://gorbov-live.github.io/mx-orbit/media/en/MX-ORBIT-Setup.pdf) · [Mac release notes](https://github.com/gorbov-live/mx-orbit/releases/tag/v0.19.0) · [Windows release notes](https://github.com/gorbov-live/mx-orbit/releases/tag/windows-v0.1.0-alpha.3)

## What you can do on Mac

| Try it | What happens |
| --- | --- |
| [Hold the thumb button](https://gorbov-live.github.io/mx-orbit/en/#menu) | In about a third of a second a menu opens at the pointer. Point to a sector and release. Reopen a Chrome tab, add a marker in Premiere Pro or frame a selection in Blender. |
| [Use a gesture](https://gorbov-live.github.io/mx-orbit/en/#gestures) | Hold and move immediately. Up and down change volume. In Chrome, right goes back and left goes forward. Outside the browser, those gestures switch windows. |
| [Turn the wheels](https://gorbov-live.github.io/mx-orbit/en/#wheel) | Hold the thumb button and use the main wheel to pick an app. Set the thumb wheel to step through frames in Resolve, change brush size in Photoshop or zoom in Figma. |
| [Dictate offline](https://gorbov-live.github.io/mx-orbit/en/#dictation) | Speak in English or Russian. Review the text and insert it in the original field. You choose when to send. |
| [Run a voice command](https://gorbov-live.github.io/mx-orbit/en/#commands) | Say “Find on page” in Chrome, “Find files” in Finder or “Search tools” in Blender. Check the proposed action and confirm. |
| [Map a gesture per app](https://gorbov-live.github.io/mx-orbit/en/#custom) | Assign a folder, file, URL, app, keyboard shortcut or Apple shortcut. Change one mapping and keep all your other defaults. |

## Buttons and macros on Mac

**Three actions per side button.** Open Buttons and choose an app. Assign a click, double-click and hold. For example, in Figma you could use the same button to open Quick Actions, bring up a window list or run a macro. Set up the thumb button in Gestures. Its double-click is unassigned by default.

**Macros with up to 16 steps.** Choose Assign → Action → Macro → Add step. Combine keystrokes, delays, macOS shortcuts and local AppleScript files. Check the target app and steps before selecting Run. Esc stops future steps. It can’t undo completed ones. Only use scripts and shortcuts you trust. They can change files and access the network.

**Experimental haptics.** On a compatible MX Master 4 over Bluetooth, open Buttons → Haptic feedback. This option is off by default and has only been tested in simulation. It’s unavailable on the 3S or through a receiver.

## Set up on Mac

1. **[Download the DMG](https://github.com/gorbov-live/mx-orbit/releases/download/v0.19.0/MX-ORBIT-0.19.0-arm64.dmg)** for macOS 26 or later on Apple Silicon. If updating, back up your profiles and quit the previous version first. Drag MX ORBIT to Applications and launch it from there. You may need to grant permissions again.
2. **Check the build.** This download is signed locally and hasn’t been notarized by Apple. [Check the SHA-256 digest](https://github.com/gorbov-live/mx-orbit/releases/download/v0.19.0/MX-ORBIT-0.19.0-SHA256.txt). If you trust the copy but macOS can’t verify the developer, follow [Apple’s instructions](https://support.apple.com/en-us/guide/mac-help/mh40616/mac). Stop if macOS reports damage or malware.
3. **Open MX ORBIT in the menu bar.** In Connection, grant Input Monitoring for the gesture button and Accessibility for other buttons, window actions and text insertion. Screen access enables the glass refraction effect. For dictation, grant microphone access under Voice.
4. **Try the menu.** Hold the thumb button. Press Esc to dismiss. You can also open the menu with Control + Option + Command + O. Click the thumb button once to play or pause media.

### Connecting your mouse

The Mac app recognizes the original MX Master, 2S, 3, 3S and 4. In 0.18.1, the thumb button was tested on a physical MX Master 3S over Bluetooth. Ten device variants were tested in simulation.

**Bluetooth LE.** Pair one MX Master. Wait for Thumb button connected. Direct control pauses the Options+ agent for all Logitech devices. On the MX Master 4, use the physical gesture button. The Actions Ring panel keeps its existing mapping. To pause, press Control + Option + Command + P. Keep your mouse on when quitting so MX ORBIT can restore the button and restart the agent if it was previously running.

**Bolt or Unifying.** Open Connection → Set up mouse. Enable receiver mode, select Menu button and turn on Gestures on menu button. Pick an extra button macOS recognizes. Options+ keeps the thumb button. These mappings apply to all mice while the receiver is connected and no MX Master is connected over Bluetooth.

## English dictation

On either platform, choose **Voice → Speech language → English**. To keep the interface in English and dictate in Russian, select Russian here.

English and Russian use the same bundled model. Each recording lasts up to a minute and uses a single language. Auto detects the language at the start. Start another recording to switch languages.

On Mac, dictation starts from the menu by default. To dictate by holding the scroll wheel, select **Middle click** in the Voice tab. This takes over the usual middle-click action. Click a text field, hold the wheel down, wait for **Listening** and say “Outline tomorrow’s presentation.” Release, then edit the draft. Choose **Insert**, **Copy** or Esc to cancel.

[![Draft of an English sentence recognized by the on-device model](media/en/draft.png)](https://gorbov-live.github.io/mx-orbit/en/#dictation)

For voice commands, point to Commands in the radial menu, then move out to the waveform. Try “Open Downloads” and click Run to confirm. The microphone icon starts dictation instead. In dictation, those words remain text. Each app can have its own phrases or disabled commands.

## Wheels and profiles

In Wheels → All apps → Presets…, review up to 12 thumb-wheel assignments. Existing app-specific settings are preserved. For [Liquid Glass dials](https://gorbov-live.github.io/mx-orbit/en/#studio), scroll over the speaker in the global menu.

<p align="center">
  <a href="https://gorbov-live.github.io/mx-orbit/en/#studio"><img src="media/dial-volume.png" width="31%" alt="Mac volume dial"></a>
  <a href="https://gorbov-live.github.io/mx-orbit/en/#studio"><img src="media/dial-timeline.png" width="31%" alt="Timeline zoomed in three steps"></a>
  <a href="https://gorbov-live.github.io/mx-orbit/en/#studio"><img src="media/dial-devices.png" width="31%" alt="Audio output selector"></a>
</p>

The Mac build includes a global menu and **17 editable app profiles**.

| Workflow | Apps |
| --- | --- |
| Design | Figma Desktop, Photoshop, Illustrator, Sketch, Canva Desktop, CorelDRAW |
| Video and motion | Premiere Pro, DaVinci Resolve, Final Cut Pro, After Effects |
| 3D | Blender, Maya, SketchUp |
| Code, web and files | Visual Studio Code, Codex, Chrome, Finder |

Blender, Maya and SketchUp keep middle-click by default. Web versions of Figma and Canva use the browser profile. Check your shortcuts if you’ve changed the editor’s defaults.

There are 13 thumb-button mappings on Mac. Choose from click, double-click, hold, eight directions and two scroll directions. Open Gestures → Test to practice without triggering commands. To find an app shortcut, choose Commands → Load menu and type part of the command name.

<a id="windows-alpha-2"></a>

## Windows Alpha 3

**Early test build for Windows 10 22H2 or Windows 11 x64.** This unsigned build was tested in Wine on Mac. Testing on a physical Windows PC with an MX Master is still pending.

1. [Download the ZIP](https://github.com/gorbov-live/mx-orbit/releases/download/windows-v0.1.0-alpha.3/MX-ORBIT-Windows-x64-0.1.0-alpha.3.zip) and extract the whole folder. Keep `Models` next to `MX ORBIT.exe`. Run the app as a standard user. Keep Windows security protections enabled.
2. For one MX Master on Bluetooth, choose Controls → Gesture button → Thumb button. This version leaves Options+ running. If the thumb button is busy or you use Bolt or Unifying, choose a side button.
3. Click Enable, then Gestures → Test gestures. By default the app remaps Back and middle-click on all mice. Choose Unassigned to keep a button’s usual action.

Use Ctrl + Alt + O to open the menu. Alpha 3 includes eight gesture directions, an app switcher, dictation and voice commands. Try “Open File Explorer” in command mode. For Chrome and Codex, copy the draft and paste manually. Background refraction is optional under Controls → Liquid Glass.

[Windows release notes](https://github.com/gorbov-live/mx-orbit/releases/tag/windows-v0.1.0-alpha.3) · [ZIP checksum](https://github.com/gorbov-live/mx-orbit/releases/download/windows-v0.1.0-alpha.3/MX-ORBIT-Windows-x64-0.1.0-alpha.3.zip.sha256)

## Privacy

- [TinyASR](https://github.com/dkaraush/tinyasr) runs on your computer. The models are included and dictation works offline. MX ORBIT keeps no audio recordings or transcript history.
- On Mac, optional ⌘V insertion in Codex and Chrome replaces your clipboard. After four seconds, the app clears the temporary copy if the clipboard is unchanged. The previous contents are lost. Choosing Copy leaves the text on your clipboard.
- Glass refraction uses one frame of the area underneath the menu or app switcher when you open it. This may include text from other windows. The frame stays in memory until the panel closes. The effect is off by default on Windows.
- Settings exports include personal dictionary rules. After confirmation, the experimental Premiere Pro extension passes marker comments through a temporary local file. Voice commands can’t launch macros or AppleScript.

## About the demo

[Watch in English · 48 seconds](https://gorbov-live.github.io/mx-orbit/en/#video) · [English captions](https://gorbov-live.github.io/mx-orbit/media/en/subtitles.srt) · [Watch in Russian](https://gorbov-live.github.io/mx-orbit/#video)

The English edit combines the original Mac demo with an English dictation example recorded through the 0.18.1 recognition engine. The on-screen interface and earlier drafts are in Russian. The narration is synthetic. No messages were sent.

## Support

[Report an issue](https://github.com/gorbov-live/mx-orbit/issues/new) in English or Russian. Please include the OS and app versions, mouse model, connection type and steps to reproduce. Leave out serial numbers, recordings and private messages.

MX ORBIT is an independent, closed-source app. This repository contains the public website and documentation. GitHub’s automatically generated source archives contain those files. Download the DMG or ZIP above for the app. MX ORBIT is unaffiliated with Logitech or Telegram. Product names belong to their respective owners.

[Third-party notices](THIRD_PARTY.md)
