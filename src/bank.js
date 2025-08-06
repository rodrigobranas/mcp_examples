// server.js
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({
  name: "Bank Account Balance MCP Server",
  version: "1.0.0"
});

// Mock database of account balances
const accountBalances = {
  '001234': 5000.00,
  '002345': 12500.50,
  '003456': 750.25,
  '004567': 30000.00,
  '005678': 1250.75
};

server.tool(
  'check_balance',
  'Checks the balance of a bank account by account code.',
  {
    accountCode: z.string().describe('Bank account code')
  },
  async ({ accountCode }) => {
    const balance = accountBalances[accountCode];
    
    if (balance === undefined) {
      return {
        content: [
          {
            type: "text",
            text: `Account ${accountCode} not found`
          }
        ]
      };
    }
    
    return {
      content: [
        {
          type: "text",
          text: `Account ${accountCode} balance: $${balance.toFixed(2)}`
        }
      ]
    };
  }
);

const transport = new StdioServerTransport();
server.connect(transport);