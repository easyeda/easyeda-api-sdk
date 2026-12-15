[简体中文](./README.md) | [English](./README.en.md) | [繁體中文](#) | [日本語](./README.ja.md) | [Русский](./README.ru.md)

# easyeda-api-sdk

嘉立創EDA & EasyEDA 專業版擴展 API 開發工具

> [!NOTE]
>
> 有關 嘉立創EDA專業版 擴展程式開發的更多資訊，請訪問：[https://prodocs.easyeda.com/cn/api/guide/](https://prodocs.easyeda.com/cn/api/guide/)

## 進入開發

本開發工具組包含了用於開發 [嘉立創EDA專業版](https://pro.easyeda.com/) 擴展程式的所有環境和工具，並內置了 ESLint 的推薦規則。

### 方式一：從倉庫複製

1. 複製 [easyeda-api-sdk](https://github.com/easyeda/easyeda-api-sdk) 項目倉庫到本地

    ```shell
    git clone --depth=1 https://github.com/easyeda/easyeda-api-sdk.git
    ```

2. 初始化開發環境（安裝依賴）

    ```shell
    npm install
    ```

3. 進行些許變更 ...

    - 將資料夾名稱修改為你的擴展程式名稱
    - 參考 [開發指南](https://prodocs.lceda.cn/en/api/guide/how-to-start.html#ii-extension-configuration) 修改 `extension.json` 中的 `name`、`displayName`、`description`、`publisher` 欄位
    - 結合 [擴展 API 參考文件](https://prodocs.lceda.cn/en/api/reference/pro-api.html) 撰寫你的程式碼

> [!NOTE]
>
> 推薦使用 AI 編程工具，結合官方 SKILL 加快開發速度：[easyeda-api-skill](https://github.com/easyeda/easyeda-api-skill)

4. 編譯擴展程式

    ```shell
    npm run build
    ```

5. 在 嘉立創EDA專業版 中安裝生成在 `./build/dist/` 下的擴展程式

### 方式二：使用 npx 初始化

```shell
npx github:easyeda/easyeda-api-sdk my-extension
cd my-extension
npm install
npm run build
```

### 常用指令

| 指令 | 說明 |
| --- | --- |
| `npm run build` | 依 `extension.json` 的正式版本編譯並打包到 `build/dist/` |
| `npm run build:dev` | 產生臨時版本 `<正式版本>-<MMDDHHmm>`（北京時間）的 dev 包到 `build/dist/`，不修改本地版本檔案 |
| `BUILD_VERSION=<版本> npm run build:dev` | 固定 `build:dev` 的臨時版本號 |
| `npm run debug` | 啟動本地 WebSocket 聯調服務（連接埠 59394），變更後自動重新打包並推送 |
| `npm run lint` / `npm run fix` | ESLint 檢查 / 自動修正 |
| `npm run update:check` / `npm run update` | 檢查 / 更新 SDK 框架檔案 |
| `npm run manifest:bump` | 遞增 SDK 版本並重新產生 `.sdk-manifest.json` |

> [!NOTE]
>
> `build:dev` 的臨時版本只寫入 `tmp/build-version.txt` 和建置產物，建置前後 `extension.json`、`package.json`、`package-lock.json` 均保持不變；`tmp/` 已被 Git 與擴展打包忽略。
>
> `build/`、`config/` 下的框架檔案由 `npm run update` 維護，請勿直接修改。

## 開源許可

本開發工具組使用 [Apache License 2.0](https://choosealicense.com/licenses/apache-2.0/) 開源許可協定，你僅可以將 **嘉立创EDA**、**嘉立創EDA**、**EasyEDA** 商標資訊用於依託於本工具組開發的擴展程式的 **功能描述部分** 和 **開源發佈的標題部分**。
