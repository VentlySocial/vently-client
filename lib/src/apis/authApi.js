import { AuthToken } from "../utils/authToken";
import { ApiClient, Service } from "../utils/apiClient";
import { PushToken } from "../utils/pushToken";
import { VentlyClient } from "../ventlyClient";
import { CurrentPlatform } from "../utils/currentPlatform";
import { Platforms } from "./notificationsApi";
export class AuthApi {
    apiClient;
    constructor() {
        this.apiClient = new ApiClient(Service.USER_DATA);
    }
    /// Sign in with phone number
    async signIn(phoneNumber) {
        return await this.apiClient.post('/auth/signin', { phoneNumber });
    }
    /// Confirm sign in with verification code. If successful, the user will be logged in 
    /// and the token will be stored in local storage
    async confirm(phoneNumber, code) {
        const response = await this.apiClient.post('/auth/confirm', { phoneNumber, code });
        if (response.jwt) {
            await AuthToken.setToken(response.jwt);
            if (CurrentPlatform.isMobile()) {
                const token = await PushToken.getToken();
                if (token) {
                    VentlyClient.Notifications.registerPushNotification(Platforms.IOS, token);
                }
            }
            return true;
        }
        return false;
    }
    async signOut() {
        await AuthToken.removeToken();
    }
}
