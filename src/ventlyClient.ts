import { AuthApi } from "./apis/authApi";
import { CategoryApi } from "./apis/categoryApi";
import { EventsApi } from "./apis/eventsApi";
import { ImagesApi } from "./apis/imagesApi";
import { NotificationsApi } from "./apis/notificationsApi";
import { OrganizationsApi } from "./apis/organizationsApi";
import { PostsApi } from "./apis/postsApi";
import { UsersApi } from "./apis/usersApi";
import { CityApi } from "./apis/cityApi";
import { PaymentsApi } from "./apis/paymentsApi";
import { CurrentPlatform } from "./utils/currentPlatform";
import { CurrentStorage } from "./utils/currentStorage";
import { StorageInterface } from "./utils/storageInterface";
import { Configs, ConfigInterface, VentlyEnvironments, ConfigsLocal, ConfigsDev, ConfigsProduction } from "./utils/configs"
import { AuthToken } from "./utils/authToken";
import { VentlyPlatforms } from "./VentlyPlatforms";

export class VentlyClient {
    static readonly Auth = new AuthApi();
    static readonly Categories = new CategoryApi();
    static readonly Users = new UsersApi();
    static readonly Organizations = new OrganizationsApi();
    static readonly Events = new EventsApi();
    static readonly Images = new ImagesApi();
    static readonly Notifications = new NotificationsApi();
    static readonly Posts = new PostsApi();
    static readonly Cities = new CityApi();
    static readonly Payments = new PaymentsApi();
    static readonly Config = new Configs();

    public static async initialize(platform: VentlyPlatforms, environment: VentlyEnvironments, storage: StorageInterface) {
        CurrentPlatform.initialize(platform == VentlyPlatforms.Web, platform == VentlyPlatforms.Apple || platform == VentlyPlatforms.Android);
        CurrentStorage.initialize(storage);
        this.Config.initialize(environment == VentlyEnvironments.Local ? new ConfigsLocal() : environment == VentlyEnvironments.Development ? new ConfigsDev() : new ConfigsProduction());

        await this.Auth.setup();
        await this.Categories.setup();
        await this.Users.setup();
        await this.Organizations.setup();
        await this.Events.setup();
        await this.Images.setup();
        await this.Notifications.setup();
        await this.Posts.setup();
        await this.Cities.setup();
        await this.Payments.setup();
    }

    public static async setAuthToken(token: string) {
        await AuthToken.setToken(token);
    }
}

export default new VentlyClient();