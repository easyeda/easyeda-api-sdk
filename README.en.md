[简体中文](./README.md) | [English](#) | [繁體中文](./README.zh-Hant.md) | [日本語](./README.ja.md) | [Русский](./README.ru.md)

# easyeda-api-sdk

JLCEDA & EasyEDA Pro Extension API Development Kit

> [!NOTE]
>
> For more information on the development of EasyEDA Pro Extension, please visit: [https://prodocs.easyeda.com/en/api/guide/](https://prodocs.easyeda.com/en/api/guide/)

## Enter Development

This development tool set contains all the environments and tools for developing the [EasyEDA Pro Edition](https://pro.easyeda.com/) extension package, and has built-in recommended rules for ESLint.

### Option 1: Clone the repository

1. Clone the [easyeda-api-sdk](https://github.com/easyeda/easyeda-api-sdk) project repository to your local computer

    ```shell
    git clone --depth=1 https://github.com/easyeda/easyeda-api-sdk.git
    ```

2. Initializing the development environment (installing dependencies)

    ```shell
    npm install
    ```

3. Make your changes ...

    - Rename the folder to your project name
    - Refer to the [Development Guide](https://prodocs.lceda.cn/en/api/guide/how-to-start.html#ii-extension-configuration) to modify the `name`, `displayName`, `description`, and `publisher` fields in `extension.json`
    - Write your code using the [Extension API Reference](https://prodocs.lceda.cn/en/api/reference/pro-api.html)

> [!NOTE]
>
> It is recommended to use AI programming tools in conjunction with the official SKILL to accelerate development speed. For more information: [easyeda-api-skill](https://github.com/easyeda/easyeda-api-skill)

4. Compile the extension package

    ```shell
    npm run build
    ```

5. Install the extension package generated under `./build/dist/` in EasyEDA Pro Edition

### Option 2: Initialize with npx

```shell
npx github:easyeda/easyeda-api-sdk my-extension
cd my-extension
npm install
npm run build
```

### Common Commands

| Command | Description |
| --- | --- |
| `npm run build` | Compile and package to `build/dist/` using the formal version in `extension.json` |
| `npm run build:dev` | Build a dev package with temporary version `<formal version>-<MMDDHHmm>` (Beijing time) into `build/dist/` without modifying local version files |
| `BUILD_VERSION=<version> npm run build:dev` | Fix the temporary version for `build:dev` |
| `npm run debug` | Start the local WebSocket debugging server (port 59394); rebuild and push automatically on changes |
| `npm run lint` / `npm run fix` | ESLint check / auto-fix |
| `npm run update:check` / `npm run update` | Check / update SDK framework files |
| `npm run manifest:bump` | Bump the SDK version and regenerate `.sdk-manifest.json` |

> [!NOTE]
>
> The `build:dev` temporary version is only written to `tmp/build-version.txt` and the build artifacts; `extension.json`, `package.json`, and `package-lock.json` remain unchanged before and after the build. `tmp/` is ignored by Git and by extension packaging.
>
> Framework files under `build/` and `config/` are maintained by `npm run update`; do not edit them directly.

## Open-source License

This development tool uses the [Apache License 2.0](https://choosealicense.com/licenses/apache-2.0/) open source license agreement. You can only use the **嘉立创EDA** and **EasyEDA** trademark information for the **function description part** and **open source release title part** of the extension package developed based on this tool.
