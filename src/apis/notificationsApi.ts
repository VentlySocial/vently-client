import { ApiClient, Service } from '../utils/apiClient.js';
import { PushToken } from '../utils/pushToken.js';
import { AuthToken } from '../utils/authToken.js';
import BaseApi from './baseApi.js';
import { VentlyNotification, VentlyNotificationButton, VentlyNotificationResponse } from '../models/ventlyNotification.js';
import { NotificationService } from '../services/notificationServices.js';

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

    private notificationService = new NotificationService();

    public Services = this.notificationService;

    public async registerPushNotification(platformId: Platforms, token: string) {

        PushToken.setToken(token);
        if (await AuthToken.isAuthenticated()) {
            await this.apiClient.postWithoutResponse('/push/register', { platformId, token });
        }
    }

    public async deleteNotification(notificationId: string) {
        await this.apiClient.delete(`/notifications/${notificationId}`, {});
    }

    public async getNotifications(limit: number = 10, offset: number = 0): Promise<VentlyNotificationResponse | null> {
        const notifications = await this.apiClient.get<VentlyNotificationResponse>('/notifications');
        return notifications ?? null;
    }

    public async getSmsConsent(): Promise<boolean> {
        const response = await this.apiClient.get<{ data: { hasConsented: boolean } }>('/sms-consent');
        return response?.data?.hasConsented ?? false;
    }

    public async updateSmsConsent(hasConsented: boolean): Promise<void> {
        await this.apiClient.post('/sms-consent', { hasConsented });
    }
}

export default new NotificationsApi();
