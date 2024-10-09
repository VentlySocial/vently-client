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

    public static initialize(isWeb: boolean, isMobile: boolean, storage: StorageInterface) {
        CurrentPlatform.initialize(isWeb, isMobile);
        CurrentStorage.initialize(storage);
    }
}

export default new VentlyClient();