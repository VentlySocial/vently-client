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
export class VentlyClient {
    static Auth = new AuthApi();
    static Categories = new CategoryApi();
    static Users = new UsersApi();
    static Organizations = new OrganizationsApi();
    static Events = new EventsApi();
    static Images = new ImagesApi();
    static Notifications = new NotificationsApi();
    static Posts = new PostsApi();
    static Cities = new CityApi();
    static Payments = new PaymentsApi();
    static initialize(isWeb, isMobile, storage) {
        CurrentPlatform.initialize(isWeb, isMobile);
        CurrentStorage.initialize(storage);
    }
}
export default new VentlyClient();
