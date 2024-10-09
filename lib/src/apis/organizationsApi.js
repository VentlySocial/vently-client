import { ApiClient, Service } from "../utils/apiClient";
export class OrganizationsApi {
    apiClient;
    constructor() {
        this.apiClient = new ApiClient(Service.USER_DATA);
    }
    async createOrganization(newOrganization) {
        return await this.apiClient.post('/organizations', newOrganization);
    }
    async getOrganizationFollowers(uuid, abortController) {
        return await this.apiClient.get(`/organizations/${uuid}/followers`, abortController);
    }
    async getOrganization(uuid, abortController) {
        return await this.apiClient.get(`/organizations/${uuid}`, abortController);
    }
    async updateOrganization(uuid, updateData) {
        return await this.apiClient.put(`/organizations/${uuid}`, updateData);
    }
    async deleteOrganization(uuid) {
        return await this.apiClient.delete(`/organizations/${uuid}`, {});
    }
    async getAllOrganizations(abortController) {
        return await this.apiClient.get('/organizations', abortController);
    }
    async followOrganization(uuid) {
        return await this.apiClient.post(`/organizations/${uuid}/following`, {});
    }
    async unfollowOrganization(uuid) {
        return await this.apiClient.delete(`/organizations/${uuid}/following`, {});
    }
    async inviteOwner(organizationUuid, invitedUserUuid) {
        return await this.apiClient.post(`/organizations/${organizationUuid}/owners/${invitedUserUuid}`, {});
    }
    async respondToOwnerInvitation(organizationUuid, accepted) {
        return await this.apiClient.post(`/organizations/${organizationUuid}/owners`, { accepted });
    }
}
export default new OrganizationsApi();
