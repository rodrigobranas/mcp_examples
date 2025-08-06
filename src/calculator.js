// server.js
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({
  name: "Calculator MCP Server",
  version: "1.0.0"
});

server.tool(
  'add',
  'Adds two numbers together.',
  {
    a: z.number().describe('First number'),
    b: z.number().describe('Second number')
  },
  async ({ a, b }) => {
    const result = a + b;
    return {
      content: [
        {
          type: "text",
          text: `${a} + ${b} = ${result}`
        }
      ]
    };
  }
);

server.tool(
  'subtract',
  'Subtracts second number from first number.',
  {
    a: z.number().describe('First number'),
    b: z.number().describe('Second number')
  },
  async ({ a, b }) => {
    const result = a - b;
    return {
      content: [
        {
          type: "text",
          text: `${a} - ${b} = ${result}`
        }
      ]
    };
  }
);

server.tool(
  'multiply',
  'Multiplies two numbers together.',
  {
    a: z.number().describe('First number'),
    b: z.number().describe('Second number')
  },
  async ({ a, b }) => {
    const result = a * b;
    return {
      content: [
        {
          type: "text",
          text: `${a} × ${b} = ${result}`
        }
      ]
    };
  }
);

server.tool(
  'divide',
  'Divides first number by second number.',
  {
    a: z.number().describe('First number'),
    b: z.number().describe('Second number (cannot be zero)')
  },
  async ({ a, b }) => {
    if (b === 0) {
      return {
        content: [
          {
            type: "text",
            text: "Error: Division by zero is not allowed"
          }
        ]
      };
    }
    const result = a / b;
    return {
      content: [
        {
          type: "text",
          text: `${a} ÷ ${b} = ${result}`
        }
      ]
    };
  }
);

const transport = new StdioServerTransport();
server.connect(transport);