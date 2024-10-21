import { ConfirmAuthResponse } from "../models/confirmAuthResponse.js";
import { AuthToken } from "../utils/authToken.js";
import { Service } from "../utils/apiClient.js";
import { PushToken } from "../utils/pushToken.js";
import { VentlyClient } from "../ventlyClient.js";
import { CurrentPlatform } from "../utils/currentPlatform.js";
import { Platforms } from "./notificationsApi.js";
import { SignInResult } from "../models/signInResuilt.js";
import { BehaviorSubject } from 'rxjs';
import { VentlyObservable } from "../utils/ventlyObservable.js";
import { BaseApi } from "./baseApi.js";

export class AuthApi extends BaseApi {
    constructor() {
        super(Service.USER_DATA);
    }

    public readonly loggedIn = new VentlyObservable<boolean>(false);

    public setup() {
        this.loggedIn.value = AuthToken.isAuthenticated();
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
            this.loggedIn.value = true;
            return true;
        }
        return false;
    }

    public async signOut() {
        await AuthToken.removeToken();
        this.loggedIn.value = false;
    }

    public async isLoggedIn() {
        const isAuthenticated = await AuthToken.isAuthenticated();
        this.loggedIn.value = isAuthenticated;
        return isAuthenticated;
    }

    public async requestPhoneNumberUpdate(newPhoneNumber: string): Promise<void> {
        await this.apiClient.postWithoutResponse('/auth/update-phone', { newPhoneNumber });
    }

    public async confirmPhoneNumberUpdate(newPhoneNumber: string, code: string): Promise<boolean> {
        const response = await this.apiClient.post<ConfirmAuthResponse>('/auth/confirm-update-phone', { newPhoneNumber, code });
        if (response.jwt) {
            await AuthToken.setToken(response.jwt);
            this.loggedIn.value = true;
            return true;
        }
        return false;
    }
}

export default new AuthApi();
