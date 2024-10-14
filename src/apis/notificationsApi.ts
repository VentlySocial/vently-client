import { ApiClient, Service } from '../utils/apiClient.js';
import { PushToken } from '../utils/pushToken.js';
import { AuthToken } from '../utils/authToken.js';
import BaseApi from './baseApi.js';

export enum Platforms {
    IOS = 1,
    ANDROID = 2,
    WEB = 3
}

export class NotificationsApi extends BaseApi {
    constructor() {
        super(Service.NOTIFICATION);
    }

    public setup() {
        // No setup needed
    }

    public async registerPushNotification(platformId: Platforms, token: string){

        PushToken.setToken(token);
        if (await AuthToken.isAuthenticated()) {
            await this.apiClient.postWithoutResponse('/push/register', { platformId, token });
        }
    }
}

export default new NotificationsApi();
