import { ApiClient, Service } from "../utils/apiClient";

export class AuthApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.USER_DATA);
    }

    /// Sign in with phone number
    public async signIn(phoneNumber: string): Promise<void> {
        return await this.apiClient.postWithoutResponse('/auth/signIn', { phoneNumber });
    }

    /// Confirm sign in with verification code. If successful, the user will be logged in 
    /// and the token will be stored in local storage
    public async confirm(phoneNumber: string, code: string): Promise<void> {
        return await this.apiClient.post('/auth/confirm', { phoneNumber, code });
    }
}