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
    private authToken: AuthToken;
    private pushToken: PushToken;

    constructor() {
        this.apiClient = new ApiClient(Service.NOTIFICATION);
        this.authToken = new AuthToken();
        this.pushToken = new PushToken();
    }

    public async registerPushNotification(platformId: Platforms, token: string){
    
        this.pushToken.setToken(token);
        if (await this.authToken.isAuthenticated()) {
            await this.apiClient.postWithoutResponse('/push-notifications/register', { platformId, token });
        }
    }
}

export default new NotificationsApi();
