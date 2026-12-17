# danmo-host

零编译、零 `npm install` 的 **Danmo（淡墨）** 本地 Chrome Native Messaging Host（主机名：`com.danmo.host`）。  
只需要本机安装 **Node.js ≥ 20**，即可在任意新电脑上完成部署与握手验证。

## 目录结构

```text
danmo-host/
├── dist/
│   ├── remote-gateway.cjs         # 自包含单文件网关（已打包全部运行依赖）
│   └── remote-gateway.meta.json   # 构建哈希与元信息
├── scripts/
│   ├── register-native-host.mjs   # 跨平台 Native Host 注册 / 校验 / 卸载脚本
│   └── verify-native-launcher.mjs # 本地握手与 /health 连通性验证
├── install.ps1                    # Windows 一键部署脚本
├── install.sh                     # macOS / Linux 一键部署脚本
├── uninstall.ps1                  # Windows 卸载脚本
└── uninstall.sh                   # macOS / Linux 卸载脚本
```

## 前置要求

- **Node.js ≥ 20**（Windows 可运行 `winget install OpenJS.NodeJS.LTS`，macOS 可运行 `brew install node`）
- 已在 Chrome / Edge / Brave 中加载扩展并获取 32 位扩展 ID（可在扩展侧边栏“本机引导”或 `chrome://extensions` 中查看）

## Windows 一键构建扩展

将扩展源码 `danmo` 与本仓库 `danmo-host` 放在同一父目录，并在 `danmo` 中准备好 Node.js、pnpm 和项目依赖。双击本仓库的 `build-extension.bat`，脚本会重新构建共享包和扩展，产物位于 `danmo\extension_pack`。首次安装时，在 `chrome://extensions` 开启开发者模式并选择“加载已解压的扩展程序”，指定该目录；更新后在扩展管理页面点击对应扩展的刷新按钮。

## 方式一：远程一行命令安装（无需克隆仓库）

仓库地址：https://github.com/jier-tech/danmo-host  
最新版本下载页：https://github.com/jier-tech/danmo-host/releases/latest

### Windows (PowerShell)

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/jier-tech/danmo-host/main/install.ps1))) -ExtensionId <你的32位扩展ID>
```

### macOS / Linux (Terminal)

```bash
curl -fsSL https://raw.githubusercontent.com/jier-tech/danmo-host/main/install.sh | sh -s -- --extension-id <你的32位扩展ID>
```

脚本会自动把文件安装到固定用户目录，避免删除临时文件后失效：
- Windows: `%LOCALAPPDATA%\Danmo\host`
- macOS / Linux: `~/.local/share/danmo/host`

## 方式二：下载 ZIP 或 Git Clone 本地安装

1. 前往 [Releases](https://github.com/jier-tech/danmo-host/releases/latest) 下载源码压缩包（或在 GitHub 点击 **Code → Download ZIP**）并解压，或执行 `git clone https://github.com/jier-tech/danmo-host.git`。
2. 在解压后的目录执行：

### Windows (PowerShell)

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1 -ExtensionId <你的32位扩展ID>
```

### macOS / Linux

```bash
sh ./install.sh --extension-id <你的32位扩展ID>
```

安装完成后，回到 Chrome 扩展侧边栏点击 **验证并连接**。

## 诊断与卸载

### 重新检测 Native Host 状态

```powershell
# Windows
node "$env:LOCALAPPDATA\Danmo\host\scripts\register-native-host.mjs" --check --extension-id <你的32位扩展ID>
```

```bash
# macOS / Linux
node ~/.local/share/danmo/host/scripts/register-native-host.mjs --check --extension-id <你的32位扩展ID>
```

### 卸载

```powershell
# Windows（加 -Purge 同时删除已安装的程序文件）
powershell -ExecutionPolicy Bypass -File .\uninstall.ps1 -Purge
```

```bash
# macOS / Linux（加 --purge 同时删除已安装的程序文件）
sh ./uninstall.sh --purge
```
