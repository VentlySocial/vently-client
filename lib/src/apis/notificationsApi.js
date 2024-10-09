import { ApiClient, Service } from '../utils/apiClient';
import { PushToken } from '../utils/pushToken';
import { AuthToken } from '../utils/authToken';
export var Platforms;
(function (Platforms) {
    Platforms[Platforms["IOS"] = 1] = "IOS";
    Platforms[Platforms["ANDROID"] = 2] = "ANDROID";
    Platforms[Platforms["WEB"] = 3] = "WEB";
})(Platforms || (Platforms = {}));
export class NotificationsApi {
    apiClient;
    constructor() {
        this.apiClient = new ApiClient(Service.NOTIFICATION);
    }
    async registerPushNotification(platformId, token) {
        PushToken.setToken(token);
        if (await AuthToken.isAuthenticated()) {
            await this.apiClient.postWithoutResponse('/push/register', { platformId, token });
        }
    }
}
export default new NotificationsApi();
