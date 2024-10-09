export declare class CurrentPlatform {
    private static isweb;
    private static ismobile;
    static initialize(isWeb: boolean, isMobile: boolean): void;
    static isWeb(): boolean;
    static isMobile(): boolean;
}
declare const _default: CurrentPlatform;
export default _default;
