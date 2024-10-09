import { ApiClient, Service } from "../utils/apiClient";
export class UsersApi {
    apiClient;
    constructor() {
        this.apiClient = new ApiClient(Service.USER_DATA);
    }
    // Saves the current user's profile data
    async updateUser(updateData) {
        return await this.apiClient.put('/me', updateData);
    }
    // Deactivates the current user
    async deactivateUser() {
        return await this.apiClient.delete('/me', {});
    }
    // Gets a user by uuid
    async getUser(uuid, abortController) {
        return await this.apiClient.get(`/users/${uuid}`, abortController);
    }
    // Gets the current user's profile
    async getCurrentUser(abortController) {
        return await this.apiClient.get('/me', abortController);
    }
    // Gets users that are following a given user
    async getFollowing(uuid, abortController) {
        return await this.apiClient.get(`/users/${uuid}/following`, abortController);
    }
    // Gets users that a given user is following
    async getFollowers(uuid, abortController) {
        return await this.apiClient.get(`/users/${uuid}/followers`, abortController);
    }
    // Follows a user
    async followUser(uuid) {
        return await this.apiClient.postWithoutResponse('/me/following', { followingId: uuid });
    }
    // Unfollows a user
    async unfollowUser(uuid) {
        return await this.apiClient.postWithoutResponse('/users/unfollow', { followingId: uuid });
    }
    // Gets all users that the current user has blocked
    async getBlocks(abortController) {
        return await this.apiClient.get(`/users/blocks`, abortController);
    }
    // Blocks a user
    async createBlock(uuid) {
        return await this.apiClient.postWithoutResponse(`/users/blocks/${uuid}`, {});
    }
    // Unblocks a user
    async removeBlock(uuid) {
        return await this.apiClient.delete(`/users/blocks/${uuid}`, {});
    }
}
export default new UsersApi();
