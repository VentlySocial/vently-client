import { SignInResult } from "../models/signInResuilt";
export declare class AuthApi {
    private apiClient;
    constructor();
    signIn(phoneNumber: string): Promise<SignInResult>;
    confirm(phoneNumber: string, code: string): Promise<Boolean>;
    signOut(): Promise<void>;
}
