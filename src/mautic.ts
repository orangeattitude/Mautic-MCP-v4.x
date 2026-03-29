import { normalizeList } from "./normalizers.js";
import type { MauticApiClient } from "./api/client.js";
import type { ListResult, StandardError } from "./types.js";

interface EndpointResult<T> {
  data: T;
  warnings: string[];
}

export class MauticService {
  constructor(
    private readonly client: MauticApiClient,
    private readonly sourceVersion: () => string
  ) {}

  async listContacts(limit = 20, start = 0, search?: string): Promise<ListResult> {
    const result = await this.getWithFallback(["/contacts", "/leads"], { limit, start, search }, "list_contacts");
    return normalizeList(result.data, ["contacts", "leads", "items"], this.sourceVersion(), result.warnings);
  }

  async getContact(id: number): Promise<unknown> {
    const result = await this.getWithFallback([`/contacts/${id}`, `/leads/${id}`], undefined, "get_contact");
    return result.data;
  }

  async createContact(data: Record<string, unknown>): Promise<unknown> {
    const result = await this.postWithFallback(["/contacts/new", "/leads/new"], data, "create_contact");
    return result.data;
  }

  async updateContact(id: number, data: Record<string, unknown>): Promise<unknown> {
    const result = await this.patchWithFallback([`/contacts/${id}/edit`, `/leads/${id}/edit`], data, "update_contact");
    return result.data;
  }

  async deleteContact(id: number): Promise<unknown> {
    const result = await this.deleteWithFallback([`/contacts/${id}/delete`, `/leads/${id}/delete`], "delete_contact");
    return result.data;
  }

  async listSegments(limit = 20, start = 0, search?: string): Promise<ListResult> {
    const result = await this.getWithFallback(["/segments", "/lists"], { limit, start, search }, "list_segments");
    return normalizeList(result.data, ["lists", "list", "segments", "items"], this.sourceVersion(), result.warnings);
  }

  async createSegment(data: Record<string, unknown>): Promise<unknown> {
    const result = await this.postWithFallback(["/segments/new", "/lists/new"], data, "create_segment");
    return result.data;
  }

  async getSegmentContacts(id: number, limit = 20, start = 0): Promise<ListResult> {
    const result = await this.getWithFallback(
      [`/segments/${id}/contacts`, `/lists/${id}/contacts`],
      { limit, start },
      "get_segment_contacts"
    );
    return normalizeList(result.data, ["contacts", "items"], this.sourceVersion(), result.warnings);
  }

  async addContactToSegment(segmentId: number, contactId: number): Promise<unknown> {
    const result = await this.postWithFallback(
      [`/segments/${segmentId}/contact/${contactId}/add`, `/lists/${segmentId}/contact/${contactId}/add`],
      undefined,
      "add_contact_to_segment"
    );
    return result.data;
  }

  async listCampaigns(limit = 20, start = 0, search?: string): Promise<ListResult> {
    const result = await this.getWithFallback(["/campaigns"], { limit, start, search }, "list_campaigns");
    return normalizeList(result.data, ["campaigns", "items"], this.sourceVersion(), result.warnings);
  }

  async getCampaign(id: number): Promise<unknown> {
    return this.client.get(`/campaigns/${id}`);
  }

  async createCampaign(data: Record<string, unknown>): Promise<unknown> {
    return this.client.post("/campaigns/new", data);
  }

  async addContactToCampaign(campaignId: number, contactId: number): Promise<unknown> {
    return this.client.post(`/campaigns/${campaignId}/contact/${contactId}/add`);
  }

  async listEmails(limit = 20, start = 0, search?: string): Promise<ListResult> {
    const result = await this.getWithFallback(["/emails"], { limit, start, search }, "list_emails");
    return normalizeList(result.data, ["emails", "items"], this.sourceVersion(), result.warnings);
  }

  async getEmail(id: number): Promise<unknown> {
    return this.client.get(`/emails/${id}`);
  }

  async createEmail(data: Record<string, unknown>): Promise<unknown> {
    return this.client.post("/emails/new", data);
  }

  async sendEmailToContact(emailId: number, contactId: number): Promise<unknown> {
    return this.client.post(`/emails/${emailId}/contact/${contactId}/send`);
  }

  async listForms(limit = 20, start = 0, search?: string): Promise<ListResult> {
    const result = await this.getWithFallback(["/forms"], { limit, start, search }, "list_forms");
    return normalizeList(result.data, ["forms", "items"], this.sourceVersion(), result.warnings);
  }

  async getForm(id: number): Promise<unknown> {
    return this.client.get(`/forms/${id}`);
  }

