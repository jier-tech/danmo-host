# Danmo 远程 Host 部署与更新

## 一分钟上手

在 Chrome 里打开「设置 → 引导 → 远程引导 → SSH 自动」，填写 SSH 地址，点击「一键连接并保存」。本机 Host 会通过 SSH 检查远程环境、按需上传网关、启动服务并验证连接。首次连接和日常同步都不要求服务器能访问 GitHub。远程服务器需提供 POSIX sh、OpenSSH 服务和 Node.js，推荐 Node.js 20 或更高版本。

部署后可在服务器上运行以下命令。默认安装会创建 `~/.local/bin/danmo-host`，短命令要求该目录在 PATH 中。

```sh
danmo-host status
danmo-host check
danmo-host update
```

也可以从本机发起更新，下面的写法适用于 PowerShell 和常用 POSIX shell。

```sh
ssh user@host '~/.local/bin/danmo-host update'
```

**发布前可直接使用 SSH 自动部署和「同步本机」。** GitHub 安装需要先把远程安装脚本与管理器发布到 `jier-tech/danmo-host/main`。稳定版更新需要对应的 Release 附件。仓库内的 `install.sh` 和 `install.ps1` 仍用于浏览器所在机器上的 Native Host。

## 在扩展里管理

| 位置 | 用法 |
| --- | --- |
| 远程引导 → 远程 Host → 查看状态 | 通过 SSH 读取运行状态和当前版本，不访问 GitHub。 |
| 立即部署 / 同步本机 | 上传本机网关构建。文件内容一致时跳过上传。 |
| 连接时同步本机版本 | 默认开启，设置随主机配置保存。关闭后继续使用已有构建，首次部署仍会安装。 |
| 检查更新 → 一键更新 | 本机访问 GitHub，下载并校验 Release，再经 SSH 上传。更新后锁定该构建。 |
| ••• | 复制命令、指定版本或 main、重新部署、重启、查看日志、锁定、解锁、回退和卸载。重新部署会解除锁定。 |
| 设置 → 连接 → 远程 Host | 勾选已保存的 SSH 自动主机，逐台检查、同步或更新。跳过忙碌或已锁定的主机，单台失败不影响其他主机。批量操作需要免密认证或可用的本次连接凭据。 |

侧栏打开且有已保存的 SSH 自动主机时，扩展会检查 GitHub 稳定版元数据，成功结果缓存一天。此检查不会逐台连接服务器。查看主机状态后，若当前构建与已知稳定版不同，标题旁显示圆点。同一版本的不同构建可以通过哈希前缀区分。

## 手动隧道与直连 WSS

在「远程引导」中选择对应模式，按界面提示复制服务器安装命令。命令包含访问令牌，请仅在可信终端中使用。首次安装需 Node.js 20+ 和 curl。手动安装默认在本机环回地址常驻，需自行配置开机启动。直连 WSS 需通过带 TLS 的反向代理转发至环回端口。浏览器不经 WSS 下发系统维护命令。

以下是 GitHub 入口上线后的独立安装示例。未提供令牌时程序会自动生成，保存在服务器用户目录下的 `~/.danmo-server/host.json` 中。请勿分享该文件及 `state.json`。

```sh
curl -fsSL https://raw.githubusercontent.com/jier-tech/danmo-host/main/install-remote.sh | DANMO_HOST_PORT=17891 sh
```

如果只发布了 main 构建，可在安装命令末尾使用 `sh -s -- main`。通过 SSH 自动部署的服务在没有会话、连接或作业时默认 30 分钟后退出，下次连接会按需拉起。自定义目录使用 `node /你的目录/danmo-host.cjs status` 等命令，避免不同实例共用短命令。

## 命令速查

| 命令 | 说明 |
| --- | --- |
| `danmo-host version` / `status` | 查看版本、构建、进程状态、监听端口和锁定状态。追加 `--json` 可读取详细状态。 |
| `danmo-host check` | 检查最新稳定版，不替换文件。 |
| `danmo-host update` | 安装最新稳定版，锁定为当前构建。 |
| `danmo-host update v0.2.0` | 安装指定的已发布版本。此处版本号仅为示例。 |
| `danmo-host update main` | 显式切换至开发渠道的当前构建。 |
| `danmo-host pin` / `unpin` | 暂停或恢复自动同步。显式指定版本仍可更换构建。 |
| `danmo-host logs` / `restart` | 查看最近 8 KiB 日志或重启服务。 |
| `danmo-host rollback` | 切换回上一份可用构建并锁定。 |
| `danmo-host uninstall --yes` | 停止并移除受管程序和连接配置，保留日志及项目文件。 |

## 更新与恢复

- GitHub 稳定版检查版本、元数据、SHA256SUMS 和网关文件的完整 SHA-256。main 和本地同步使用构建元数据或本机计算的散列。校验和用于检测损坏，发布仓库仍是信任来源。
- 扩展发起更新时会检查协议、主版本和开发阶段的次版本。独立终端更新前请自行确认浏览器扩展兼容性。
- 有活动会话或部署任务时，自动连接优先沿用当前服务，等下次空闲连接再同步。手动更新需要稍后重试。重启会使空闲连接短暂断开。
- 更新保留访问令牌并尽量复用端口。管理器检查新进程号、构建哈希、版本、协议及健康响应。启动失败时恢复可用的旧构建并锁定。正常轮换保留当前与上一份构建。日志位于服务目录的 `server.log`。
- 遇到 `Host locked` 时，先确认是否有其他部署在执行。只有确认记录的管理进程已经退出后才可清理残留的 `.host.lock`。

## 维护者发布流程

1. 在 Danmo 源码仓库运行 `pnpm build`、`pnpm verify:remote-host`、`pnpm verify:remote-ssh`，并执行 `pnpm host:sync` 与 `pnpm host:check`。默认目标是同级的 danmo-host 仓库。同步会生成网关、元数据、校验清单、远程安装器、命令行管理器、本文和发布工作流。
2. 按项目版本规范检查两边的版本字段、变更日志、现有标签和 Release。获得发布授权后，再分别发布对应源码及 Host 文件并创建同版本标签。
3. 在 danmo-host 仓库的 main 分支手动运行「Release remote Host」，输入两个仓库中都已存在的标签。工作流需要能够读取对应的 Danmo 源码标签。它会重新构建、验证并创建新的 Release，附带 `remote-gateway.cjs`、`remote-gateway.meta.json` 与 `SHA256SUMS`。不会覆盖已有 Release。

## 总结

日常维护只需连接主机。缺少公网访问时使用本机同步，统一发布时选择 GitHub 稳定版，特殊环境可锁定特定版本。单机维护、批量更新与命令行共用同一套启动验证和恢复逻辑。
