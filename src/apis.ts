import { AuthApi } from "./authApi";
import { CategoryApi } from "./categoryApi";
import { EventsApi } from "./eventsApi";
import { ImagesApi } from "./imagesApi";
import { NotificationsApi } from "./notificationsApi";
import { OrganizationsApi } from "./organizationsApi";
import { PostsApi } from "./postsApi";
import { UsersApi } from "./usersApi";
import { CityApi } from "./cityApi";
import { PaymentsApi } from "./paymentsApi";

export class APIs {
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
}

export default new APIs();