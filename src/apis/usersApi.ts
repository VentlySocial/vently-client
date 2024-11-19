import { SimpleUser } from "../models/simpleUser.js";
import { UpdateUser } from "../models/updateUser.js";
import { UserResponse } from "../models/userResponse.js";
import { ApiClient, Service } from "../utils/apiClient.js";
import { LocalCache } from "../utils/localCache.js";
import { VentlyObservable } from "../utils/ventlyObservable.js";
import BaseApi from "./baseApi.js";

export class UsersApi extends BaseApi {
    constructor() {
        super(Service.USER_DATA);
    }

    public readonly currentUser = new VentlyObservable<UserResponse | null>(null);

    public setup() {
        const cachedUser = LocalCache.getItem<UserResponse>(`current-user`);
        if (cachedUser) {
            this.currentUser.value = cachedUser;
        }
    }

    public async removeCurrentUser() {
        this.currentUser.value = null;
        LocalCache.removeItem(`current-user`);
    }

    // Saves the current user's profile data
    public async updateUser(updateData: Partial<UpdateUser>): Promise<UserResponse> {
        const user = await this.apiClient.put<UserResponse>('/me', updateData);
        this.currentUser.value = user;
        LocalCache.cacheItem(`current-user`, user);
        return user;
    }

    // Deactivates the current user
    public async deactivateUser(): Promise<void> {
        return await this.apiClient.delete('/me', {});
    }

    // Gets a user by uuid
    public async getUser(uuid: string, abortController?: AbortController): Promise<UserResponse | null> {
        return await this.apiClient.get<UserResponse>(`/users/${uuid}`, abortController);
    }

    // Gets the current user's profile
    public async getCurrentUser(abortController?: AbortController): Promise<UserResponse | null> {
        const user = await this.apiClient.get<UserResponse>('/me', abortController);
        this.currentUser.value = user;
        LocalCache.cacheItem(`current-user`, user);
        return user;
    }

    // Gets users that are following a given user
    public async getFollowing(uuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get<SimpleUser[]>(`/users/${uuid}/following?limit=${limit}&offset=${offset}`, abortController);
    }

    // Gets users that a given user is following
    public async getFollowers(uuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get<SimpleUser[]>(`/users/${uuid}/followers?limit=${limit}&offset=${offset}`, abortController);
    }

    // Follows a user
    public async followUser(uuid: string) {
        return await this.apiClient.putWithoutResponse(`/users/${uuid}/followers`, {});
    }

    public async getCurrentUserFollowers(limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get<SimpleUser[]>(`/me/followers?limit=${limit}&offset=${offset}`, abortController);
    }

    public async getCurrentUserFollowing(limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get<SimpleUser[]>(`/me/following?limit=${limit}&offset=${offset}`, abortController);
    }

    // Unfollows a user
    public async unfollowUser(uuid: string) {
        return await this.apiClient.delete(`/users/${uuid}/followers`, {});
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

    // Searches for users by query
    public async searchUsers(query: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get<SimpleUser[]>(`/users/search?query=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`, abortController);
    }
}

export default new UsersApi();
