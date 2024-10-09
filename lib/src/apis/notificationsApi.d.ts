export declare enum Platforms {
    IOS = 1,
    ANDROID = 2,
    WEB = 3
}
export declare class NotificationsApi {
    private apiClient;
    constructor();
    registerPushNotification(platformId: Platforms, token: string): Promise<void>;
}
declare const _default: NotificationsApi;
export default _default;
