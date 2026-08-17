FROM node:20-alpine

WORKDIR /app

COPY package.json ./
COPY bin ./bin

RUN chmod +x bin/agentdevx-mcp-bridge.js

ENTRYPOINT ["node", "bin/agentdevx-mcp-bridge.js"]
