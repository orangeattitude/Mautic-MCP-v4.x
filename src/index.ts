import "dotenv/config";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { loadConfig } from "./config.js";
import { MauticApiClient } from "./api/client.js";
import { detectCapabilities } from "./api/capabilities.js";
import { prettyJson } from "./normalizers.js";
import { getCompatibilityMatrix, buildStatusReport } from "./reports.js";
import { MauticService } from "./mautic.js";
import type { CheckResult } from "./types.js";

async function main(): Promise<void> {
  const config = loadConfig();
  const client = new MauticApiClient(config);

  const version = await client.detectVersion();
  const capabilities = detectCapabilities(version);
  const sourceVersion = () => version.rawVersion;
  const mautic = new MauticService(client, sourceVersion);

  let lastCheck: CheckResult | null = null;

  const server = new McpServer({
    name: "mautic-legacy-mcp",
    version: "0.1.0"
  });

  server.tool("get_status_report", "Get current status report", {}, async () => {
    const report = buildStatusReport({ version, capabilities, lastCheck });
    return { content: [{ type: "text", text: prettyJson(report) }] };
  });

  server.tool("get_compatibility_matrix", "Get compatibility matrix for Mautic 3.x and 4.x", {}, async () => {
    return {
      content: [{ type: "text", text: prettyJson(getCompatibilityMatrix()) }]
    };
  });

  server.tool("run_connection_check", "Run API connection check", {}, async () => {
    const started = new Date().toISOString();
    try {
      await client.get("/contacts", { limit: 1 });
      lastCheck = {
        timestamp: started,
        ok: true,
        endpoint: "/contacts?limit=1",
        version: version.rawVersion,
        message: "Connection check succeeded"
      };
    } catch (error) {
      lastCheck = {
        timestamp: started,
        ok: false,
        endpoint: "/contacts?limit=1",
        version: version.rawVersion,
        message: `Connection check failed: ${String(error)}`
      };
    }
    return { content: [{ type: "text", text: prettyJson(lastCheck) }] };
  });

  if (capabilities.supportsContacts) {
    server.tool(
      "search_contacts",
      "Search contacts",
      {
        search: z.string().optional(),
        limit: z.number().int().min(1).max(100).default(20),
        start: z.number().int().min(0).default(0)
      },
      async ({ search, limit, start }) => {
        const data = await mautic.listContacts(limit, start, search);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool("get_contact", "Get contact by ID", { id: z.number().int().positive() }, async ({ id }) => {
      const data = await mautic.getContact(id);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });

    server.tool(
      "create_contact",
      "Create contact",
      {
        fields: z.record(z.unknown())
      },
      async ({ fields }) => {
        const data = await mautic.createContact(fields);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool(
      "update_contact",
      "Update contact",
      {
        id: z.number().int().positive(),
        fields: z.record(z.unknown())
      },
      async ({ id, fields }) => {
        const data = await mautic.updateContact(id, fields);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool("delete_contact", "Delete contact", { id: z.number().int().positive() }, async ({ id }) => {
      const data = await mautic.deleteContact(id);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });
  }

  if (capabilities.supportsSegments) {
    server.tool(
      "list_segments",
      "List segments",
      {
        search: z.string().optional(),
        limit: z.number().int().min(1).max(100).default(20),
        start: z.number().int().min(0).default(0)
      },
      async ({ search, limit, start }) => {
        const data = await mautic.listSegments(limit, start, search);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool("create_segment", "Create segment", { fields: z.record(z.unknown()) }, async ({ fields }) => {
      const data = await mautic.createSegment(fields);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });

    server.tool(
      "get_segment_contacts",
      "Get segment contacts",
      {
        id: z.number().int().positive(),
        limit: z.number().int().min(1).max(100).default(20),
        start: z.number().int().min(0).default(0)
      },
      async ({ id, limit, start }) => {
        const data = await mautic.getSegmentContacts(id, limit, start);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool(
      "add_contact_to_segment",
      "Add contact to segment",
      {
        segmentId: z.number().int().positive(),
        contactId: z.number().int().positive()
      },
      async ({ segmentId, contactId }) => {
        const data = await mautic.addContactToSegment(segmentId, contactId);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );
  }

  if (capabilities.supportsCampaigns) {
    server.tool(
      "list_campaigns",
      "List campaigns",
      {
        search: z.string().optional(),
        limit: z.number().int().min(1).max(100).default(20),
        start: z.number().int().min(0).default(0)
      },
      async ({ search, limit, start }) => {
        const data = await mautic.listCampaigns(limit, start, search);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool("get_campaign", "Get campaign", { id: z.number().int().positive() }, async ({ id }) => {
      const data = await mautic.getCampaign(id);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });

    server.tool("create_campaign", "Create campaign", { fields: z.record(z.unknown()) }, async ({ fields }) => {
      const data = await mautic.createCampaign(fields);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });

    server.tool(
      "add_contact_to_campaign",
      "Add contact to campaign",
      {
        campaignId: z.number().int().positive(),
        contactId: z.number().int().positive()
      },
      async ({ campaignId, contactId }) => {
        const data = await mautic.addContactToCampaign(campaignId, contactId);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );
  }

  if (capabilities.supportsEmails) {
    server.tool(
      "list_emails",
      "List emails",
      {
        search: z.string().optional(),
        limit: z.number().int().min(1).max(100).default(20),
        start: z.number().int().min(0).default(0)
      },
      async ({ search, limit, start }) => {
        const data = await mautic.listEmails(limit, start, search);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool("get_email", "Get email", { id: z.number().int().positive() }, async ({ id }) => {
      const data = await mautic.getEmail(id);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });

    server.tool("create_email", "Create email", { fields: z.record(z.unknown()) }, async ({ fields }) => {
      const data = await mautic.createEmail(fields);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });

    server.tool(
      "send_email_to_contact",
      "Send email to contact",
      {
        emailId: z.number().int().positive(),
        contactId: z.number().int().positive()
      },
      async ({ emailId, contactId }) => {
        const data = await mautic.sendEmailToContact(emailId, contactId);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );
  }

  if (capabilities.supportsForms) {
    server.tool(
      "list_forms",
      "List forms",
      {
        search: z.string().optional(),
        limit: z.number().int().min(1).max(100).default(20),
        start: z.number().int().min(0).default(0)
      },
      async ({ search, limit, start }) => {
        const data = await mautic.listForms(limit, start, search);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool("get_form", "Get form", { id: z.number().int().positive() }, async ({ id }) => {
      const data = await mautic.getForm(id);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });

    server.tool(
      "get_form_submissions",
      "Get form submissions",
      {
        id: z.number().int().positive(),
        limit: z.number().int().min(1).max(100).default(20),
        page: z.number().int().min(1).default(1)
      },
      async ({ id, limit, page }) => {
        const data = await mautic.getFormSubmissions(id, limit, page);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );
  }

  if (capabilities.supportsCompanies) {
    server.tool(
      "list_companies",
      "List companies",
      {
        search: z.string().optional(),
        limit: z.number().int().min(1).max(100).default(20),
        start: z.number().int().min(0).default(0)
      },
      async ({ search, limit, start }) => {
        const data = await mautic.listCompanies(limit, start, search);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool("create_company", "Create company", { fields: z.record(z.unknown()) }, async ({ fields }) => {
      const data = await mautic.createCompany(fields);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });

    server.tool(
      "add_contact_to_company",
      "Add contact to company",
      {
        companyId: z.number().int().positive(),
        contactId: z.number().int().positive()
      },
      async ({ companyId, contactId }) => {
        const data = await mautic.addContactToCompany(companyId, contactId);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );
  }

  if (capabilities.supportsAssets) {
    server.tool(
      "list_assets",
      "List assets",
      {
        search: z.string().optional(),
        limit: z.number().int().min(1).max(100).default(20),
        start: z.number().int().min(0).default(0)
      },
      async ({ search, limit, start }) => {
        const data = await mautic.listAssets(limit, start, search);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool("get_asset", "Get asset", { id: z.number().int().positive() }, async ({ id }) => {
      const data = await mautic.getAsset(id);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });

    server.tool("create_asset", "Create asset", { fields: z.record(z.unknown()) }, async ({ fields }) => {
      const data = await mautic.createAsset(fields);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });
  }

  if (capabilities.supportsStages) {
    server.tool(
      "list_stages",
      "List stages",
      {
        limit: z.number().int().min(1).max(100).default(20),
        start: z.number().int().min(0).default(0)
      },
      async ({ limit, start }) => {
        const data = await mautic.listStages(limit, start);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool(
      "change_contact_stage",
      "Change contact stage",
      {
        contactId: z.number().int().positive(),
        stageId: z.number().int().positive()
      },
      async ({ contactId, stageId }) => {
        const data = await mautic.changeContactStage(contactId, stageId);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );
  }

  if (capabilities.supportsContactFields) {
    server.tool(
      "list_contact_fields",
      "List contact fields",
      {
        limit: z.number().int().min(1).max(200).default(100),
        start: z.number().int().min(0).default(0)
      },
      async ({ limit, start }) => {
        const data = await mautic.listContactFields(limit, start);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool(
      "create_contact_field",
      "Create contact field",
      { fields: z.record(z.unknown()) },
      async ({ fields }) => {
        const data = await mautic.createContactField(fields);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );
  }

  if (capabilities.supportsHooks) {
    server.tool(
      "list_hooks",
      "List hooks",
      {
        limit: z.number().int().min(1).max(100).default(20),
        start: z.number().int().min(0).default(0)
      },
      async ({ limit, start }) => {
        const data = await mautic.listHooks(limit, start);
        return { content: [{ type: "text", text: prettyJson(data) }] };
      }
    );

    server.tool("create_hook", "Create hook", { fields: z.record(z.unknown()) }, async ({ fields }) => {
      const data = await mautic.createHook(fields);
      return { content: [{ type: "text", text: prettyJson(data) }] };
    });
  }

  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  const message = error instanceof Error ? error.stack ?? error.message : String(error);
  process.stderr.write(`${message}\n`);
  process.exit(1);
});
