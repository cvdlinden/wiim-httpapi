# WiiM HTTP API Docs

<!-- Badges -->
[![Documentation](https://img.shields.io/badge/github_pages-Documentation-blue?logo=github)](https://cvdlinden.github.io/wiim-httpapi/)
![Version](https://img.shields.io/github/package-json/v/cvdlinden/wiim-httpapi)
![License](https://img.shields.io/github/license/cvdlinden/wiim-httpapi)

> **Status:** Work in progress - a community-maintained documentation for the local HTTP API on Linkplay/WiiM devices.

This project documents known and community-discovered endpoints for the local HTTP API (`https://{ip-address}/httpapi.asp?command={command}`).

> **Disclaimer:** This is an **unofficial** project and is not affiliated with or endorsed by WiiM (Linkplay Technology Inc.) or any other manufacturer. Many commands are undocumented or reverse-engineered—**use them at your own risk**, as certain calls (such as resets, updates, or network changes) may cause unintended or irreversible changes.

## Quick Start (Online & Offline PDF)

Don't want to install anything?

Browse the [WiiM API Docs](https://cvdlinden.github.io/wiim-httpapi/) online, which also includes a downloadable **all-in-one offline PDF** reference.

## Interactive Testing (Local Swagger UI + Proxy)

WiiM devices use a self-signed HTTPS certificate that modern browsers block by default. This repository includes a local Swagger UI paired with a Node.js reverse proxy (`http://localhost:3000/proxy/{command}`) that bypasses certificate warnings so you can test endpoints live.

![Swagger UI](./assets/Screenshot%202025-02-16%20022820.png)
![getStatusEx example](./assets/Screenshot%202025-02-16%20023118.png)

### Prerequisites

- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org)

### How to use

1. Clone this repo:

   ```shell
   git clone https://github.com/cvdlinden/wiim-httpapi.git
   ```

   (or just download the ZIP file and unpack to a folder)
2. Install dependencies

   ```shell
   npm install
   ```

3. Copy `config-sample.yaml` to `config.yaml` and replace the placeholder IP(s) with your WiiM device IP address (found in the WiiM Home app under Devices > Settings > Network Status).
4. Start the server:

   ```shell
   node index.js
   ```

5. Open <http://localhost:3000/> in your browser.

## Contributing New Commands

Yes, please!

Linkplay and WiiM frequently introduce new or undocumented endpoints across firmware updates. If you discover a missing command:

1. Test it locally by adding the endpoint definition to the matching tag file in `spec/` (e.g., `spec/paths-network.yaml`) and adding its `$ref` entry to `openapi.yaml` (see the OpenAPI Specification).
2. Submit a [Pull request](https://github.com/cvdlinden/wiim-httpapi/pulls) — fork the repo, commit your changes in `spec/` and `openapi.yaml`, and describe what the command does and where you found it.
3. Or open an [Issue](https://github.com/cvdlinden/wiim-httpapi/issues) — share the command name, expected parameters/output, and source in a new GitHub Issue.

## Development & Build Workflow

- Live YAML editing: Run `nodemon` while editing `openapi.yaml` or files in `spec/` so you only need to refresh your browser instead of restarting Node manually.
- Generate JSON & PDF: Run `npm run generate` to bundle `openapi.yaml` (including `spec/`) into `openapi.json` and rebuild the offline PDF (this also runs automatically during `npm run docs:dev` and `npm run docs:build`).

### OpenAPI/Swagger sources

- [What Is OpenAPI? (Swagger.io)](https://swagger.io/docs/specification/v3_0/about/)
- [What is OpenAPI? (The Linux Foundation)](https://openapis.org/)

> **Note for online editors:** Because `openapi.yaml` splits path definitions across multiple files in `spec/` using relative `$ref`s, online browser editors cannot load `openapi.yaml` directly. Import the bundled `openapi.json` file instead when using these tools.

Swagger Editor, an online editor for OpenAPI:

- <https://editor-next.swagger.io/>

File > Import File (`openapi.json`) > edit to your liking  
Then Save as YAML and JSON  
Or Generate Server/Client (if you want to use the API in your own project)

OpenAPI GUI, an online editor for OpenAPI:

- <https://github.com/Mermade/openapi-gui>
- <https://mermade.github.io/openapi-gui/>

### Reviewing changes to the YAML doc

If you're actively changing `openapi.yaml` or any of the files in `spec/` locally, it is best to use `nodemon`. Whenever you save a change, `nodemon` automatically restarts the server and re-bundles the spec so you only need to refresh your browser. Run:

```shell
nodemon
```

Note: You'll find an `openapi.json` file as well in this source. This is derived from the `openapi.yaml` and `spec/` via Redocly CLI. As a single self-contained file, it can be used directly in your own projects and is used to generate the VitePress documentation.

### Generate OpenAPI JSON and PDF

Run the following command to generate the JSON and PDF file in one go from the `openapi.yaml` and `spec/` files:

```shell
npm run generate
```

Note: The `openapi.json` and accompanying PDF will also be auto-created through `npm run docs:dev` and `npm run docs:build`.

### Reverse proxy

This solution contains a reverse proxy in order to circumvent the self-signed certificate the WiiM device uses.  
The proxy can be found at <http://localhost:3000/proxy/{command}>.  
For the internals, see the `index.js` file.  
The reverse proxy will translate the command requested to the proper url that the WiiM device understands and return any output it receives.

## Reference Sources

Community repositories and official documentation consulted for this project:

- [x] <https://www.wiimhome.com/pdf/HTTP%20API%20for%20WiiM%20Products.pdf>
- [x] <https://github.com/DanBrezeanu/wiim-extended-http-api>
- [ ] <https://github.com/n4archive/LinkPlayAPI/blob/master/api.md>
- [ ] <https://developer.arylic.com/httpapi/#http-api>
- [ ] <https://forum.arylic.com/t/api-files-for-developers/1379>
- [ ] <https://github.com/shumatech/wiimplay/blob/main/wiimdev/wiim.go>
- [ ] <https://github.com/AndersFluur/LinkPlayApi/blob/master/api.md>
- [ ] <https://github.com/Velleman/python-linkplay>
- [ ] <https://github.com/mjcumming/pywiim>
- [ ] <https://forum.wiimhome.com/threads/api-for-wiim-amp.3306/>
