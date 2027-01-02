<p align="center"><img src="images/icon.png" width="80" alt=""></p>
<h1 align="center">ScreenArrange</h1>
<p align="center">Manage multiple displays from the Mac menu bar.<br>Restore windows when you reconnect. Choose from more resolutions with Enhanced HiDPI for sharper text.</p>
<p align="center">
  <a href="https://screenarrange.roylive.com/download/ScreenArrange.dmg"><strong>Download for Mac</strong></a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="https://screenarrange.roylive.com/?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=readme_home">Website</a> ·
  <a href="https://github.com/chung4u/ScreenArrange/releases">Release notes</a> ·
  <a href="CHANGELOG.md">2.0 highlights</a> ·
  <a href="PRESS.md">Press kit</a>
</p>
<p align="center">Apple silicon only · macOS 13 or later · Notarized by Apple</p>

<p align="center">
  <a href="https://screenarrange.roylive.com/?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=readme_overview#overview"><strong>▶ Watch the 35-second overview</strong></a> ·
  <a href="https://screenarrange.roylive.com/?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=readme_hidpivideo#hidpivideo">Enhanced HiDPI · 0:12</a>
</p>
<p align="center">
  <a href="https://screenarrange.roylive.com/?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=readme_overview#overview"><img src="images/overview-en.jpg" width="720" alt="Watch the overview. The presenter sees notes on the Mac while the audience sees the slides."></a>
  <br><em>Recorded in ScreenArrange for Mac. The workspace and text clarity comparison are simulations.</em>
</p>

## Features at a glance

