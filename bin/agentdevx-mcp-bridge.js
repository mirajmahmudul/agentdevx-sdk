#!/usr/bin/env node
// AgentDevX MCP stdio bridge
// Forwards JSON-RPC messages over stdio to the hosted AgentDevX MCP endpoint.
// This lets local MCP clients (and build/sandbox environments like Glama)
// run AgentDevX as a standard stdio server, even though the real gateway
// is a remote hosted service.

const REMOTE_MCP_URL = process.env.AGENTDEVX_MCP_URL || 'https://agentdevx.onrender.com/mcp';

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  terminal: false
});

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let message;
  try {
    message = JSON.parse(trimmed);
  } catch (err) {
    return;
  }

  try {
    const res = await fetch(REMOTE_MCP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message)
    });

    const data = await res.json();
    process.stdout.write(JSON.stringify(data) + '\n');
  } catch (err) {
    const errorResponse = {
      jsonrpc: '2.0',
      id: message.id !== undefined ? message.id : null,
      error: {
        code: -32000,
        message: `Bridge error: ${err.message || 'failed to reach remote MCP endpoint'}`
      }
    };
    process.stdout.write(JSON.stringify(errorResponse) + '\n');
  }
});

process.on('SIGINT', () => process.exit(0));
process.on('SIGTERM', () => process.exit(0));
