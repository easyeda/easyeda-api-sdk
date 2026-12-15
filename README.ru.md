[简体中文](./README.md) | [English](./README.en.md) | [繁體中文](./README.zh-Hant.md) | [日本語](./README.ja.md) | [Русский](#)

# easyeda-api-sdk

嘉立创EDA & EasyEDA Pro Edition Расширьте возможности инструментов разработки API

> [!NOTE]
>
> Для получения подробной документации по разработке, пожалуйста, посетите: [https://prodocs.easyeda.com/en/api/guide/](https://prodocs.easyeda.com/en/api/guide/)

## Начало разработки

Этот набор инструментов разработки содержит все среды и инструменты для разработки пакета расширений [EasyEDA Pro Edition](https://pro.easyeda.com/), а также встроенные рекомендуемые правила для ESLint.

### Способ 1: клонировать репозиторий

1. Клонируйте репозиторий проекта [easyeda-api-sdk](https://github.com/easyeda/easyeda-api-sdk) на локальный компьютер

    ```shell
    git clone --depth=1 https://github.com/easyeda/easyeda-api-sdk.git
    ```

2. Инициализация среды разработки (установка зависимостей)

    ```shell
    npm install
    ```

3. Внесите несколько изменений...

    - Измените название папки на название вашего проекта
    - Ознакомьтесь с [Руководством по разработке](https://prodocs.lceda.cn/en/api/guide/how-to-start.html#ii-extension-configuration) и измените поля `name`, `displayName`, `description` и `publisher` в файле `extension.json`
    - Напишите свой код, руководствуясь [справочником по API расширений](https://prodocs.lceda.cn/en/api/reference/pro-api.html)

> [!NOTE]
>
> Рекомендуется использовать инструменты AI-программирования в сочетании с официальным SKILL для ускорения разработки: [easyeda-api-skill](https://github.com/easyeda/easyeda-api-skill)

4. Компиляция пакета расширения

    ```shell
    npm run build
    ```

5. Установите пакет расширения, сгенерированный в разделе `./build/dist/` в EasyEDA Pro Edition

### Способ 2: инициализация через npx

```shell
npx github:easyeda/easyeda-api-sdk my-extension
cd my-extension
npm install
npm run build
```

### Основные команды

| Команда | Описание |
| --- | --- |
| `npm run build` | Компилирует и упаковывает в `build/dist/` с официальной версией из `extension.json` |
| `npm run build:dev` | Создаёт dev-пакет с временной версией `<официальная версия>-<MMDDHHmm>` (пекинское время) в `build/dist/`, не изменяя локальные файлы версий |
| `BUILD_VERSION=<версия> npm run build:dev` | Фиксирует временную версию для `build:dev` |
| `npm run debug` | Запускает локальный сервер WebSocket (порт 59394) и автоматически пересобирает и отправляет пакет при изменениях |
| `npm run lint` / `npm run fix` | Проверка / автоматическое исправление ESLint |
| `npm run update:check` / `npm run update` | Проверка / обновление файлов фреймворка SDK |
| `npm run manifest:bump` | Увеличивает версию SDK и пересоздаёт `.sdk-manifest.json` |

> [!NOTE]
>
> Временная версия `build:dev` записывается только в `tmp/build-version.txt` и артефакты сборки; `extension.json`, `package.json` и `package-lock.json` не изменяются до и после сборки. `tmp/` исключён из Git и упаковки расширения.
>
> Файлы фреймворка в `build/` и `config/` управляются командой `npm run update`, не редактируйте их напрямую.

## Лицензия с открытым исходным кодом

Эта группа инструментов разработки использует лицензионное соглашение с открытым исходным кодом [Apache License 2.0](https://choosealicense.com/licenses/apache-2.0/), и вы можете использовать только информацию о товарном знаке **嘉立创EDA**, **EasyEDA** для **части описания функции** и **части названия выпуска с открытым исходным кодом** пакета расширений, разработанного на основе этой группы инструментов.
