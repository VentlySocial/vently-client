import { ApiClient, Service } from "../utils/apiClient.js";
import { NewOrganization } from "../models/newOrganization.js";
import { Organization } from "../models/organization.js";
import { SimpleUser } from "../models/simpleUser.js";
import BaseApi from "./baseApi.js";

export class OrganizationsApi extends BaseApi {
    constructor() {
        super(Service.USER_DATA);
    }

    public setup() {
        // No setup needed
    }

    public async createOrganization(newOrganization: Partial<NewOrganization>): Promise<Organization> {
        return await this.apiClient.post('/organizations', newOrganization);
    }

    public async getOrganizationFollowers(uuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get(`/organizations/${uuid}/followers?limit=${limit}&offset=${offset}`, abortController);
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

    public async getAllOrganizationsForCity(cityId: string, keyword: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Organization[] | null> {
        return await this.apiClient.get(`/organizations?cityId=${cityId}&keyword=${keyword}&limit=${limit}&offset=${offset}`, abortController);
    }

    public async getMyOrganizations(limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Organization[] | null> {
        return await this.apiClient.get(`/me/organizations?limit=${limit}&offset=${offset}`, abortController);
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

    public async getUserOrganizations(userUuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Organization[] | null> {
        return await this.apiClient.get(`/users/${userUuid}/organizations?limit=${limit}&offset=${offset}`, abortController);
    }
}

export default new OrganizationsApi();

