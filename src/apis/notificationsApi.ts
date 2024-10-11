import { ApiClient, Service } from '../utils/apiClient';
import { PushToken } from '../utils/pushToken';
import { AuthToken } from '../utils/authToken';
import BaseApi from './baseApi';

export enum Platforms {
    IOS = 1,
    ANDROID = 2,
    WEB = 3
}

export class NotificationsApi extends BaseApi {
    constructor() {
        super(Service.NOTIFICATION);
    }

    public async setup(): Promise<void> {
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
