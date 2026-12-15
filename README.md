[简体中文](#) | [English](./README.en.md) | [繁體中文](./README.zh-Hant.md) | [日本語](./README.ja.md) | [Русский](./README.ru.md)

# easyeda-api-sdk

嘉立创EDA & EasyEDA 专业版扩展 API 开发工具

> [!NOTE]
>
> 详细开发文档请访问：[https://prodocs.lceda.cn/cn/api/guide/](https://prodocs.lceda.cn/cn/api/guide/)

## 进入开发

本开发工具组包含了用于开发 [嘉立创EDA专业版](https://pro.lceda.cn/) 扩展包的所有环境和工具，并内置了 ESLint 的推荐规则。

### 方式一：从仓库克隆

1. 克隆 [easyeda-api-sdk](https://github.com/easyeda/easyeda-api-sdk) 项目仓库到本地

    Gitee:

    ```shell
    git clone --depth=1 https://gitee.com/jlceda/easyeda-api-sdk.git
    ```

    GitHub:

    ```shell
    git clone --depth=1 https://github.com/easyeda/easyeda-api-sdk.git
    ```

2. 初始化开发环境（安装依赖）

    ```shell
    npm install
    ```

3. 进行些许变更 ...

    - 修改文件夹名称为你的项目名称
    - 参考 [开发指南](https://prodocs.lceda.cn/cn/api/guide/how-to-start.html#ii-%E6%89%A9%E5%B1%95%E9%85%8D%E7%BD%AE%E6%96%87%E4%BB%B6) 修改 `extension.json` 中的 `name`、`displayName`、`description`、`publisher` 字段
    - 结合 [扩展 API 参考文档](https://prodocs.lceda.cn/cn/api/reference/pro-api.html) 编写你的代码

> [!NOTE]
>
> 推荐使用 AI 编程工具，结合官方 SKILL 加快开发进度。详情请查阅：[easyeda-api-skill](https://github.com/easyeda/easyeda-api-skill)

4. 编译扩展包

    ```shell
    npm run build
    ```

5. 在 嘉立创EDA专业版 中安装生成在 `./build/dist/` 下的扩展包

### 方式二：使用 npx 初始化

```shell
npx github:easyeda/easyeda-api-sdk my-extension
cd my-extension
npm install
npm run build
```

### 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run build` | 按 `extension.json` 的正式版本编译并打包到 `build/dist/` |
| `npm run build:dev` | 生成临时版本 `<正式版本>-<MMDDHHmm>`（北京时间）的 dev 包到 `build/dist/`，不修改本地版本文件 |
| `BUILD_VERSION=<版本> npm run build:dev` | 固定 `build:dev` 的临时版本号 |
| `npm run debug` | 启动本地 WebSocket 联调服务（端口 59394），改动后自动重新打包并推送 |
| `npm run lint` / `npm run fix` | ESLint 检查 / 自动修复 |
| `npm run update:check` / `npm run update` | 检查 / 更新 SDK 框架文件 |
| `npm run manifest:bump` | 递增 SDK 版本并重新生成 `.sdk-manifest.json` |

> [!NOTE]
>
> `build:dev` 的临时版本只写入 `tmp/build-version.txt` 和构建产物，构建前后 `extension.json`、`package.json`、`package-lock.json` 均保持不变；`tmp/` 已被 Git 与扩展打包忽略。
>
> `build/`、`config/` 下的框架文件由 `npm run update` 维护，请勿直接修改。

## 开源许可

本开发工具组使用 [Apache License 2.0](https://choosealicense.com/licenses/apache-2.0/) 开源许可协议，你仅可以将 **嘉立创EDA**、**EasyEDA** 商标信息用于依托于本工具组开发的扩展包的 **功能描述部分** 和 **开源发布的标题部分**。
