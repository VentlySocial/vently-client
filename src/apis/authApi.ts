import { ConfirmAuthResponse } from "../models/confirmAuthResponse";
import { AuthToken } from "../utils/authToken";
import { ApiClient, Service } from "../utils/apiClient";
import { PushToken } from "../utils/pushToken";
import { VentlyClient } from "../ventlyClient";
import { CurrentPlatform } from "../utils/currentPlatform";
import { Platforms } from "./notificationsApi";
import { SignInResult } from "../models/signInResuilt";

export class AuthApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.USER_DATA);
    }

    /// Sign in with phone number
    public async signIn(phoneNumber: string): Promise<SignInResult> {
        return await this.apiClient.post<SignInResult>('/auth/signin', { phoneNumber });
    }

    /// Confirm sign in with verification code. If successful, the user will be logged in 
    /// and the token will be stored in local storage
    public async confirm(phoneNumber: string, code: string): Promise<Boolean> {
        const response = await this.apiClient.post<ConfirmAuthResponse>('/auth/confirm', { phoneNumber, code });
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

    public async signOut() {
        await AuthToken.removeToken();
    }
}