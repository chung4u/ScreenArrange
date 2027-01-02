# How to check what others can see when you share your Mac screen

Before sharing slides and a browser demo in the same call, run a private test with two labels. Put **AUDIENCE** on a sample slide and **MY NOTES** in a separate note on your Mac. Use dummy text throughout the test.

If you're showing one document, try your meeting app's single-window sharing first. If you need to switch between apps while the meeting stays on one display, the steps below use [ScreenArrange Pro’s virtual display](https://screenarrange.roylive.com/en/features/presenter-mode/?utm_source=github&utm_medium=referral&utm_campaign=privacy_rehearsal#demo).

## Run a two-device rehearsal

Join a test meeting on your Mac and a second device. Mute the second device’s microphone and speakers. Use it as the audience view. On the Mac, open a separate browser window with only the demo tab, close unrelated windows and silence notifications.

1. Start **Presenter mode** in ScreenArrange. In the meeting app, choose the new ScreenArrange display as the source. Check the source name before starting the share.
2. Focus the sample slide and press **Control + Option + P**. Wait until **AUDIENCE** appears on the second device.
3. Run the checks below. Pause after each action so a delayed video feed doesn't hide a change.

| Action on your Mac | Expected on the second device | If the result differs |
| --- | --- | --- |
| Type a new line in **MY NOTES** on your Mac. | The slide stays visible. No notes appear. | Stop sharing. Check that the meeting is sharing the virtual display and the note is on the Mac's own display. |
| Recall the slide with **Control + Option + B**, focus the demo window and send it with **Control + Option + P**. | The demo replaces the slide. | Check the active window and the meeting’s selected source. |
| Open a second harmless tab in the shared browser window and switch to it. | The new tab can be visible to everyone. | If the image stays frozen, check for a paused feed. Don’t assume other tabs are hidden. |
| Recall the browser window. | The window leaves the shared display. The meeting can still be sharing. | Check the meeting’s sharing indicator before opening anything private. |

## End the share and check again

Stop sharing **in the meeting app**. Confirm on the second device that the shared feed has ended, then click **End presentation** in ScreenArrange. Closing the preview or recalling a window alone doesn't end the meeting share.

If **MY NOTES** appears at any point, stop sharing immediately. Repeat the test with dummy content after changing the source. Run it again if you move to a different meeting app or switch from an online call to a room projector.

[Review the window-switching steps](https://screenarrange.roylive.com/en/guides/share-one-window-on-mac/?utm_source=github&utm_medium=referral&utm_campaign=privacy_rehearsal) · [Back to ScreenArrange](../README.md)
