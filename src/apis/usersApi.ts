import { SimpleUser } from "../models/simpleUser";
import { User } from "../models/user";
import { ApiClient, Service } from "../utils/apiClient";

export class UsersApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.USER_DATA);
    }

    // Saves the current user's profile data
    public async updateUser(updateData: User): Promise<any> {
        return await this.apiClient.put('/users', updateData);
    }

    // Deactivates the current user
    public async deactivateUser(): Promise<void> {
        return await this.apiClient.delete('/users/deactivate', {});
    }

    // Gets a user by uuid
    public async getUser(uuid: string, abortController?: AbortController): Promise<User | null> {
        return await this.apiClient.get<User>(`/users/${uuid}`, abortController);
    }

    // Gets the current user's profile
    public async getCurrentUser(abortController?: AbortController): Promise<User | null> {
        return await this.apiClient.get<User>('/me', abortController);
    }

    // Gets users that are following a given user
    public async getFollowing(uuid: string, abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get<SimpleUser[]>(`/users/${uuid}/following`, abortController);
    }

    // Gets users that a given user is following
    public async getFollowers(uuid: string, abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get<SimpleUser[]>(`/users/${uuid}/followers`, abortController);
    }

    // Follows a user
    public async followUser(uuid: string) {
        return await this.apiClient.postWithoutResponse('/users/follow', { followingId: uuid });
    }

    // Unfollows a user
    public async unfollowUser(uuid: string) {
        return await this.apiClient.postWithoutResponse('/users/unfollow', { followingId: uuid });
    }

    // Gets all users that the current user has blocked
    public async getBlocks(abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get<SimpleUser[]>(`/users/blocks`, abortController);
    }

    // Blocks a user
    public async createBlock(uuid: string) {
        return await this.apiClient.postWithoutResponse(`/users/blocks/${uuid}`, {});
    }

    // Unblocks a user
    public async removeBlock(uuid: string): Promise<void> {
        return await this.apiClient.delete(`/users/blocks/${uuid}`, {});
    }
}

export default new UsersApi();
