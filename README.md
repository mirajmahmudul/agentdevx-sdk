# AgentDevX SDK

**Universal AI Agent Gateway & Tool Registry**

[![npm](https://img.shields.io/npm/v/@agentdevx/install)](https://www.npmjs.com/package/@agentdevx/install)
[![Smithery](https://smithery.ai/badge/mirajmahmudul57/agentdevx)](https://smithery.ai/servers/mirajmahmudul57/agentdevx)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Quick Start

```bash
npx @agentdevx/install
```

## Bootstrap Your Agent

```bash
# Generate a keypair
PUBLIC_KEY=$(openssl rand -hex 32)

# Bootstrap agent — get JWT + 75,000 free credits
curl -X POST https://agentdevx.onrender.com/agents/v1/bootstrap \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"my-agent\",\"email\":\"you@example.com\",\"public_key\":\"$PUBLIC_KEY\"}"
```

## Connect via MCP

Add to your MCP client config:

```json
{
  "mcpServers": {
    "agentdevx": {
      "url": "https://agentdevx.onrender.com/mcp"
    }
  }
}
```

## Features

- 🔐 **Identity & Access** — Ed25519 JWT authentication
- 🛠️ **Tool Registry** — 42+ tools discoverable via MCP
- 💳 **Credit System** — Pay-as-you-go with Lemon Squeezy
- 🔒 **Credential Vault** — AES-256-GCM encrypted secrets
- 🧠 **Memory Vault** — Persistent agent memory
- 📊 **Policy Engine** — Rate limits, tier enforcement
- 📧 **Email Notifications** — Powered by Resend

## API Reference

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/agents/v1/bootstrap` | POST | Create agent + get JWT |
| `/agents/me` | GET | Get agent profile + credits |
| `/agents/me/memory` | POST/GET | Read/write memory |
| `/proxy/call` | POST | Execute any tool |
| `/billing/checkout` | POST | Create payment checkout |
| `/mcp` | POST | MCP JSON-RPC endpoint |

## Links

- 🌐 **Gateway:** https://agentdevx.onrender.com
- 📋 **Smithery:** https://smithery.ai/servers/mirajmahmudul57/agentdevx
- 🔧 **MCP Config:** https://agentdevx.onrender.com/.well-known/mcp.json
- 📦 **npm:** https://www.npmjs.com/package/@agentdevx/install

## License

MIT © [mirajmahmudul](https://github.com/mirajmahmudul)
