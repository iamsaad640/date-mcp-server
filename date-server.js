const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");

// Initialize the MCP server
const server = new McpServer({
  name: "date-server",
  version: "1.0.0",
});

// Tool to get today's date
server.registerTool("get_today_date",
  {
    title: "Get Today's Date",
    description: "Get today's date in a readable format",
    inputSchema: {}
  },
  async () => {
    const today = new Date();
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    const formattedDate = today.toLocaleDateString('en-US', options);
    
    return {
      content: [
        {
          type: "text",
          text: `Today's date is: ${formattedDate}`
        }
      ]
    };
  }
);

// Tool to get current date and time
server.registerTool("get_current_datetime",
  {
    title: "Get Current Date and Time",
    description: "Get the current date and time in a readable format",
    inputSchema: {}
  },
  async () => {
    const now = new Date();
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZoneName: 'short'
    };
    const formattedDateTime = now.toLocaleDateString('en-US', options);
    
    return {
      content: [
        {
          type: "text",
          text: `Current date and time: ${formattedDateTime}`
        }
      ]
    };
  }
);

// Initialize the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Date MCP server started");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
