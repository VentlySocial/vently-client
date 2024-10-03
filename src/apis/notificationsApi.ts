import { ApiClient, Service } from '../utils/apiClient';
import { PushToken } from '../utils/pushToken';
import { AuthToken } from '../utils/authToken';

export enum Platforms {
    IOS = 1,
    ANDROID = 2,
    WEB = 3
}

export class NotificationsApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.NOTIFICATION);
    }

    public async registerPushNotification(platformId: Platforms, token: string){
    
        PushToken.setToken(token);
        if (await AuthToken.isAuthenticated()) {
            await this.apiClient.postWithoutResponse('/push-notifications/register', { platformId, token });
        }
    }
}

export default new NotificationsApi();
