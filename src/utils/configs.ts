export interface ConfigInterface {
    readonly ENV: VentlyEnvironments;
    readonly BASE_URL: string;
    readonly WEB_BASE_URL: string;
    readonly USER_DATA_SERVICE_PORT: number;
    readonly EVENTS_SERVICE_PORT: number;
    readonly IMAGES_SERVICE_PORT: number;
    readonly NOTIFICATION_SERVICE_PORT: number;
    readonly CLIENT_VERSION: string;
    readonly IMAGE_URL_BASE: string;
    readonly STRIPE_PUBLISHABLE_KEY: string;
}

export enum VentlyEnvironments {
    Production,
    Local,
    Development
}

export class ConfigsProduction implements ConfigInterface {
    readonly ENV = VentlyEnvironments.Production;
    readonly BASE_URL = 'https://api.ventlyapp.com';
    readonly WEB_BASE_URL = 'https://app.ventlyapp.com';
    readonly USER_DATA_SERVICE_PORT = 443;
    readonly EVENTS_SERVICE_PORT = 443;
    readonly IMAGES_SERVICE_PORT = 443;
    readonly NOTIFICATION_SERVICE_PORT = 443;
    readonly CLIENT_VERSION = '1.0.0';
    readonly IMAGE_URL_BASE = 'https://images.ventlyapp.com/';
    readonly STRIPE_PUBLISHABLE_KEY = 'pk_live_51QDcq1E1ZLSX23BtvK13nNW0gOY8Lc0uN68Tt5deC8KIOSZ8MBqvLIEPGwMjI3xd2CwLhLnxP6a1bkXjFwzhlTGp00TwJ6VPwZ';
}

export class ConfigsDev implements ConfigInterface {
    readonly ENV = VentlyEnvironments.Development;
    readonly BASE_URL = 'https://dev.ventlyapp.com';
    readonly WEB_BASE_URL = 'https://www.dev.ventlyapp.com';
    readonly USER_DATA_SERVICE_PORT = 443;
    readonly EVENTS_SERVICE_PORT = 443;
    readonly IMAGES_SERVICE_PORT = 443;
    readonly NOTIFICATION_SERVICE_PORT = 443;
    readonly CLIENT_VERSION = '1.0.0';
    readonly IMAGE_URL_BASE = 'https://images.dev.ventlyapp.com/';
    readonly STRIPE_PUBLISHABLE_KEY = 'pk_test_51QBC6fIH6N1XsZdWHa4ng1UT3nqPRmr8VQb0atMDV4K6nZnKO363xoj1dx3l0VktTz29sKntflbV8Tdp400cnT4C002EbR4OND';
}

export class ConfigsLocal implements ConfigInterface {
    readonly ENV = VentlyEnvironments.Local;
    readonly BASE_URL = 'http://localhost';
    readonly WEB_BASE_URL = 'http://www.ventlyapp.com:4000';
    readonly USER_DATA_SERVICE_PORT = 3000;
    readonly EVENTS_SERVICE_PORT = 3001;
    readonly IMAGES_SERVICE_PORT = 3002;
    readonly NOTIFICATION_SERVICE_PORT = 3005;
    readonly CLIENT_VERSION = '1.0.0';
    readonly IMAGE_URL_BASE = '';
    readonly STRIPE_PUBLISHABLE_KEY = 'pk_test_51QBC6fIH6N1XsZdWHa4ng1UT3nqPRmr8VQb0atMDV4K6nZnKO363xoj1dx3l0VktTz29sKntflbV8Tdp400cnT4C002EbR4OND';
}

export class Configs {

    ENV: VentlyEnvironments = VentlyEnvironments.Local;
    BASE_URL: string = "http://localhost";
    WEB_BASE_URL: string = "http://www.ventlyapp.com:4000";
    USER_DATA_SERVICE_PORT: number = 3000;
    EVENTS_SERVICE_PORT: number = 3001;
    IMAGES_SERVICE_PORT: number = 3002;
    NOTIFICATION_SERVICE_PORT: number = 3005;
    CLIENT_VERSION: string = "1.0.0";
    IMAGE_URL_BASE: string = "";
    STRIPE_PUBLISHABLE_KEY: string = "";
    
    initialize(config: ConfigInterface) {
        this.ENV = config.ENV;
        this.BASE_URL = config.BASE_URL;
        this.WEB_BASE_URL = config.WEB_BASE_URL;
        this.USER_DATA_SERVICE_PORT = config.USER_DATA_SERVICE_PORT;
        this.EVENTS_SERVICE_PORT = config.EVENTS_SERVICE_PORT;
        this.IMAGES_SERVICE_PORT = config.IMAGES_SERVICE_PORT;
        this.NOTIFICATION_SERVICE_PORT = config.NOTIFICATION_SERVICE_PORT;
        this.CLIENT_VERSION = config.CLIENT_VERSION;
        this.IMAGE_URL_BASE = config.IMAGE_URL_BASE;
        this.STRIPE_PUBLISHABLE_KEY = config.STRIPE_PUBLISHABLE_KEY;
    }
}