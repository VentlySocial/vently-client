import { ApiClient, Service } from '../utils/apiClient';

export class NotificationsApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.NOTIFICATION);
    }

    public async registerPushNotification(platformId: number, token: string): Promise<void> {
        await this.apiClient.post('/push-notifications/register', { platformId, token });
    }
}

export default new NotificationsApi();
