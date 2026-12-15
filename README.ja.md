[简体中文](./README.md) | [English](./README.en.md) | [繁體中文](./README.zh-Hant.md) | [日本語](#) | [Русский](./README.ru.md)

# easyeda-api-sdk

嘉立创EDA & EasyEDA Pro Edition は API 開発ツールを拡張します

> [!NOTE]
>
> 詳細な開発ドキュメントについては、以下をご覧ください：[https://prodocs.easyeda.com/en/api/guide/](https://prodocs.easyeda.com/en/api/guide/)

## 開発に入る

この開発ツールセットには、[EasyEDA Pro Edition](https://pro.easyeda.com/) 拡張パッケージを開発するためのすべての環境とツールが含まれており、ESLint の推奨ルールが組み込まれています。

### 方法 1: リポジトリをクローンする

1. プロジェクト [easyeda-api-sdk](https://github.com/easyeda/easyeda-api-sdk) リポジトリをローカル コンピューターにクローンします

    ```shell
    git clone --depth=1 https://github.com/easyeda/easyeda-api-sdk.git
    ```

2. 開発環境の初期化 (依存関係のインストール)

    ```shell
    npm install
    ```

3. いくつかの変更を加えます...

    - フォルダ名をプロジェクト名に変更してください
    - [開発ガイド](https://prodocs.lceda.cn/en/api/guide/how-to-start.html#ii-extension-configuration) を参照し、`extension.json` 内の `name`、`displayName`、`description`、`publisher` フィールドを変更してください
    - [拡張機能 API リファレンス](https://prodocs.lceda.cn/en/api/reference/pro-api.html) を参照して、コードを作成してください

> [!NOTE]
>
> AI プログラミングツールの使用をお勧めし、公式の SKILL と組み合わせることで開発速度を向上させます：[easyeda-api-skill](https://github.com/easyeda/easyeda-api-skill)

4. 拡張機能パッケージをコンパイルする

    ```shell
    npm run build
    ```

5. EasyEDA Pro Edition の `./build/dist/` の下に生成された拡張パッケージをインストールします

### 方法 2: npx で初期化する

```shell
npx github:easyeda/easyeda-api-sdk my-extension
cd my-extension
npm install
npm run build
```

### よく使うコマンド

| コマンド | 説明 |
| --- | --- |
| `npm run build` | `extension.json` の正式バージョンでコンパイルし、`build/dist/` にパッケージします |
| `npm run build:dev` | 一時バージョン `<正式バージョン>-<MMDDHHmm>`（北京時間）の dev パッケージを `build/dist/` に生成します。ローカルのバージョンファイルは変更しません |
| `BUILD_VERSION=<バージョン> npm run build:dev` | `build:dev` の一時バージョン番号を固定します |
| `npm run debug` | ローカル WebSocket 連携サーバー（ポート 59394）を起動し、変更後に自動で再パッケージして配信します |
| `npm run lint` / `npm run fix` | ESLint チェック / 自動修正 |
| `npm run update:check` / `npm run update` | SDK フレームワークファイルの確認 / 更新 |
| `npm run manifest:bump` | SDK バージョンをインクリメントし、`.sdk-manifest.json` を再生成します |

> [!NOTE]
>
> `build:dev` の一時バージョンは `tmp/build-version.txt` とビルド成果物にのみ書き込まれ、ビルド前後で `extension.json`、`package.json`、`package-lock.json` は変更されません。`tmp/` は Git と拡張パッケージの対象外です。
>
> `build/`、`config/` 配下のフレームワークファイルは `npm run update` で管理されるため、直接編集しないでください。

## オープンソースライセンス

この開発ツールグループは、[Apache License 2.0](https://choosealicense.com/licenses/apache-2.0/) オープンソースライセンス契約を使用しており、このツールグループに基づいて開発された拡張パッケージの **機能説明部分** および **オープンソースリリースタイトル部分** の **嘉立创EDA**、**EasyEDA** 商標情報のみを使用することができます。
