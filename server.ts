import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import * as z from "zod/v4";
import * as http from "http";
import dotenv from "dotenv";

dotenv.config();

type ToolInputField = {
  type: string;
  required: boolean;
  description: string;
};

type ToolRoute = {
  id: string;
  description: string;
  kind: "query" | "mutation" | "workflow_trigger";
  inputFields: Record<string, ToolInputField>;
  inputSchema: Record<string, unknown>;
  outputSchema: Record<string, unknown>;
  executable: boolean;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "ALL" | null;
  endpoint: string | null;
  requiresHumanConfirmation: boolean;
};

const TOOLS: ToolRoute[] = [
  {
    "id": "create_contact",
    "description": "Sends a customer contact message.",
    "kind": "mutation",
    "inputFields": {
      "email": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      },
      "name": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      },
      "subject": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      }
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "email": {
          "type": "string",
          "description": "Observed request body field"
        },
        "name": {
          "type": "string",
          "description": "Observed request body field"
        },
        "subject": {
          "type": "string",
          "description": "Observed request body field"
        }
      },
      "required": [],
      "additionalProperties": false
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "status": {
          "type": "string"
        }
      }
    },
    "executable": true,
    "method": "POST",
    "endpoint": "/api/contact",
    "requiresHumanConfirmation": true
  },
  {
    "id": "get_menu",
    "description": "Fetches the restaurant menu from the backend.",
    "kind": "query",
    "inputFields": {},
    "inputSchema": {
      "type": "object",
      "properties": {},
      "required": [],
      "additionalProperties": false
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "status": {
          "type": "string"
        }
      }
    },
    "executable": true,
    "method": "GET",
    "endpoint": "/api/getMenu",
    "requiresHumanConfirmation": false
  },
  {
    "id": "create_order",
    "description": "Creates a customer order.",
    "kind": "mutation",
    "inputFields": {
      "items": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      },
      "customerName": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      },
      "orderType": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      },
      "deliveryAddress": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      }
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "items": {
          "type": "string",
          "description": "Observed request body field"
        },
        "customerName": {
          "type": "string",
          "description": "Observed request body field"
        },
        "orderType": {
          "type": "string",
          "description": "Observed request body field"
        },
        "deliveryAddress": {
          "type": "string",
          "description": "Observed request body field"
        }
      },
      "required": [],
      "additionalProperties": false
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "status": {
          "type": "string"
        }
      }
    },
    "executable": true,
    "method": "POST",
    "endpoint": "/api/order",
    "requiresHumanConfirmation": true
  },
  {
    "id": "create_order_pizza",
    "description": "Creates a customer order.",
    "kind": "mutation",
    "inputFields": {
      "items": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      },
      "customerName": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      },
      "orderType": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      },
      "deliveryAddress": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      }
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "items": {
          "type": "string",
          "description": "Observed request body field"
        },
        "customerName": {
          "type": "string",
          "description": "Observed request body field"
        },
        "orderType": {
          "type": "string",
          "description": "Observed request body field"
        },
        "deliveryAddress": {
          "type": "string",
          "description": "Observed request body field"
        }
      },
      "required": [],
      "additionalProperties": false
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "status": {
          "type": "string"
        }
      }
    },
    "executable": true,
    "method": "POST",
    "endpoint": "/api/orderPizza",
    "requiresHumanConfirmation": true
  },
  {
    "id": "get_order_pizza",
    "description": "Fetches order records from the backend.",
    "kind": "query",
    "inputFields": {},
    "inputSchema": {
      "type": "object",
      "properties": {},
      "required": [],
      "additionalProperties": false
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "status": {
          "type": "string"
        }
      }
    },
    "executable": true,
    "method": "GET",
    "endpoint": "/api/orderPizza",
    "requiresHumanConfirmation": false
  },
  {
    "id": "create_reservations",
    "description": "Creates a customer reservation.",
    "kind": "mutation",
    "inputFields": {
      "guests": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      },
      "time": {
        "type": "ISO8601",
        "required": false,
        "description": "Observed request body field"
      },
      "date": {
        "type": "ISO8601",
        "required": false,
        "description": "Observed request body field"
      },
      "name": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      },
      "email": {
        "type": "string",
        "required": false,
        "description": "Observed request body field"
      }
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "guests": {
          "type": "string",
          "description": "Observed request body field"
        },
        "time": {
          "type": "string",
          "description": "Observed request body field"
        },
        "date": {
          "type": "string",
          "description": "Observed request body field"
        },
        "name": {
          "type": "string",
          "description": "Observed request body field"
        },
        "email": {
          "type": "string",
          "description": "Observed request body field"
        }
      },
      "required": [],
      "additionalProperties": false
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "status": {
          "type": "string"
        }
      }
    },
    "executable": true,
    "method": "POST",
    "endpoint": "/api/reservations",
    "requiresHumanConfirmation": true
  },
  {
    "id": "get_reservations",
    "description": "Fetches reservation records from the backend.",
    "kind": "query",
    "inputFields": {},
    "inputSchema": {
      "type": "object",
      "properties": {},
      "required": [],
      "additionalProperties": false
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "status": {
          "type": "string"
        }
      }
    },
    "executable": true,
    "method": "GET",
    "endpoint": "/api/reservations",
    "requiresHumanConfirmation": false
  }
];
const TOOL_BY_ID = new Map(TOOLS.map((tool) => [tool.id, tool]));
const DEFAULT_CUSTOMER_API_BASE_URL = "https://pizza-test-app-jade.vercel.app";
const PORT = Number(process.env.PORT ?? 3000);