  async getFormSubmissions(id: number, limit = 20, page = 1): Promise<ListResult> {
    const result = await this.getWithFallback(
      [`/forms/${id}/submissions`],
      { limit, page },
      "get_form_submissions"
    );
    return normalizeList(result.data, ["submissions", "items"], this.sourceVersion(), result.warnings);
  }

  async listCompanies(limit = 20, start = 0, search?: string): Promise<ListResult> {
    const result = await this.getWithFallback(["/companies"], { limit, start, search }, "list_companies");
    return normalizeList(result.data, ["companies", "items"], this.sourceVersion(), result.warnings);
  }

  async createCompany(data: Record<string, unknown>): Promise<unknown> {
    return this.client.post("/companies/new", data);
  }

  async addContactToCompany(companyId: number, contactId: number): Promise<unknown> {
    return this.client.post(`/companies/${companyId}/contact/${contactId}/add`);
  }

  async listAssets(limit = 20, start = 0, search?: string): Promise<ListResult> {
    const result = await this.getWithFallback(["/assets"], { limit, start, search }, "list_assets");
    return normalizeList(result.data, ["assets", "items"], this.sourceVersion(), result.warnings);
  }

  async getAsset(id: number): Promise<unknown> {
    return this.client.get(`/assets/${id}`);
  }

  async createAsset(data: Record<string, unknown>): Promise<unknown> {
    const result = await this.postWithFallback(["/assets/new"], data, "create_asset");
    return result.data;
  }

  async listStages(limit = 20, start = 0): Promise<ListResult> {
    const result = await this.getWithFallback(["/stages"], { limit, start }, "list_stages");
    return normalizeList(result.data, ["stages", "items"], this.sourceVersion(), result.warnings);
  }

  async changeContactStage(contactId: number, stageId: number): Promise<unknown> {
    return this.client.post(`/stages/contact/${contactId}/change`, { stage: stageId });
  }

  async listContactFields(limit = 100, start = 0): Promise<ListResult> {
    const result = await this.getWithFallback(["/fields/contact"], { limit, start }, "list_contact_fields");
    return normalizeList(result.data, ["fields", "items"], this.sourceVersion(), result.warnings);
  }

  async createContactField(data: Record<string, unknown>): Promise<unknown> {
    return this.client.post("/fields/contact/new", data);
  }

  async listHooks(limit = 20, start = 0): Promise<ListResult> {
    const result = await this.getWithFallback(["/hooks", "/hook"], { limit, start }, "list_hooks");
    return normalizeList(result.data, ["hooks", "hook", "items"], this.sourceVersion(), result.warnings);
  }

  async createHook(data: Record<string, unknown>): Promise<unknown> {
    const result = await this.postWithFallback(["/hooks/new", "/hook/new"], data, "create_hook");
    return result.data;
  }

  private async getWithFallback<T = unknown>(
    paths: string[],
    params: Record<string, unknown> | undefined,
    operation: string
  ): Promise<EndpointResult<T>> {
    return this.executeWithFallback(paths, operation, (path) => this.client.get<T>(path, params));
  }

  private async postWithFallback<T = unknown>(
    paths: string[],
    data: Record<string, unknown> | undefined,
    operation: string
  ): Promise<EndpointResult<T>> {
    return this.executeWithFallback(paths, operation, (path) => this.client.post<T>(path, data));
  }

  private async patchWithFallback<T = unknown>(
    paths: string[],
    data: Record<string, unknown> | undefined,
    operation: string
  ): Promise<EndpointResult<T>> {
    return this.executeWithFallback(paths, operation, (path) => this.client.patch<T>(path, data));
  }

  private async deleteWithFallback<T = unknown>(paths: string[], operation: string): Promise<EndpointResult<T>> {
    return this.executeWithFallback(paths, operation, (path) => this.client.delete<T>(path));
  }

  private async executeWithFallback<T>(
    paths: string[],
    operation: string,
    execute: (path: string) => Promise<T>
  ): Promise<EndpointResult<T>> {
    let lastError: unknown;

    for (let index = 0; index < paths.length; index += 1) {
      const path = paths[index];
      try {
        const data = await execute(path);
        const warnings = index === 0 ? [] : [`Fallback endpoint used for ${operation}: ${path}`];
        return { data, warnings };
      } catch (error) {
        lastError = error;
        const retry = index < paths.length - 1;
        if (!retry || !this.isEndpointMissingError(error)) {
          throw error;
        }
      }
    }

    throw lastError;
  }

  private isEndpointMissingError(error: unknown): boolean {
    const standardError = error as StandardError;
    return (
      typeof standardError === "object" &&
      standardError !== null &&
      (standardError.code === "HTTP_404" || standardError.code === "HTTP_405" || standardError.code === "HTTP_501")
    );
  }
}
