import { AuthApi } from "./apis/authApi.js";
import { CategoryApi } from "./apis/categoryApi.js";
import { EventsApi } from "./apis/eventsApi.js";
import { ImagesApi } from "./apis/imagesApi.js";
import { NotificationsApi } from "./apis/notificationsApi.js";
import { OrganizationsApi } from "./apis/organizationsApi.js";
import { PostsApi } from "./apis/postsApi.js";
import { UsersApi } from "./apis/usersApi.js";
import { CityApi } from "./apis/cityApi.js";
import { PaymentsApi } from "./apis/paymentsApi.js";
import { CurrentPlatform } from "./utils/currentPlatform.js";
import { CurrentStorage } from "./utils/currentStorage.js";
import { StorageInterface } from "./utils/storageInterface.js";
import { Configs, ConfigInterface, VentlyEnvironments, ConfigsLocal, ConfigsDev, ConfigsProduction } from "./utils/configs.js"
import { AuthToken } from "./utils/authToken.js";
import { VentlyPlatforms } from "./VentlyPlatforms.js";
import { getCurrentPosition } from "geolocation";
import { CurrentPosition } from "./utils/currentPosition.js";
import { ContactsApi } from "./apis/contactsApi.js";
import { InvitationsApi } from "./apis/invitationsApi.js";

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
    static readonly Contacts = new ContactsApi();
    static readonly Invitations = new InvitationsApi();
    static CurrentPosition: CurrentPosition | undefined;

    public static async initialize(platform: VentlyPlatforms, environment: VentlyEnvironments, storage: StorageInterface) {
        CurrentPlatform.initialize(platform == VentlyPlatforms.Web, platform == VentlyPlatforms.Apple || platform == VentlyPlatforms.Android);
        CurrentStorage.initialize(storage);
        this.Config.initialize(environment == VentlyEnvironments.Local ? new ConfigsLocal() : environment == VentlyEnvironments.Development ? new ConfigsDev() : new ConfigsProduction());

        this.Cities.setup();

        if (platform == VentlyPlatforms.Web) {

            if (!this.CurrentPosition) {
                this.CurrentPosition = new CurrentPosition();
                this.CurrentPosition.currentPosition.subscribe(async (position) => {
                    if (position) {
                        if (this.Cities.currentCity.value == null) {
                            const city = await this.Cities.getCityByLocation(position, true);
                            if (!city) {
                                try {
                                    this.Cities.getDefaultCity(true);
                                } catch (error) {
                                    console.log(error);
                                }
                            }
                        }
                    }
                });
                this.CurrentPosition.setup();
            }
        }

        this.Auth.setup();
        this.Categories.setup();
        this.Users.setup();
        this.Organizations.setup();
        this.Events.setup();
        this.Images.setup();
        this.Notifications.setup();
        this.Posts.setup();
        this.Payments.setup();
        this.Contacts.setup();
        this.Invitations.setup();
    }

    public static setAuthToken(token: string) {
        AuthToken.setToken(token);
    }
}

export default new VentlyClient();