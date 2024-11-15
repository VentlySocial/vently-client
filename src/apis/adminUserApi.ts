import { ApiClient, Service } from '../utils/apiClient.js';
import { UserResponse } from '../models/userResponse.js';
import { SimpleUser } from '../models/simpleUser.js';

export enum Role {
    ADMIN = 1
}

export class AdminUserApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.USER_DATA);
    }

    public async setup() {

    }

    public async addRoleToUser(uuid: string, role: Role) {
        return await this.apiClient.postWithoutResponse(`/users/${uuid}/roles`, { role });
    }
}

export default new AdminUserApi();