function createMcpServer() {
  const server = new McpServer({
    name: "napoli-pizzeria-mcp",
    version: "0.1.0",
  });

  for (const tool of TOOLS) {
    server.registerTool(
      tool.id,
      {
        description: tool.description,
        inputSchema: zodSchemaFromFields(tool.inputFields),
      },
      async (args) => invokeTool(tool, args as Record<string, unknown>)
    );
  }

  return server;
}

function zodSchemaFromFields(fields: Record<string, ToolInputField>) {
  const shape: Record<string, any> = {};
  for (const [name, field] of Object.entries(fields)) {
    let schema: any = zodTypeFor(field.type);
    if (field.description) schema = schema.describe(field.description);
    if (!field.required) schema = schema.optional();
    shape[name] = schema;
  }
  return z.object(shape);
}

function zodTypeFor(type: string) {
  if (/number|float|integer|int|decimal/i.test(type)) return z.number();
  if (/boolean|bool/i.test(type)) return z.boolean();
  if (/array/i.test(type)) return z.array(z.unknown());
  return z.string();
}

async function invokeTool(tool: ToolRoute, args: Record<string, unknown>) {
  const declaredTool = TOOL_BY_ID.get(tool.id);
  if (!declaredTool) {
    return {
      isError: true,
      content: [{ type: "text" as const, text: `Unknown tool: ${tool.id}` }],
    };
  }

  if (!tool) {
    return {
      isError: true,
      content: [{ type: "text" as const, text: "Unknown tool" }],
    };
  }

  if (!tool.executable || !tool.endpoint || !tool.method) {
    return {
      isError: true,
      content: [
        {
          type: "text" as const,
          text: [
            `TODO: ${tool.id} is present in the ASP spec but has no executable customer API binding yet.`,
            "Add endpoint, method, credentials, and data-source wiring before production use.",
          ].join("\n"),
        },
      ],
    };
  }

  const baseUrl = process.env.CUSTOMER_API_BASE_URL || DEFAULT_CUSTOMER_API_BASE_URL;
  if (!baseUrl && tool.endpoint.startsWith("/")) {
    return {
      isError: true,
      content: [
        {
          type: "text" as const,
          text: "TODO: set CUSTOMER_API_BASE_URL before invoking relative runtime tools. No deployed API base URL was found during codebase scan.",
        },
      ],
    };
  }

  // TODO: replace this generic proxy with customer-specific SDK/API integration when available.
  // TODO: add OAuth/API-key handling if the reviewed ASP spec marks an action as authenticated.
  const url = /^https?:\/\//i.test(tool.endpoint)
    ? new URL(tool.endpoint)
    : new URL(tool.endpoint, baseUrl);
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (process.env.CUSTOMER_API_TOKEN) {
    headers.Authorization = `Bearer ${process.env.CUSTOMER_API_TOKEN}`;
  }

  const init: RequestInit = {
    method: tool.method,
    headers,
  };

  if (tool.method === "GET") {
    for (const [key, value] of Object.entries(args)) {
      if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
    }
  } else {
    init.body = JSON.stringify(args);
  }

  if (tool.requiresHumanConfirmation && process.env.ENABLE_MUTATIONS !== "true") {
    return {
      isError: true,
      content: [
        {
          type: "text" as const,
          text: "TODO: mutation tools require human confirmation. Set ENABLE_MUTATIONS=true only after adding confirmation UX/policy checks.",
        },
      ],
    };
  }

  const response = await fetch(url, init);
  const text = await response.text();
  let payload: unknown = text;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    // Keep raw text when the customer API does not return JSON.
  }

  return {
    isError: !response.ok,
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(
          {
            action_id: tool.id,
            status: response.status,
            data: payload,
          },
          null,
          2
        ),
      },
    ],
  };
}

const httpServer = http.createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "ok" }));
      return;
    }

    if (req.method === "POST" && req.url === "/mcp") {
      const server = createMcpServer();
      const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
      await server.connect(transport);
      await transport.handleRequest(req, res);
      return;
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found. POST to /mcp" }));
  } catch (error) {
    console.error("MCP request failed", error);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "application/json" });
    }
    res.end(JSON.stringify({ error: "MCP request failed" }));
  }
});

httpServer.listen(PORT, () => {
  console.log("napoli-pizzeria-mcp listening on http://0.0.0.0:" + PORT + "/mcp");
});
