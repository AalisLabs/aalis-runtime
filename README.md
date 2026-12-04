# @aalis/runtime

本仓库是 [Aalis 主仓](https://github.com/AalisLabs/Aalis) 中宿主包 `@aalis/runtime` 的按版本导出，每个版本对应一个提交和一个 `v<版本号>` 标签。内容由脚本从主仓的对应提交生成，不在本仓库直接修改；开发、议题与合并请求都在主仓进行。

`@aalis/runtime` 依赖的仓内包一并带上，与主仓同一布局，组成一个 pnpm workspace。内核 `@aalis/core` 另有单独的导出仓库，`packages/core` 的版本号与那里的标签对应。

| 目录 | 带上的原因 |
| --- | --- |
| `packages/api-contributions` | api-i18n 的依赖 |
| `packages/api-doctor` | runtime 的依赖 |
| `packages/api-events` | api-doctor、api-host-config、runtime 的依赖 |
| `packages/api-host-config` | runtime 的依赖 |
| `packages/api-host-logs` | runtime 的依赖 |
| `packages/api-host-paths` | runtime 的依赖 |
| `packages/api-host-restart` | runtime 的依赖 |
| `packages/api-host-shutdown` | runtime 的依赖 |
| `packages/api-i18n` | runtime 的依赖 |
| `packages/api-plugin-source` | runtime 的依赖 |
| `packages/core` | api-contributions、api-doctor、api-events、api-host-config、api-host-logs、api-host-paths、api-host-restart、api-host-shutdown、api-i18n、api-plugin-source、runtime、schema-config、schema-log 的 peer 依赖 |
| `packages/runtime` | 本仓库导出的包 |
| `packages/schema-config` | runtime 的依赖 |
| `packages/schema-i18n` | api-doctor、api-host-config、api-i18n、runtime、schema-config 的依赖 |
| `packages/schema-log` | runtime 的依赖 |

在本仓库安装依赖、构建并运行用例（部分用例在子进程里加载构建产物，先构建再运行）：

```bash
pnpm install
pnpm build
pnpm test
```

Aalis 独立部署运行时：node_modules 插件加载 + YAML 配置与密钥文件 + 一行启动 startAalis

## 安装

```bash
pnpm add @aalis/runtime
```

## 提供 / 依赖

宿主组装件，不是插件；`startAalis` 在根上独占登记 `host-paths`（`@aalis/api-host-paths`）、`host-logs`（`@aalis/api-host-logs`）、`host-config`（`@aalis/api-host-config`）、`plugin-source`（`@aalis/api-plugin-source`）、`host-restart`（`@aalis/api-host-restart`）与 `host-shutdown`（`@aalis/api-host-shutdown`）六个服务。主要导出：`startAalis`、数据目录的 `parseHostArgs` / `resolveDataDir` / `derivePaths` / `isDataDirInitialized` / `initDataDir`、`createNodeModulesPluginLoader`、`createFsPluginLoader`、`createPluginDiscovery`、`createConfigStore`、`installHostConfig`、`createHostLogs`、`withPluginConfigSync`、`createFsYamlConfigProvider`、`createFsSecretsProvider`、`createHostRestart`、`createProcessRespawnStrategy`。peer：`@aalis/core`（`>=0.22.0 <1.0.0`）。

```ts
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startAalis } from '@aalis/runtime';

// 安装集是入口文件所在目录；数据目录按 --data、AALIS_DATA 的顺序取，缺省是这个目录下的 data/（--profile <名> 时是 data-<名>/）
startAalis({ appDir: dirname(fileURLToPath(import.meta.url)) });
```

第一次运行前在启动命令里加上 `--init` 初始化数据目录。

以本包为底座的另一个应用给 `startAalis` 传 `name`：自己的名字，照给人看的样子写（如 `MyApp`；只许字母与数字，缺省 `Aalis`）。它原样是显示名，它的小写是应用名：主配置文件名（`<应用名>.config.yaml`）、环境变量名的前缀（`<应用名的大写>_`）、日志的根 scope 与终端提示的前缀都跟着应用名走。下文以缺省的名字为例。

配置里标了 `secret: true` 的字段，值存在数据目录的 `secrets.yaml`（0600），`aalis.config.yaml` 只放引用 `{ $secret: '<键>' }`；写进主配置的明文在启动或热重载时自动移过去。备份数据目录时连同 `secrets.yaml` 一起备份。

## 文档

详见 [docs/architecture/runtime.md](docs/architecture/runtime.md)。

## 许可

见仓库根目录 LICENSE。
