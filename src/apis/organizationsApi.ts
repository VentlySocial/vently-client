import { ApiClient, Service } from "../utils/apiClient";
import { NewOrganization } from "../models/newOrganization";

export class OrganizationsApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.USER_DATA);
    }

    public async createOrganization(newOrganization: NewOrganization): Promise<any> {
        return await this.apiClient.post('/organizations', newOrganization);
    }

    public async getOrganizationFollowers(uuid: string): Promise<any> {
        return await this.apiClient.get(`/organizations/${uuid}/followers`);
    }

    public async getOrganization(uuid: string): Promise<any> {
        return await this.apiClient.get(`/organizations/${uuid}`);
    }

    public async updateOrganization(id: number, updateData: any): Promise<any> {
        return await this.apiClient.put(`/organizations/${id}`, updateData);
    }

    public async deleteOrganization(uuid: string): Promise<void> {
        return await this.apiClient.delete(`/organizations/${uuid}`, {});
    }

    public async getAllOrganizations(): Promise<any> {
        return await this.apiClient.get('/organizations');
    }

    public async followOrganization(uuid: string): Promise<void> {
        return await this.apiClient.post(`/organizations/${uuid}/follow`, {});
    }

    public async unfollowOrganization(uuid: string): Promise<void> {
        return await this.apiClient.post(`/organizations/${uuid}/unfollow`, {});
    }

    public async inviteOwner(organizationId: number, invitedUserId: number, invitedByUserId: number): Promise<any> {
        return await this.apiClient.post(`/organizations/${organizationId}/invite-owner`, { invitedUserId, invitedByUserId });
    }

    public async acceptOwnerInvitation(invitationId: number, userId: number): Promise<void> {
        return await this.apiClient.post(`/organizations/accept-invitation/${invitationId}/${userId}`, {});
    }
}

export default new OrganizationsApi();

