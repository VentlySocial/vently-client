import { ConfirmAuthResponse } from "../models/confirmAuthResponse";
import { AuthToken } from "../utils/authToken";
import { Service } from "../utils/apiClient";
import { PushToken } from "../utils/pushToken";
import { VentlyClient } from "../ventlyClient";
import { CurrentPlatform } from "../utils/currentPlatform";
import { Platforms } from "./notificationsApi";
import { SignInResult } from "../models/signInResuilt";
import { BehaviorSubject } from 'rxjs';
import { VentlyObservable } from "../utils/ventlyObservable";
import { BaseApi } from "./baseApi";

export class AuthApi extends BaseApi {
    constructor() {
        super(Service.USER_DATA);
    }

    public readonly loggedIn = new VentlyObservable<boolean>(false);

    public async setup(): Promise<void> {
        this.loggedIn.value = await AuthToken.isAuthenticated();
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
        this.loggedIn.value = false;
    }

    public async isLoggedIn() {
        const isAuthenticated = await AuthToken.isAuthenticated();
        this.loggedIn.value = isAuthenticated;
        return isAuthenticated;
    }
}

export default new AuthApi();