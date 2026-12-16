# Browser notifications

Notifies you when a DSH task finishes or needs your answer or approval. Clicking the browser notification brings the DSH tab to the front.

## Install

This repository is a local DSH bundle. Requires DSH 0.3.x and pnpm. Clone this repository, then in DSH open **Plugins → Add plugin** and install the checked-out directory.

## Enable

1. Open **Settings → General → Notifications**.
2. Turn on **Browser notifications**.
3. Allow notifications for this site when the browser asks.
4. Click **Send test notification** to check the browser and operating-system notification path.

The switch is local to this browser origin. Turning it off stops notifications from this page without revoking the browser's site permission.

## Behavior

- **Task finished**: sent when a user-facing session stops running after a turn, including turns that end without a final answer. A failed turn is labeled **Task failed** when the Host reports it. Completions of subagent sessions are not announced.
- **Needs you**: sent when an approval, question, or plan review becomes pending in a session.
- Automatic notifications are sent only while this DSH tab lacks focus: either the browser window is unfocused or the tab is hidden/inactive. The manual **Send test notification** action still sends while the settings row is visible.
- Every new task event and pending request produces its own notification instead of reusing an existing notification tag, so an earlier banner does not swallow the visual alert. A pending approval or answer notification closes when that request is resolved. Clicking a notification focuses the DSH tab.
- The feature runs in the browser page and sends no model requests. It cannot notify while this DSH tab is closed.

## Limitations

- Browser notification permission is required. The switch cannot change a permission that is blocked in the browser's site settings.
- Events that occur while this tab has focus are not replayed when the tab later loses focus.
- Activity that is already present when the page loads is treated as the starting baseline, so it does not produce a burst of notifications.
- Each open DSH tab evaluates status independently. With several tabs open, more than one tab may request a notification for the same event.

## Compatibility

Notifications come from the DSH Web page through the browser's Notification API, so the plugin is not tied to one operating system. It was tested with DSH 0.3.0-rc.2 on macOS with Firefox. Windows and Linux depend on the browser supporting notifications and on the desktop notification service being available, for example a notification daemon on Linux. Notification display and click-to-return behaviour were not verified on those platforms.

## License

Copyright (C) 2026 zhijuyingfeng.

Licensed under the GNU General Public License v3.0 only (`GPL-3.0-only`). See [LICENSE](LICENSE).
