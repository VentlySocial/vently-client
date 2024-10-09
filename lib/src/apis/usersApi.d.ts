import { SimpleUser } from "../models/simpleUser";
import { UpdateUser } from "../models/updateUser";
import { UserResponse } from "../models/userResponse";
export declare class UsersApi {
    private apiClient;
    constructor();
    updateUser(updateData: UpdateUser): Promise<UserResponse>;
    deactivateUser(): Promise<void>;
    getUser(uuid: string, abortController?: AbortController): Promise<UserResponse | null>;
    getCurrentUser(abortController?: AbortController): Promise<UserResponse | null>;
    getFollowing(uuid: string, abortController?: AbortController): Promise<SimpleUser[] | null>;
    getFollowers(uuid: string, abortController?: AbortController): Promise<SimpleUser[] | null>;
    followUser(uuid: string): Promise<void>;
    unfollowUser(uuid: string): Promise<void>;
    getBlocks(abortController?: AbortController): Promise<SimpleUser[] | null>;
    createBlock(uuid: string): Promise<void>;
    removeBlock(uuid: string): Promise<void>;
}
declare const _default: UsersApi;
export default _default;
