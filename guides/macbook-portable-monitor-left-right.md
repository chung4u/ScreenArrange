# How to switch a portable monitor between the left and right sides of a MacBook

At home, your portable monitor sits to the right of your MacBook. At a shared desk, the only space for it is on the left. If you move the pointer toward the monitor and hit a wall, try the opposite edge of the MacBook screen. If the pointer appears on the portable monitor, both screens are working. Their arrangement needs to change.

## Fix it once in macOS

1. With the MacBook open, go to **System Settings → Displays**. If both screens show the same content, select the portable monitor and set **Use as** to extend the desktop.
2. Click **Arrange**. Drag the rectangle for the portable monitor to the side where it sits on the desk. Line up the tops if the screens are level at the top.
3. Move the pointer across the shared edge near the middle. Then try near the top and bottom. If only part of the edge works, adjust the vertical offset so the overlapping section is where you usually cross.

If you rarely move the monitor, you can stop here. [Apple’s guide to Displays settings](https://support.apple.com/guide/mac-help/mh40768/mac) covers the built-in options.

## Save both positions in ScreenArrange Free

The same pair of displays can have two different physical arrangements. Choosing the last layout automatically can put the monitor on yesterday’s side. Save both arrangements and choose the side when you connect.

| Saved name | Portable monitor position | Main display | Test from the MacBook |
| --- | --- | --- | --- |
| Travel Left | Left of MacBook | MacBook | Move left to reach the monitor |
| Travel Right | Right of MacBook | MacBook | Move right to reach the monitor |

1. Connect the monitor and press **Control + Option + L** to open **Layouts**.
2. Choose **New Layout**, enter **Travel Left**, and set the external display to the left. Keep the MacBook as the main display. Use **Open in editor** if you need to adjust the height.
3. Select **Create & apply**. If a countdown appears, press **Return** to keep the layout or **Esc** to revert.
4. Repeat for **Travel Right** with the monitor on the right. Keep both layouts in extended mode.
5. In **Preferences → Display connections**, set this display pair to ask each time. Reconnect and choose the layout named for the monitor’s current side.

**Changing sides without unplugging?** Assign each layout a different shortcut in **Preferences → Shortcuts**. Try both while the monitor stays connected. The pointer should cross the edge named by each shortcut. [See the shortcut walkthrough](https://screenarrange.roylive.com/en/guides/layout-shortcuts/?utm_source=github&utm_medium=referral&utm_campaign=portable_monitor).

## Check the result

- **The pointer still gets stuck near one corner.** [Check where the two display edges overlap](https://screenarrange.roylive.com/en/guides/mac-mouse-wrong-screen-edge/?utm_source=github&utm_medium=referral&utm_campaign=portable_monitor).
- **The chooser didn’t appear.** A brief reconnect can skip it. Open **Layouts** manually and check the rule for the connected pair.
- **The pointer crosses correctly but an app is on the wrong screen.** The display arrangement is working. Drag that window across. Saving app positions is a separate, optional Pro feature.

[Download ScreenArrange for Apple silicon Macs running macOS 13 or later](https://screenarrange.roylive.com/download/ScreenArrange.dmg) · [More setup guides](../README.md#tools-and-support)

Written by the ScreenArrange team. If a layout behaves differently on your desk, [report the setup](https://github.com/chung4u/ScreenArrange/issues) with the monitor model, cable or dock, and which edge the pointer crossed. Leave out serial numbers and personal information.