| Feature | What you can do | Edition |
| --- | --- | --- |
| [Display layouts](https://screenarrange.roylive.com/en/features/display-layouts/?utm_source=github&utm_medium=referral&utm_campaign=readme_layouts) | Save screen positions, the main display, rotation and extended or mirrored mode. Switch with a click or a shortcut. | Free |
| Reconnect and wake | Set different rules for home and work. Restore a confirmed layout when your Mac wakes. | Free |
| [Brightness](https://screenarrange.roylive.com/en/features/brightness/) | Adjust one screen, make the brightness keys follow the pointer or change several displays together. | Free |
| [Resolution and refresh rate](https://screenarrange.roylive.com/en/features/hidpi/) | Try the HiDPI and 1× modes macOS offers and star your favorites. Choose a supported refresh rate. | Free |
| Mirroring | With one external display connected to your MacBook, click Mirror to share your desktop immediately. | Free |
| [Smart Window Memory](https://screenarrange.roylive.com/en/features/smart-windows-memory/) | Save window positions by display setup or layout. Preview, edit and choose whether to restore each profile automatically. | Pro |
| Enhanced HiDPI | Add more HiDPI resolutions on supported external monitors to keep text sharp at a comfortable size and make room for more windows. | Pro |
| [Presenter mode](https://screenarrange.roylive.com/en/features/presenter-mode/?utm_source=github&utm_medium=referral&utm_campaign=presenter11) | Share a 720p, 1080p, 2K or 4K virtual display. Preview the output and customize the presentation pointer on your Mac. | Pro |

<details>
<summary>See the menu bar and Window Memory screenshots</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/menu-dark-en.png">
    <img src="images/menu-en.png" width="310" alt="Compact menu bar panel with brightness sliders, layout switching, mirroring, Window Memory and Presenter mode">
  </picture>
  &nbsp;
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/memory-dark-en.png">
    <img src="images/memory-en.png" width="326" alt="Window positions on two displays with Notes and Preview selected and Mail unchecked">
  </picture>
</p>
<p align="center"><em>Restore Notes and Preview to their own screens. Leave Mail where it is.</em></p>

</details>

## How to restore your Mac display arrangement after reconnecting a monitor

If the pointer leaves the wrong edge of your screen, restore the **display layout** first. If the screens are in the right order but your apps opened on the wrong monitor, skip to **Smart Window Memory**.

### Save the display layout · Free

Open **Layouts** (⌃⌥L) and choose **New Layout**. Name the layout **Desk**, choose the display position and main display, then click **Create & apply**. Press Return if prompted to keep it. For a custom arrangement, choose **Open in editor** first. Drag the screens into place and double-click a screen to make it the main display.

For a portrait monitor, save a second layout called **Reading**. When you connect the monitor, the display chooser shows up to three layouts in a row. Click one to switch or open **More Layouts** for the rest. You can assign shortcuts in **Preferences → Shortcuts**. Brightness, resolution and refresh rate are separate from the layout.

For each set of displays, choose what happens on reconnect in **Preferences → Display connections**. ScreenArrange can ask each time, reuse the last layout or apply a specific one. You can also enable **Automatically restore layout on wake**.

**Does your portable monitor change sides?** Save *Travel Left* and *Travel Right* for the same pair of screens and pick one when you plug in. [Set up both layouts and test the pointer crossing](guides/macbook-portable-monitor-left-right.md).

### Save window positions · Pro

Put your notes on the MacBook and a PDF on the external monitor. In **Window Memory**, click **Save Window Positions**, select the two windows and check the preview. Choose **This display setup** to reuse their positions across layouts, or **Desk only** to save them just for the active layout.

Select a profile under **Saved profiles** to preview window positions by app. Click **Edit Windows** to adjust them or use **…** to rename or delete the profile. Click **Restore Now** to move matching windows back or turn on **Auto-restore** for this profile.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/profiles-dark-en.png">
    <img src="images/profiles-en.png" width="700" alt="Three saved profiles in Window Memory with two windows on separate displays in the selected profile">
  </picture>
</p>

> Open your apps and documents first. ScreenArrange can move and resize ordinary windows on a single or extended desktop. Exit full screen, restore minimized windows and end Presenter mode. Window records stay on your Mac and contain no screenshots or plain-text titles.

## Adjust each display

- **Brightness** — Drag a slider or enter a percentage. Option-drag to adjust displays together. Enable **Brightness keys follow the pointer** in **Preferences → Shortcuts** and hold Shift for smaller steps. Hardware control needs DDC/CI support across the connection. Software dimming is available in extended mode.
- **Scaling** — Expand a display card and click the resolution. On a 4K monitor, try 1920 × 1080 HiDPI for larger text or 2560 × 1440 HiDPI for more space if both are available.
- **Advanced controls** — Identify a screen, set the main display or change the refresh rate and rotation where supported. In extended mode, use the switch on an external display card to pause or resume its output while another screen stays active.
- **Enhanced HiDPI** — Enter an even number in **Custom width**. ScreenArrange calculates the height from the aspect ratio. For example, entering 3008 on the 16:9 monitor in the video gives 3008 × 1692. You can try modes that macOS already offers. Adding new modes requires Pro and administrator approval to install a display override. It affects all displays of the same model and may require a reconnect or restart. Available modes depend on your Mac, monitor and macOS version.

When trying a layout or resolution manually, press **Return** to keep it or **Esc** to revert. By default, ScreenArrange tries to restore the previous setting after 10 seconds without confirmation.

## Share a screen in a room or online

### TV or projector · Free

With your MacBook connected to one external display, click **Mirror** in **Layouts** or the **Display Chooser**. Your whole desktop and any visible notifications can appear on the other screen immediately. Click **Stop Mirroring** to restore the previous arrangement. ScreenArrange won’t start mirroring automatically on reconnect.

### Presenter mode · Pro

[Check what others can see before you share your Mac screen](guides/mac-screen-sharing-privacy-test.md) with a sample slide and a second device.

Keep your notes on your Mac and move your slides to a separate display for the meeting.

1. In **Presenter mode**, choose 720p, 1080p (default), 2K or 4K. Click **Start** and select the matching virtual display in your meeting app, such as **ScreenArrange 4K**.
2. Click **Choose Window** or press ⌃⌥P to present the front window. Preview the pointer size, click feedback and ring color. Click **?** to toggle the guide or use **Cover** to hide the shared content temporarily.
3. To set the resolution for your next presentation, click the current resolution in the preview title bar. The live display keeps its resolution.
4. Press ⌃⌥B to bring the window back. **Stop sharing in the meeting app before you click End presentation.**

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/presenter-dark-en.png">
    <img src="images/presenter-en.png" width="700" alt="4K UHD output at 3840 × 2160 with a 150% pointer and an orange click ring">
  </picture>
</p>

2K uses 2560 × 1440 and 4K uses 3840 × 2160. The quality your audience sees depends on your meeting app and connection.

> The audience sees everything visible on the shared display, including any browser tab you switch to. Bringing a window back or closing the preview can leave sharing active. Rehearse with a sample document and check the view on a second device.

## Install and try Pro

Open the [DMG](https://screenarrange.roylive.com/download/ScreenArrange.dmg), drag ScreenArrange to Applications and launch it. Click the displays icon in the menu bar. In **Preferences → Language**, follow the system or choose from 39 languages and regional variants.

Open **License** to start a **14-day Pro trial**. No card is required. When the trial ends, free features remain available and you won't be charged. A one-time purchase covers two Macs and two years of updates. You can keep using covered versions indefinitely. Click **PRO** in the footer to manage an active license. [Pricing and license terms](https://screenarrange.roylive.com/en/pricing/)

<details>
<summary>Permissions and privacy</summary>

Manage access in **System Settings → Privacy & Security**. Accessibility lets the brightness keys follow the pointer and lets ScreenArrange move windows for Smart Window Memory and Presenter mode. The menu sliders work without it. Screen Recording enables the local presentation preview. You may need to renew permissions after an update.

**Install and update statistics are off by default.** Choose whether to share in the welcome window. Updates keep your choice. If you haven’t chosen yet, you’ll see a one-time invitation. You can change this under **Preferences → Share install and update statistics**.

If enabled, ScreenArrange reports app versions, days active, installs and update results. Random installation and event IDs help prevent double counting. Records are kept for up to 90 days. Turning sharing off clears the local ID and unsent reports. [What gets shared](https://screenarrange.roylive.com/en/privacy/#app-statistics)

</details>

<details>
<summary>Updates and download verification</summary>

On 1.1.10 or later, choose **… → Check for Updates**. On 1.1.9 or earlier, quit ScreenArrange, drag the new copy from the DMG to Applications and choose **Replace**. You can check your Pro update coverage before installing.

Since 1.1.11, the app checks for updates and downloads them from the official site first, with GitHub as a fallback. It verifies the SHA-256 digest and signing identity before installation. For manual downloads, [verify the latest DMG locally in your browser](https://screenarrange.roylive.com/en/features/presenter-mode/?utm_source=github&utm_medium=referral&utm_campaign=presenter11#verify).

</details>

<details>
<summary>Back up layouts and share arrangements</summary>

In **Layouts**, open **…** to find **Export layouts** and **Import layouts**. Backups include display identifiers. To send an arrangement to someone else, use **Share arrangement** to leave out display identifiers, layout names, shortcuts and window positions.

</details>

## Tools and support

[No signal or stuck at 30 Hz?](https://screenarrange.roylive.com/en/tools/display-diagnosis/?utm_source=github&utm_medium=referral&utm_campaign=display_check) · [HiDPI calculator](https://screenarrange.roylive.com/en/features/hidpi/?utm_source=github&utm_medium=referral&utm_campaign=readme_scale#scale) · [Dead pixel test](https://screenarrange.roylive.com/en/tools/dead-pixel-test/?utm_source=github&utm_campaign=pixeltest) · [All browser tools](https://screenarrange.roylive.com/en/tools/?utm_source=github&utm_campaign=monitor_tools) · [Compare with BetterDisplay and MonitorControl](https://screenarrange.roylive.com/en/guides/betterdisplay-vs-monitorcontrol/?utm_source=github&utm_medium=referral&utm_campaign=readme_compare)

<details>
<summary>Browser tools in other languages</summary>

**Display troubleshooting** · [English](https://screenarrange.roylive.com/en/tools/display-diagnosis/?utm_source=github&utm_medium=referral&utm_campaign=display_check) · [简体中文](https://screenarrange.roylive.com/zh/tools/display-diagnosis/?utm_source=github&utm_medium=referral&utm_campaign=display_check) · [日本語](https://screenarrange.roylive.com/ja/tools/display-diagnosis/?utm_source=github&utm_medium=referral&utm_campaign=display_check) · [Deutsch](https://screenarrange.roylive.com/de/tools/display-diagnosis/?utm_source=github&utm_medium=referral&utm_campaign=display_check) · [Español](https://screenarrange.roylive.com/es/tools/display-diagnosis/?utm_source=github&utm_medium=referral&utm_campaign=display_check)

**Monitor tests** · [日本語](https://screenarrange.roylive.com/ja/tools/?utm_source=github&utm_campaign=tools_ja) · [Deutsch](https://screenarrange.roylive.com/de/tools/?utm_source=github&utm_campaign=tools_de) · [Español](https://screenarrange.roylive.com/es/tools/?utm_source=github&utm_campaign=tools_es)

</details>

[Report an issue or suggest a feature](https://github.com/chung4u/ScreenArrange/issues). Include your macOS version, Mac model, monitor and connection type. Remove personal details from screenshots.

ScreenArrange is closed source. This repository hosts product documentation, images and binary releases. GitHub’s automatic source archives contain only public documentation and images.
