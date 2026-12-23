# dsh-messager

[简体中文](README.md) | [English](README.en.md)

DeepSeek Harness（DSH）的任务通知插件。会话需要审批、提问或计划审核，任务完成或出错时，可发送系统通知、浏览器通知，以及飞书、企业微信、Discord、钉钉、Telegram 消息。

## 兼容版本

**v0.3.8 同时支持 DSH `0.4.0-alpha.1` 与 `0.3.0` 系列（含 rc.1 ~ rc.5）。** 使用 DSH 0.2.x 及更早版本请保留对应的旧版插件。升级 DSH 后再安装本版本；现有通知配置无需迁移。

## 安装

**DSH 桌面版：**点击左上角「插件」→「添加插件」，输入 `dsh-messager` 并安装。安装后重启 DSH。

**命令行版（npm 包）：**需要 Node.js `^24.22.3` 或 `>=26.13.1`、pnpm 和 DSH CLI。将包安装到 Web profile：

```sh
dsh plugin --profile web add dsh-messager
dsh web
```

如果从 DSH 源码仓库运行，将 `dsh` 换为 `pnpm dsh`。安装后若 DSH 已在运行，请重启。

**从源码安装**（开发者可选）：

```sh
git clone https://github.com/ly6170/dsh-messager.git
cd dsh-messager
pnpm install
pnpm build
dsh plugin --profile web add .
dsh web
```

## 使用

打开 DSH 设置页的「通知&信使」分区，选择触发时机、启用通道并填写对应的 webhook 或 Bot 信息，然后保存。浏览器通知和系统通知默认开启（含桌面版）；第三方通道默认关闭。浏览器或应用通知还需要相应权限。

通知只针对需要交互、根会话任务完成和任务出错；运行中的蓝色状态不会触发通知。桌面版窗口失焦时也会提醒当前会话完成。推送消息不再附带跳转链接。配置修改保存后即可生效。

### 仅在 Goal 完成后通知（可选）

在「触发时机」中开启「任务完成时通知」后，可开启「设置了 Goal 时，仅在 Goal 完成后通知」（`triggers.goalCompletionOnly`）。**默认关闭**，保留原有单轮完成通知。

开启后，有 Goal 的根会话仅在 Goal 真正完成时提醒一次；换轮、暂停、受阻和轮数耗尽均不算完成。无 Goal 的会话继续按单轮完成提醒；运行中清除 Goal 不会触发完成通知，后续无 Goal 的运行恢复原规则。子代理完成不提醒，错误提醒仍由原来的错误开关独立控制。

此选项同时适用于浏览器、系统通知和所有服务端通道（含 Telegram）。恢复历史会话、重新加载插件或打开此选项不会补发旧 Goal 通知。浏览器的可见性/权限限制及通道限流仍然有效；Goal 完成无需等待普通单轮通知的防抖窗口。

## 常见问题

- **设置分区未出现或配置路由返回 404**：检查插件是否安装到当前使用的 `web` profile、DSH 是否已重启，以及 DSH 与插件版本是否兼容。
- **浏览器通知未出现**：检查站点通知权限；默认仅在页面隐藏或失焦时发送。
- **桌面版通知重复或未出现**：桌面版默认同时启用「应用通知」和「系统通知」；如重复可在设置页关闭「系统通知」，如应用通知被系统丢弃则可保留「系统通知」作为兜底。
- **用 `--patch` 调试时设置不可用**：该模式只加载 host 端。要使用设置页，请通过 `dsh plugin add` 安装。

[English](README.en.md) · [MIT License](LICENSE)
