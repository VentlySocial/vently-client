export declare class AuthToken {
    static isAuthenticated(): Promise<boolean>;
    static getToken(): Promise<string | null>;
    static setToken(token: string): Promise<void>;
    static removeToken(): Promise<void>;
}
declare const _default: AuthToken;
export default _default;
