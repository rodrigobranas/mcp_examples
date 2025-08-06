// server.js
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({
  name: "USD to BRL MCP Server",
  version: "1.0.0"
});

server.tool(
  'usd_to_brl',
  'Converts US dollars to Brazilian reais (BRL) at a 1:5 rate.',
  {
    amount: z.number().describe('Amount in US dollars')
  },
  async ({ amount }) => {
    const rate = 5;
    const result = amount * rate;
    return {
      content: [
        {
          type: "text",
          text: `${amount} US dollar${amount !== 1 ? 's' : ''} = ${result} BRL (at 1 USD = 5 BRL)`
        }
      ]
    };
  }
);

const transport = new StdioServerTransport();
server.connect(transport);