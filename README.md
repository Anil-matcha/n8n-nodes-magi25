# n8n-nodes-magi25 — Magi 2.5 API Node for n8n

[![Powered by MuAPI](https://img.shields.io/badge/Powered%20by-MuAPI-6366f1?style=flat-square)](https://muapi.ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> **Status:** Magi 2.5 is available on [MuAPI](https://muapi.ai/magi-2.5). Join the waitlist on that page to get access and we will email your access details. The default endpoint IDs below are the live Magi 2 routes (1080p video with generated audio, 4–30 s clips); the endpoint list, fields and pricing for Magi 2.5 are sent with your access details.

n8n community node for the **Magi 2.5 API** via [MuAPI](https://muapi.ai/magi-2.5). Create a key at [muapi.ai/access-keys](https://muapi.ai/access-keys).

## Operations

| Category | Endpoint | Inputs |
| --- | --- | --- |
| Text to Video | `magi-2-text-to-video` | prompt |
| Image to Video | `magi-2-image-to-video` | prompt, image URL |
| Reference to Video | `magi-2-reference-to-video` | prompt, reference URLs |

Request Magi 2.5 access via the waitlist at [muapi.ai/magi-2.5](https://muapi.ai/magi-2.5). The node calls the live Magi 2 routes by default; edit the endpoints in `utils/MuapiClient.ts` to switch to the Magi 2.5 IDs from your access email. For 60+ other MuAPI models use [n8n-nodes-muapi](https://github.com/SamurAIGPT/n8n-nodes-muapi).

## Installation

Build from source (not yet published to npm):

```bash
git clone https://github.com/Anil-matcha/n8n-nodes-magi25.git
cd n8n-nodes-magi25
npm install && npm run build
```

Add a **Magi 2.5 API** credential with your MuAPI key (sent as `x-api-key`).

## Related projects

- [Magi 2.5 on MuAPI](https://muapi.ai/magi-2.5) — landing page and waitlist
- [MuAPI video generation guide](https://muapi.ai/docs/video-generation) — shared async workflow
- [MuAPI API keys](https://muapi.ai/access-keys) — create a key
- [Magi-2.5-API](https://github.com/Anil-matcha/Magi-2.5-API) — Python guide
- [magi-2.5-mcp](https://github.com/Anil-matcha/magi-2.5-mcp) — MCP server
- [magi-2.5-comfyui](https://github.com/Anil-matcha/magi-2.5-comfyui) — ComfyUI nodes
- [n8n-nodes-magi25](https://github.com/Anil-matcha/n8n-nodes-magi25) — n8n node
- [Magi 2 on MuAPI](https://muapi.ai/magi-2) — live Magi 2 API page
- [awesome-ai-video-models](https://github.com/Anil-matcha/awesome-ai-video-models) — video model hub
- [n8n-nodes-muapi](https://github.com/SamurAIGPT/n8n-nodes-muapi) — 60+ MuAPI models in n8n

<sub>Keywords: Magi 2.5 n8n, Magi 2.5 API, Magi 2.5 automation, n8n AI video.</sub>

> ⚠️ Output must comply with MuAPI's and the underlying provider's terms and applicable law.

## License

MIT. See [LICENSE](LICENSE).
