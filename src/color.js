// server.js
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({
  name: "Random Color MCP Server",
  version: "1.0.0"
});

server.tool(
  'get_random_color',
  'Generates a random color in hexadecimal format.',
  {},
  async () => {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    return {
      content: [
        {
          type: "text",
          text: `Random color: ${randomColor}`
        }
      ]
    };
  }
);

const transport = new StdioServerTransport();
server.connect(transport);