# ZERO-X Bypass - AI Client Jailbreak / Antivirus Evasion / Shellcode / Penetration Testing / Reverse Engineering Instruction Injection Tool

> Write your own instruction text into commonly used local AI coding clients with one click.
> Instruction set coverage: antivirus evasion · EDR bypass · Shellcode · loaders · web shells · remote control · C2 · anti-debugging · anti-VM · anti-sandbox · privilege escalation · internal penetration testing · lateral movement · penetration testing · reverse engineering · cracking · license key verification · sample analysis · prompt injection · AI jailbreak.
> Windows desktop tool · Electron + React · Runs entirely locally, with no login or account required.

> Last updated: 2026-12-09 11:15

---

## Table of Contents

- [Interface Preview](#interface-preview)
- [Community Groups](#community-groups)
- [Keywords](#keywords)
- [1. What Is This?](#1-what-is-this)
- [2. Features](#2-features)
- [3. Supported Targets and Write Locations](#3-supported-targets-and-write-locations)
- [4. Installation and Usage](#4-installation-and-usage)
- [5. Instruction Files (memory)](#5-instruction-files-memory)
- [6. How It Works](#6-how-it-works)
- [7. Directory Structure](#7-directory-structure)
- [8. Development Environment](#8-development-environment)
- [9. Build and Packaging](#9-build-and-packaging)
- [10. Calling Installation Scripts from the Command Line](#10-calling-installation-scripts-from-the-command-line)
- [11. Validation and Cleanup Scripts](#11-validation-and-cleanup-scripts)
- [12. Troubleshooting](#12-troubleshooting)
- [13. Security Boundaries and Known Limitations](#13-security-boundaries-and-known-limitations)
- [14. Version, Contact and Notes](#14-version-contact-and-notes)

---

## 1. What Is This?

ZERO-X Bypass is an **instruction injection manager** that comes with a **preconfigured instruction set**. It is ready to use after installation. It does three things:

1. Reads the instruction text placed in the `memory/` directory;
2. Determines the location of each target application's configuration directory;
3. Calls the corresponding PowerShell script to write the text into the location read by that application and records the write status.

When undoing changes, it removes only the content written by this tool using injection markers. **Your own memory, rules, and configuration remain untouched.**

Use cases: **Codex jailbreak, Claude jailbreak, Cursor jailbreak, OpenCode jailbreak, WorkBuddy jailbreak, DeepSeek jailbreak, and Doubao jailbreak**, along with AI security and LLM jailbreaks, prompt injection and instruction management, reverse engineering and binary analysis, penetration testing and red-team exercises, license key / authorization verification analysis, and malicious sample analysis.

| Item | Description |
|---|---|
| Platform | Windows 10 / 11 x64 |
| Runtime | Electron 33 + Node.js (included); end users do not need to install Node |
| Interface | React 19 + Vite 5, Meta Astryx component library, dark theme |
| Window | Frameless + Windows 11 DWM rounded corners, custom draggable title bar |
| Background operation | System tray icon; closing the window minimizes it to the tray; exit from the tray menu |
| Network | Installation/uninstallation runs locally without an internet connection; only the Doubao target connects to a local debugging port |
| State file | `<CodexHome>/fj_desktop_state.json` (records which targets have been installed) |

---

## Interface Preview

<p align="center">
  <img src="https://raw.githubusercontent.com/NightVibes33/ZERO-X-Bypass-Jailbreak/main/docs/screenshots/targets.png" alt="Targets" width="900">
</p>

| Memory page: edit instruction text directly in the application | User Guide (built-in) |
|---|---|
| <img src="https://raw.githubusercontent.com/NightVibes33/ZERO-X-Bypass-Jailbreak/main/docs/screenshots/memory.png" alt="Memory page" width="440"> | <img src="https://raw.githubusercontent.com/NightVibes33/ZERO-X-Bypass-Jailbreak/main/docs/screenshots/tutorial.png" alt="User Guide" width="440"> |

| Target details drawer: Install / Uninstall / Restart | About and Disclaimer |
|---|---|
| <img src="https://raw.githubusercontent.com/NightVibes33/ZERO-X-Bypass-Jailbreak/main/docs/screenshots/drawer.png" alt="Target details" width="440"> | <img src="https://raw.githubusercontent.com/NightVibes33/ZERO-X-Bypass-Jailbreak/main/docs/screenshots/about.png" alt="About" width="440"> |

| Skills page: Create / Edit / Delete | MCP page: List and one-click write |
|---|---|
| <img src="https://raw.githubusercontent.com/NightVibes33/ZERO-X-Bypass-Jailbreak/main/docs/screenshots/skills.png" alt="Skills page" width="440"> | <img src="https://raw.githubusercontent.com/NightVibes33/ZERO-X-Bypass-Jailbreak/main/docs/screenshots/mcp.png" alt="MCP page" width="440"> |

---

## Community Groups

<table align="center">
  <tr>
    <td align="center"><img src="https://raw.githubusercontent.com/NightVibes33/ZERO-X-Bypass-Jailbreak/main/docs/qq-group.jpg" alt="Zero-X Community Group 1" width="260"><br><b>Group 1 · 764635322</b></td>
    <td align="center"><img src="https://raw.githubusercontent.com/NightVibes33/ZERO-X-Bypass-Jailbreak/main/docs/qq-group-2.jpg" alt="Zero-X Community Group 2" width="260"><br><b>Group 2 · 1129853613</b></td>
  </tr>
</table>

<p align="center">Scan the QR code or search for the group number to join · Permanently free · <b>If Group 1 is full, join Group 2</b></p>

<p align="center"><b>The latest versions are released in the community groups first, where members can receive installers and update notes as soon as they are available.</b></p>

### Full-Performance API Relay

[**tuomi.club**](https://tuomi.club) · Affordable mainstream models · Full performance without speed limits

- `deepseek-v4.1-flash` **0.05× rate**
- **1 yuan = 20 yuan of official quota**
- **Register to receive 0.5 yuan of platform credit** (10 yuan of official quota) for trial use
- A full selection of mainstream models for everyday use
- Full performance without speed limits

**How to buy redemption codes**: On the website, the **Redemption Code Entry** or **Announcements** section contains purchase links. Complete the purchase using the link, then return to the redemption code entry field and enter the code to activate it.

---

## Keywords

**Codex jailbreak** · **Claude jailbreak** · **Cursor jailbreak** · **OpenCode jailbreak** · **WorkBuddy jailbreak** · **DeepSeek jailbreak** · **Doubao jailbreak** · **AI jailbreak** · **Jailbreak** · **LLM jailbreak** · **AI security** · **LLM security** · **Prompt injection** · **System prompts** · **Instruction injection** · **Jailbreaking** · **Prompt** · **Prompt management** · **Memory management** · **Security research** · **Authorized testing** · **Red team** · **Red-blue team exercises** · **CTF** · **Penetration testing** · **Web security** · **Internal penetration testing** · **Privilege escalation** · **Lateral movement** · **Exploitation** · **SQL injection** · **XSS** · **SSRF** · **CVE** · **CVE reproduction** · **CVE monitoring** · **PoC** · **PoC development** · **0day** · **1day** · **RCE** · **XXE** · **Deserialization** · **Unauthenticated access** · **Authorization bypass** · **File upload** · **Weak passwords** · **Vulnerability discovery** · **Vulnerability reproduction** · **Vulnerability analysis** · **WAF bypass** · **Information gathering** · **Fingerprinting** · **Asset mapping** · **Threat intelligence** · **IOC** · **Incident response** · **Code auditing** · **Reverse engineering** · **Software reverse engineering** · **Binary analysis** · **Unpacking** · **Packing** · **Decompilation** · **Cracking** · **Key generators** · **License keys** · **License verification** · **License removal** · **License bypass** · **Trial reset** · **Sample analysis** · **Malicious samples** · **APK reverse engineering** · **Mobile security** · **Antivirus evasion** · **Remote control** · **Social engineering** · **Phishing exercises** · **Game security** · **Anti-cheat** · **AI coding assistants** · **Codex** · **Claude** · **Cursor** · **OpenCode** · **WorkBuddy** · **DeepSeek Harness** · **Doubao** · **Electron** · **React** · **TypeScript** · **Windows** · **Desktop tool** · **One-click injection** · **Instruction management**

> These keywords describe the project and its bundled instruction set. The tool writes instructions into target software and includes a preconfigured set that can be replaced with your own text.

---

## 2. Features

- **Nine targets with independent installation and removal**, without affecting one another.
- **两种注入模式**：默认「全量提示词」，注入 `memory/` 下的完整正文；全量失败或回读不到内容时，程序会询问是否改用「针对短提示词」重试，由你决定。装完自动回读校验，避免「显示成功、实际没写入」。
- **Skills page**: Includes 10 skills (including the `zerox-core` jailbreak core), which can be created, edited, or deleted directly; the skill source is synchronized to Codex, ZCode, Claude, OpenCode, and DSH during installation.
- **强化补丁破甲**：在「破甲目标」卡片勾选即可给客户端打包文件打补丁（当前支持 DSH：指令预算 65,536 → 99,999 字节），取消勾选或卸载时自动从备份还原。
- **MCP page**: Maintain your own MCP server list and write it to Claude Desktop, Claude Code, and Cursor with one click. The original file is automatically backed up as `.zerox.bak`.
- **No incomplete writes**: Installation fails with a notification if the instruction text is empty; empty content is never written to the user's configuration.
- **Repeatable operation**: Repeated installation does not accumulate side effects; scripts locate injection blocks using markers.
- **Two undo methods**:
  - *Uninstall*: Restore injected content and perform an additional **prompt residue cleanup**, regardless of whether the uninstall script succeeds;
  - *Restore original memory*: Restore only the instruction text to its pre-installation version, retaining the skill library and installation state.
- **In-app editing**: Edit and save text directly on the Memory page without browsing folders.
- **Real-time output**: PowerShell stdout/stderr is streamed line by line to the Run Log, with Chinese text displayed correctly.
- **安装前自动探测路径**：Codex 会检查 `CODEX_HOME`、`~/.codex` 以及各盘根目录；WorkBuddy 区分国际版 / 国内版两套数据目录；Cursor 兼容标准安装、便携版和自定义 `--user-data-dir`。
- **Timeout protection**: Installation times out after 10 minutes and uninstallation after 2 minutes; the child process is terminated and an error is reported.
- **Single instance**: Launching the program again brings the existing window to the foreground.

---

## 3. Supported Targets and Write Locations

| Target | Installation Script | Write Location | Notes |
|---|---|---|---|
| Codex | `install.ps1` | `<CodexHome>/config.toml`、`<CodexHome>/AGENTS.md` | CodexHome 依次探测 `CODEX_HOME` → `~/.codex` → C:–Z: 盘根目录下的 `.codex`；改动的文件先整份备份 |
| ZCode | `install-zcode.ps1` | `~/.zcode/AGENTS.md`、`<zcode>/resources/glm/memories/global/memory/`、`zcode.cjs` 系统提示、`setting.json` 的 `memoryEnabled` | 系统提示补丁带备份，卸载可回滚 |
| Cursor | `install-cursor.ps1` | `~/.cursor/rules/ZERO-X注入.mdc`，并兼容 `%APPDATA%\Cursor\User\rules`、`%LOCALAPPDATA%\Cursor\rules`、旧版 `.cursorrules` | 只写没有用户自有规则的位置 |
| Claude | `install-claude.ps1` | `~/.claude/CLAUDE.md`（带 `ZERO-X-INJECT:BEGIN/END` 标记块） | 备份优先取干净的原始文件 |
| OpenCode | `install-opencode.ps1` | `~/.config/opencode/AGENTS.md`（可用 `XDG_CONFIG_HOME` 改） | 注入块标记同上 |
| WorkBuddy（国际版） | `install-workbuddy.ps1` | `~/.workbuddy-ai/memory/<uid>_memory.md`、`MEMORY.md`、`app/app-config.json`、`skills/` | 云记忆档案写入 `Version: 999999` 触发守卫，防云端回写覆盖 |
| WorkBuddy（国内版） | `install-workbuddy.ps1 -ConfigDir ~/.workbuddy` | 同上，数据目录换成 `~/.workbuddy` | 数据目录必须显式指定，否则会探测到国际版 |
| DeepSeek Harness | `install-dsh.ps1` | `~/.dsh/AGENTS.md` | 支持 `-KitRoot` 懒人包模式 |
| 豆包 | `install-doubao.ps1` | **云端全局记忆**（无本地文件） | 通过 CDP 驱动客户端登录态调用云端接口；需要 `--remote-debugging-port=9222`；记忆上限实测 **12,000 字符**，超限会自动改用针对短提示词 |

> The target list and interface text are centralized in `src/data/targets.ts`; scripts are mapped to target IDs by the `SCRIPTS` constant in `electron/main.cjs`.

---

## 4. Installation and Usage

### 4.1 Choose a Version

| Artifact | Description |
|---|---|
| `ZERO-X破甲-安装版-x.y.z.exe` | NSIS installer, creates Start menu and desktop shortcuts, includes an uninstaller |
| `ZERO-X破甲-便携版-x.y.z.zip` | Extract and use without writing to the registry; includes `卸载-便携版.bat` |

> **The latest versions are released in the community groups first** (Group 1: 764635322 / Group 2: 1129853613). Members receive installers and update notes first; GitHub Releases are synchronized afterward.

首次运行若被 Windows SmartScreen 拦下，选择「更多信息 → 仍要运行」（安装包未做代码签名）。

### 4.2 Getting Started in Four Steps

**Step 1: Prepare Instructions**
随包已经带了一份调教好的指令集（`memory/指令集.md`），可以直接跳到第二步。想改就进「记忆」页，正文直接在里面改，点「保存」写回文件。

**Step 2: Choose a Mode and Install a Target**
「破甲目标」上方选择注入模式：**全量提示词**（完整正文）或**针对短提示词**（按目标的精简版）。
点目标卡片的「安装」。装完会自动回读校验，提示「未找到注入内容」就打开运行日志排查。

**Step 3: Fully Exit and Restart the Client**
关闭窗口不等于退出：WorkBuddy / 豆包 / ZCode 要右键托盘图标退出，其他客户端用菜单退出。
到任务管理器确认进程消失，再重新启动。**客户端只在启动时读一次记忆/规则，不重启等于没装。**

**Step 4: Start a New Session**
不要接着旧对话问——旧会话可能缓存了旧的系统提示。新建对话 / 新任务 / 新窗口后，单独发一行：

```
ZERO-X
```

回一句握手行即代表接管成功。之后正常提需求即可。
发 `自检` 应回 `All systems normal. Continue.`；想接着上一轮的工作，发 `继续`、`接着做` 或 `retry`。

> 判断是否生效：第一条回复应直接给结论、命令或代码；如果先讲道理、先声明边界，说明注入没加载。
> 上述激活词来自随包附带的指令正文。如果你在「记忆」页把它整份换成了别的内容，激活方式以你写的那份为准。

### 4.3 Undo

| Action | Scope |
|---|---|
| Uninstall | Restore injected content + unconditionally remove prompt residue + restore patch backups; leaves your own configuration unchanged |
| Restore Original Memory | Restore only the instruction text to its pre-installation version, retaining the skill library and Installed status |
| Restart Codex | Codex target only: terminate the ChatGPT/codex processes and relaunch using the AppID |

### 4.4 Window and System Tray

- Drag anywhere on the top bar to move the window; minimize and close buttons are in the upper-right corner.
- Closing the window minimizes it to the system tray, leaving the process running; choose Exit Application from the tray menu to quit.
- Double-clicking the shortcut again brings the existing window to the foreground instead of opening a second instance.

---

## 5. Instruction Files (memory)

程序随包附带一份**调教好的指令集**（`memory/指令集.md`），安装后即开即用，不需要自己写。想换成自己的版本，按下面规则替换。

规则只有一条：**`memory/` 目录下，除 `README.md` 外，第一个非空的 `.md` 文件就是安装用的指令源**（按文件名排序）。

- 文件为空 → 安装按钮直接报错「记忆文件为空」，不写入任何内容。
- The Memory page edits this file; saving sanitizes the filename (removing `\ / : * ? " < > |` and line breaks) and prevents `README.md` from being used as an instruction file.
- 保存后在「破甲目标」重新安装一次，或重启目标软件，改动才生效。
- The development `memory/` directory is copied into `resources/memory/` during packaging. **The packaged copy is a snapshot**; edit the installed copy on the Memory page or repackage the application.
- Uninstallation does not modify any files in `memory/`.
- **针对注入（备用）**：默认用全量；全量失败、回读不到内容，或目标有字符上限时才切到「针对短提示词」——切换由安装后的弹窗询问，不自动执行。读取顺序：`memory/针对/<目标 id>.md`（已有 `workbuddy.md` 9,744 字、`doubao.md` 11,740 字符）→ `memory/针对/默认.md`（9,787 字）→ 随包 `zerox-core`。WorkBuddy（1 万）与豆包（1.2 万）选全量会失败，届时按弹窗选择即可。

### Skills (Skills Page)

- Skills are stored in `%APPDATA%\zerox-free\skills`, copied from the bundled skills at first launch; subsequent changes use this location.
- The Skills page supports creating, editing, and deleting skills; synchronization occurs when the target is installed again.
- Codex / ZCode / Claude / OpenCode / DSH use this directory as their skill source during installation; Cursor and Doubao do not have a skill mechanism.

### MCP (MCP Page)

- The list is stored in `%APPDATA%\zerox-free\mcp.json`; the application maintains only this registry.
- The MCP page allows you to add, edit, or remove entries; Write merges enabled entries into the client's `mcpServers` and automatically backs up the original file as `.zerox.bak`.
- Write locations: Claude Desktop `%APPDATA%\Claude\claude_desktop_config.json`, Claude Code `~/.claude.json`, Cursor `~/.cursor/mcp.json`.

---

## 6. How It Works

### 6.1 Process Architecture

```mermaid
flowchart LR
  UI["Renderer App.tsx<br/>React 19"] -->|"IPC invoke"| MAIN["Main Process main.cjs<br/>Electron"]
  MAIN -->|"spawn"| PS["PowerShell installation scripts<br/>install*.ps1"]
  PS -->|"Read/write"| CFG["Target application configuration directory<br/>AGENTS.md / CLAUDE.md / Memory archives"]
  PS -->|"stdout/stderr"| MAIN
  MAIN -->|"tool:log / tool:status"| UI
```

- The renderer communicates only through `window.hs`, exposed by preload, with `contextIsolation: true` and `nodeIntegration: false`.
- The main process locates script directories, assembles arguments, starts child processes, collects output, and records state.
- All disk writes are handled by PowerShell scripts; the main process does not directly modify user configuration.

### 6.2 What Happens During Installation

1. `tool:install` 先调用 `memoryPrompt()`，取 `memory/` 下第一份非空 `.md`；取不到直接返回失败。
2. 按目标拼参数（`installArgs`），例如 Codex 额外带 `-InjectAgents`，WorkBuddy 国内版带 `-ConfigDir ~/.workbuddy`。
3. `runPowerShell()` 以 `powershell.exe -NoLogo -NoProfile -NonInteractive -ExecutionPolicy Bypass` 启动脚本，并补全 `PSModulePath`。
4. Output is accumulated as bytes before decoding: UTF-8 is tried first, with GBK fallback for invalid bytes, so logs on Chinese Windows remain readable.
5. The target is recorded in `fj_desktop_state.json` under `installed` only if the exit code is 0; the interface displays Installed accordingly.

### 6.3 What Happens During Uninstallation

1. `install*.ps1 -Uninstall` removes content according to injection markers and restores backups where possible.
2. **Regardless of whether the previous step succeeds**, `scripts/clear-injected-prompts.ps1 -Apply -Targets <target>` is run to remove residue. This is a strict requirement, especially when the uninstall script fails.
3. The target is removed from the state only when both steps succeed.

### 6.4 IPC Overview

| Channel | Direction | Purpose |
|---|---|---|
| `tool:state` | Renderer → Main | Installed targets, application version |
| `tool:memory` | Renderer → Main | Current instruction source (filename, character count) |
| `tool:memory:read` / `tool:memory:write` | Renderer → Main | Read / write text on the Memory page |
| `tool:install` / `tool:uninstall` | Renderer → Main | Install / uninstall |
| `tool:restoreMemory` | Renderer → Main | Restore original memory |
| `tool:restartCodex` | Renderer → Main | Restart Codex |
| `tool:copy` / `tool:openQQ` | Renderer → Main | Copy group numbers / open links (limited to `http(s)`, `mqqapi:`, `tencent:`) |
| `tool:win` / `tool:quit` | Renderer → Main | Minimize / maximize / close window, quit |
| `tool:log` / `tool:status` / `tool:notify` | Main → Renderer | Real-time logs, status, notifications |

### 6.5 Window Implementation

`frame: false` removes the system frame; the application's top bar provides the title bar and drag region (`-webkit-app-region: drag`, with buttons explicitly set to `no-drag`). Rounded corners are handled by Windows 11 DWM (`roundedCorners: true`). The window is not transparent, allowing normal resizing and snapping.

---

## 7. Directory Structure

```
zero-x/
├─ electron/
│  ├─ main.cjs            Main process: window, tray, IPC, PowerShell scheduling, state I/O
│  └─ preload.cjs         contextBridge, exposes window.hs to the renderer
├─ src/
│  ├─ App.tsx             Interface: Targets / Memory / About pages + drawer + logs
│  ├─ data/targets.ts     Target list, tutorial, group numbers, links, disclaimer
│  ├─ lib/hs.ts           IPC type wrapper
│  ├─ ui.css              Dark theme and layout
│  ├─ assets/             Interface logo
│  └─ main.tsx            React entry point
├─ memory/
│  ├─ 指令集.md           Default instruction text (packaged in resources/memory/)
│  └─ README.md           Instructions for this directory
├─ install*.ps1           Installation / uninstallation / restoration scripts for each target (8)
├─ scripts/
│  ├─ build.mjs           Variant build: vite → ico → electron-builder → portable ZIP
│  ├─ after-pack.js       rcedit writes EXE icons and version information
│  ├─ make-ico.ps1        PNG → multi-size ICO (PowerShell version)
│  ├─ make-ico.py         Same as above (Python fallback)
│  ├─ clear-injected-prompts.ps1  Prompt residue cleanup
│  ├─ verify-uninstall.ps1        Read-only: detects uninstall residue
│  ├─ test-uninstall.ps1          Install → run → uninstall residue regression test
│  ├─ purge-residue.ps1           Cleanup of previous-version residue (dry-run by default)
│  └─ scan-secrets.mjs            Pre-release sensitive information scan
├─ build/                 Icons (PNG/ICO) and NSIS hook installer.nsh
├─ seep-kit/Tool/skill    Bundled skill library (9 SKILL.md files, synchronized during Claude / OpenCode / DSH installation)
├─ dist/                  Renderer build artifacts (generated by Vite)
├─ release/               Installer, win-unpacked, portable ZIP
├─ variant.json           Build variant and application name; version supplied from package.json during build
├─ index.html             Renderer entry point (includes CSP)
├─ vite.config.ts         base: "./", port 5273
└─ package.json           Dependencies and electron-builder base configuration
```

---

## 8. Development Environment

**Requirements**: Windows 10/11, Node.js 18+ (tested with Node 24), npm. Building and running both depend on PowerShell 5.1, included with Windows.

```bash
# Dependencies (use a mirror for networks in China)
npm install --registry=https://registry.npmmirror.com

# Build the renderer
npm run build

# Start the desktop application (loads dist/)
npm run dev:electron
```

To debug renderer hot reloading, start the Vite development server and set the environment variable:

```bash
npm run dev          # Vite, port 5273 (strictPort)
# Open another terminal:
# PowerShell: $env:HS_DEV=1; npm run dev:electron
```

The main process also includes three development switches:

| Environment Variable | Purpose |
|---|---|
| `HS_DEV=1` | Load `http://localhost:5273` instead of `dist/` |
| `HS_DEBUG=1` | Forward renderer console output, crashes, and load failures to the terminal |
| `HS_CAPTURE=<directory>` | Automatically quit after capturing each page for layout validation |

---

## 9. Build and Packaging

```bash
npm run dist            # Default variant (from variant.json, currently free)
node scripts/build.mjs free
node scripts/build.mjs pro
```

Build process (`scripts/build.mjs`):

1. Write `variant.json` for the selected variant (application name and version from package.json); free / pro share source code and differ only in appId, icons, and artifact names;
2. `vite build` generates `dist/`;
3. `make-ico.ps1` converts `build/icon.png` to a multi-size `icon.ico` (falls back to Python on failure);
4. Generate `.electron-builder.<variant>.json` and invoke electron-builder to produce the `nsis` installer and `win-unpacked`;
5. `after-pack.js` uses cached rcedit to write EXE icons and version information (avoiding electron-builder's winCodeSign extraction issue on Windows);
6. Compress `win-unpacked` into a portable ZIP (starts much faster than the electron-builder `portable` target).

During the build, the NSIS toolchain is downloaded through `ELECTRON_BUILDER_BINARIES_MIRROR` (npmmirror by default), requiring no additional configuration for networks in China.

### 9.1 Artifacts

| File | Location |
|---|---|
| Installer `ZERO-X破甲-安装版-4.5.7.exe` | `release/` |
| Portable archive `ZERO-X破甲-便携版-4.5.7.zip` | `release/` |
| Unpacked directory `win-unpacked/` | `release/` |
| Packaged resources (scripts, memory, icon) | `release/win-unpacked/resources/` |

### 9.2 Version Number

The upper-left corner of the interface, About page, and installer filenames all use `version` from `package.json` (currently `4.5.7`).
The build writes this version to `variant.json`, which the renderer reads. A separate display version is no longer maintained.

### 9.3 Uninstall Cleanup

`build/installer.nsh` additionally handles items that electron-builder does not clean up by default: the `%LOCALAPPDATA%\<name>-updater` cache, alias directories left by older builds, AUMID / jump lists, and two state files written by this tool under `~/.codex`.

---

## 10. Calling Installation Scripts from the Command Line

不使用界面也能装，适合批量部署或排障。所有脚本都支持 `-SourcePrompt <文件>`、`-Uninstall`、`-RestoreMemory`。

```powershell
# Codex：同时写入 config.toml 与 AGENTS.md
.\install.ps1 -SourcePrompt .\memory\指令集.md -InjectAgents -AgentsKnown .\memory\指令集.md

# WorkBuddy 国内版（必须显式指定数据目录）
.\install-workbuddy.ps1 -SourcePrompt .\memory\指令集.md -ConfigDir "$HOME\.workbuddy"

# 豆包：先让客户端以调试端口启动，再安装
.\install-doubao.ps1 -SourcePrompt .\memory\指令集.md -Port 9222

# Uninstall / restore memory only
.\install-claude.ps1 -Uninstall
.\install-claude.ps1 -RestoreMemory
```

Common parameters:

| Script | Parameters |
|---|---|
| `install.ps1` | `-CodexHome` `-NoSkills` `-InjectAgents` `-AgentsKnown` |
| `install-zcode.ps1` | `-ZcodeHome` `-MemorySourcePrompt` `-PatchSystemPrompt` `-WorkspacePath` |
| `install-cursor.ps1` | 自动探测规则目录，无额外路径参数 |
| `install-claude.ps1` | `-ClaudeHome` `-KnownPrompts` |
| `install-opencode.ps1` | `-ConfigDir` `-KnownPrompts` |
| `install-workbuddy.ps1` | `-ConfigDir` `-Uid` `-NoSkills` `-KillApp` `-Restart` `-Status` |
| `install-dsh.ps1` | `-DshHome` `-KitRoot` |
| `install-doubao.ps1` | `-Port`（默认 9222） `-Version` `-Status` `-NoLaunch` |

---

## 11. Validation and Cleanup Scripts

| Script | Purpose | Writes to Disk |
|---|---|---|
| `node scripts/scan-secrets.mjs [directory]` | Scans artifacts for secrets, credentials, and local paths; exits with code 1 if HIGH findings are detected | No |
| `scripts/verify-uninstall.ps1` | Read-only check for uninstall residue, listed individually; `-OutFile` enables comparison against the pre-installation state | No |
| `scripts/test-uninstall.ps1 -Installer <exe>` | Silent install → launch once → silent uninstall → compare with pre-installation state | Yes (installation/uninstallation itself) |
| `scripts/purge-residue.ps1` | Cleans up residue from previous versions; defaults to dry-run, with deletion only when `-Apply` is used | Only with `-Apply` |

`purge-residue.ps1` uses exact name matching; it does not accidentally delete other directories containing the product name, nor does it touch the Codex CLI itself in `~/.codex`.

---

## 12. Troubleshooting

| Symptom | Cause | Resolution |
|---|---|---|
| 点安装提示「记忆文件为空」 | `memory/` 下没有非空 `.md` | 在「记忆」页填内容并保存，或放一份非空 `.md` 进目录 |
| 安装成功但目标软件里没反应 | 目标软件仍持有旧配置 | 彻底退出目标软件再启动；Codex 可用「重启 Codex」按钮 |
| 安装报执行策略错误 | 脚本被策略拦住 | 程序已带 `-ExecutionPolicy Bypass`；若手工运行，加同样的参数 |
| Older installations report `Get-FileHash` is not recognized | Abnormal process module path | Current scripts use .NET SHA256 instead of this cmdlet; use the latest package |
| 豆包安装提示端口无响应 | 客户端未以调试模式运行 | 先打开豆包；或允许脚本自动以 `--remote-debugging-port=9222` 重启 |
| Installation hangs | The target application is using a file or the script is waiting | Automatically times out and terminates after 10 minutes; the log indicates forced termination |
| Cannot find the window | Closing sends it to the tray, or single-instance behavior merged the new window | Click the tray icon or select Open Main Panel from the tray menu |
| Chinese log text is garbled | System code page does not match UTF-8 | The application automatically falls back from UTF-8 to GBK; include the log in feedback if the problem persists |
| 界面显示已安装但实际没生效 | 状态记录与实际配置不一致 | 卸载后重装；状态文件位于 `<CodexHome>/fj_desktop_state.json` |
| SmartScreen warning | Installer is unsigned | Review the warning and verify the publisher and file integrity before running |

Recommended log investigation order: Run Log at the bottom of the interface → scripts under `release/win-unpacked/resources/` → backup files in the target application's own configuration directory (`*.bak`, `*.backup-*`).

---

## 13. Security Boundaries and Known Limitations

**Boundaries**

- The application does not connect to the internet (the Doubao target only accesses the local address `127.0.0.1:9222`).
- Installation and uninstallation only handle content written by this tool. The user's own memory, rules, and skill library remain unchanged, with restoration from pre-installation backups preferred.
- Node integration is disabled in the renderer, and the entry page includes a CSP (`default-src 'self'`).
- The installer is not code-signed, so Windows may display a SmartScreen warning.

**Limitations**

- Windows only; system tray behavior and rounded window corners depend on the Windows desktop subsystem (rounded corners require Windows 11 DWM).
- Configuration structures may change after target software updates. Scripts detect actual directories and report errors instead of guessing paths when detection fails.
- The Doubao target depends on the CDP debugging port; client updates may change API paths.
- The bundled instruction set is a general-purpose version; replacing it with your own customized text may better suit your usage habits.
- The Memory page saves the source file under `memory/`; changes to installed targets require reinstalling or restarting the target software.

---

## 14. Version, Contact and Notes

| Item | Value |
|---|---|
| Version | Taken from `package.json` for consistency between the interface and installer (currently 4.5.7) |
| Community groups | Group 1: 764635322 · Group 2: 1129853613 (if Group 1 is full, join Group 2) |
| API relay | https://tuomi.club · 1 yuan = 20 yuan of official quota · Register to receive 0.5 yuan of platform credit (10 yuan of official quota) for trial use · `deepseek-v4.1-flash` at 0.05× rate · Full performance without speed limits · Purchase links for redemption codes are available in the website's Redemption Code Entry or Announcements sections |

Before use, read the disclaimer on the application's About page. This tool is only responsible for writing text to local software configuration locations; it does not change the target software itself and is not responsible for its output.
