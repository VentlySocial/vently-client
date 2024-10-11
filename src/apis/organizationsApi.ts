import { ApiClient, Service } from "../utils/apiClient";
import { NewOrganization } from "../models/newOrganization";
import { Organization } from "../models/organization";
import { SimpleUser } from "../models/simpleUser";
import BaseApi from "./baseApi";

export class OrganizationsApi extends BaseApi {
    constructor() {
        super(Service.USER_DATA);
    }

    public async setup(): Promise<void> {
        // No setup needed
    }

    public async createOrganization(newOrganization: Partial<NewOrganization>): Promise<Organization> {
        return await this.apiClient.post('/organizations', newOrganization);
    }

    public async getOrganizationFollowers(uuid: string, abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get(`/organizations/${uuid}/followers`, abortController);
    }

    public async getOrganization(uuid: string, abortController?: AbortController): Promise<Organization | null> {
        return await this.apiClient.get(`/organizations/${uuid}`, abortController);
    }

    public async updateOrganization(uuid: string, updateData: Partial<NewOrganization>): Promise<Organization | null> {
        return await this.apiClient.put(`/organizations/${uuid}`, updateData);
    }

    public async deleteOrganization(uuid: string): Promise<void> {
        return await this.apiClient.delete(`/organizations/${uuid}`, {});
    }

    public async getAllOrganizations(abortController?: AbortController): Promise<Organization[] | null> {
        return await this.apiClient.get('/organizations', abortController);
    }

    public async followOrganization(uuid: string): Promise<void> {
        await this.apiClient.postWithoutResponse(`/organizations/${uuid}/followers`, {});
    }

    public async unfollowOrganization(uuid: string): Promise<void> {
        await this.apiClient.delete(`/organizations/${uuid}/followers`, {});
    }

    public async inviteOwner(organizationUuid: string, invitedUserUuid: string): Promise<any> {
        return await this.apiClient.post(`/organizations/${organizationUuid}/owners/${invitedUserUuid}`, {});
    }

    public async respondToOwnerInvitation(organizationUuid: string, accepted: boolean): Promise<void> {
        return await this.apiClient.post(`/organizations/${organizationUuid}/owners`, {accepted});
    }
}

export default new OrganizationsApi();

