import { ApiClient, Service } from "../utils/apiClient";

export class UsersApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.USER_DATA);
    }

    public async updateUser(updateData: any): Promise<any> {
        return await this.apiClient.put('/users', updateData);
    }

    public async deactivateUser(): Promise<void> {
        return await this.apiClient.delete('/users/deactivate', {});
    }

    public async getUser(uuid: string): Promise<any> {
        return await this.apiClient.get(`/users/${uuid}`);
    }

    public async getUsers(): Promise<any> {
        return await this.apiClient.get('/users');
    }

    public async getCurrentUser(): Promise<any> {
        return await this.apiClient.get('/users/me');
    }

    public async getFollowing(uuid: string): Promise<any> {
        return await this.apiClient.get(`/users/${uuid}/following`);
    }

    public async getFollowers(uuid: string): Promise<any> {
        return await this.apiClient.get(`/users/${uuid}/followers`);
    }

    public async followUser(followingId: string): Promise<void> {
        return await this.apiClient.post('/users/follow', { followingId });
    }

    public async unfollowUser(followingId: string): Promise<void> {
        return await this.apiClient.post('/users/unfollow', { followingId });
    }

    public async getBlocks(): Promise<any> {
        return await this.apiClient.get('/users/blocks');
    }

    public async createBlock(uuid: string): Promise<void> {
        return await this.apiClient.post(`/users/blocks/${uuid}`, {});
    }

    public async removeBlock(uuid: string): Promise<void> {
        return await this.apiClient.delete(`/users/blocks/${uuid}`, {});
    }
}

export default new UsersApi();
