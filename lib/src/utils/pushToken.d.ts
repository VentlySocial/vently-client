export declare class PushToken {
    static getToken(): Promise<string | null>;
    static setToken(token: string): Promise<void>;
}
declare const _default: PushToken;
export default _default;
