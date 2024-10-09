
export class CurrentPlatform {

    private static isweb: boolean;
    private static ismobile: boolean;

    public static initialize(isWeb: boolean, isMobile: boolean) {
        this.isweb = isWeb;
        this.ismobile = isMobile;
    }

    public static isWeb(): boolean {
        return this.isweb;
    }

    public static isMobile(): boolean {
        return this.ismobile;
    }
    
}

export default new CurrentPlatform();