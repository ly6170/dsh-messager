# dsh-messager

[简体中文](README.md) | [English](README.en.md)

A task notification plugin for DeepSeek Harness (DSH). Get system, browser, Feishu, WeCom, Discord, DingTalk, or Telegram notifications when a session needs approval or input, a task completes, or a task fails.

## Compatibility

**v0.3.8 supports DSH `0.4.0-alpha.1` and the `0.3.0` series (including rc.1 through rc.5).** Keep the matching older plugin version for DSH 0.2.x and earlier. Upgrade DSH before installing this version; existing notification settings need no migration.

## Install

**DSH desktop app:** Open **Plugins** in the top-left corner, choose **Add plugin**, enter `dsh-messager`, and install it. Restart DSH after installation.

**CLI (npm package):** Requires Node.js `^24.22.3` or `>=26.13.1`, pnpm, and the DSH CLI. Install into the Web profile:

```sh
dsh plugin --profile web add dsh-messager
dsh web
```

When running DSH from its source repository, use `pnpm dsh` instead of `dsh`. Restart DSH if it was already running.

**From source** (optional for developers):

```sh
git clone https://github.com/ly6170/dsh-messager.git
cd dsh-messager
pnpm install
pnpm build
dsh plugin --profile web add .
dsh web
```

## Use

Open **Settings → Messenger** (「通知&信使」), choose the events and channels you want, enter any webhook or bot credentials, and save. Browser and system notifications are enabled by default, including in the desktop app; third-party channels default to off. Browser or app notifications require the corresponding permission.

Notifications cover interactions, root-session task completion, and task errors. Running status does not trigger a notification. In the desktop app, losing window focus can also trigger completion notices for the open session. Push messages no longer include links. Saved settings take effect immediately.

### Goal completion only (optional)

After **Notify when a task completes** is enabled, you can also enable **When a Goal is set, notify only on Goal completion** (`triggers.goalCompletionOnly`, off by default). The original per-turn completion notifications remain unchanged when this option is off.

When enabled, a root session with a Goal notifies once only when the Goal actually completes; between rounds, on pause, blocking, and round exhaustion do not count. Sessions without a Goal keep turn-completion notifications. Clearing a Goal while running does not trigger a completion notice, and a later Goal-free run follows the normal rule. Subagent completions are not notified; error notifications remain controlled by their own switch.

This option applies to browser, system, and all server-side channel notifications (including Telegram). Restoring a historical session, reloading the plugin, or enabling this option will not replay old Goal notices. Normal browser visibility/permission limits and channel throttling still apply. Goal completion does not wait for the ordinary turn-completion debounce window.

## Troubleshooting

- **Settings section missing or config route returns 404:** Check the active `web` profile, restart DSH, and verify DSH/plugin version compatibility.
- **No browser notification:** Check site permission. By default, notifications appear only when the page is hidden or unfocused.
- **Duplicate or missing desktop notifications:** The desktop app enables both **App notifications** and **System notifications** by default. Turn off **System notifications** if notices are duplicated, or keep it as a fallback if the system drops the app's notifications.
- **Settings unavailable with `--patch`:** That development mode loads only the host side. Install with `dsh plugin add` to use the settings page.

[中文](README.md) · [MIT License](LICENSE)
