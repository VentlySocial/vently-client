export class CurrentPlatform {
    static isweb;
    static ismobile;
    static initialize(isWeb, isMobile) {
        this.isweb = isWeb;
        this.ismobile = isMobile;
    }
    static isWeb() {
        return this.isweb;
    }
    static isMobile() {
        return this.ismobile;
    }
}
export default new CurrentPlatform();
