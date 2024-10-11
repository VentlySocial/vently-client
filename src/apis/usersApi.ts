import { SimpleUser } from "../models/simpleUser";
import { UpdateUser } from "../models/updateUser";
import { UserResponse } from "../models/userResponse";
import { ApiClient, Service } from "../utils/apiClient";
import { LocalCache } from "../utils/localCache";
import { VentlyObservable } from "../utils/ventlyObservable";
import BaseApi from "./baseApi";

export class UsersApi extends BaseApi {
    constructor() {
        super(Service.USER_DATA);
    }

    public readonly currentUser = new VentlyObservable<UserResponse | null>(null);

    public async setup(): Promise<void> {
        const cachedUser = await LocalCache.getItem<UserResponse>(`current-user`);
        if (cachedUser) {
            this.currentUser.value = cachedUser;
        }
    }

    // Saves the current user's profile data
    public async updateUser(updateData: UpdateUser): Promise<UserResponse> {
        const user = await this.apiClient.put<UserResponse>('/me', updateData);
        this.currentUser.value = user;
        await LocalCache.cacheItem(`current-user`, user);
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
        await LocalCache.cacheItem(`current-user`, user);
        return user;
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
        return await this.apiClient.postWithoutResponse('/me/following', { followingId: uuid });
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
