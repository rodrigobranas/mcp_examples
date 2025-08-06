// weather.js
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({
  name: "Weather MCP Server",
  version: "1.0.0"
});

// Mock weather data - in production, this would call a real weather API
const getWeatherData = (location) => {
  // Simulated weather data for different locations
  const weatherData = {
    'new york': { temp: 72, condition: 'partly cloudy', humidity: 65 },
    'london': { temp: 59, condition: 'rainy', humidity: 80 },
    'tokyo': { temp: 68, condition: 'sunny', humidity: 55 },
    'paris': { temp: 64, condition: 'cloudy', humidity: 70 },
    'sydney': { temp: 77, condition: 'sunny', humidity: 60 },
    'default': { temp: 70, condition: 'clear', humidity: 50 }
  };
  
  const normalizedLocation = location.toLowerCase();
  return weatherData[normalizedLocation] || weatherData['default'];
};

server.tool(
  'get_weather',
  'Gets the current weather for a specified location.',
  {
    location: z.string().describe('City name to get weather for')
  },
  async ({ location }) => {
    const weather = getWeatherData(location);
    return {
      content: [
        {
          type: "text",
          text: `Weather in ${location}:\nTemperature: ${weather.temp}°F\nCondition: ${weather.condition}\nHumidity: ${weather.humidity}%`
        }
      ]
    };
  }
);

server.tool(
  'get_temperature',
  'Gets just the temperature for a specified location.',
  {
    location: z.string().describe('City name to get temperature for'),
    unit: z.enum(['fahrenheit', 'celsius']).optional().default('fahrenheit').describe('Temperature unit')
  },
  async ({ location, unit }) => {
    const weather = getWeatherData(location);
    let temp = weather.temp;
    let unitSymbol = '°F';
    
    if (unit === 'celsius') {
      temp = Math.round((temp - 32) * 5/9);
      unitSymbol = '°C';
    }
    
    return {
      content: [
        {
          type: "text",
          text: `Temperature in ${location}: ${temp}${unitSymbol}`
        }
      ]
    };
  }
);

const transport = new StdioServerTransport();
server.connect(transport);