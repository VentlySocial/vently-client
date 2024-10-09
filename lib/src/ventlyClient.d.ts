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
import { StorageInterface } from "./utils/storageInterface";
export declare class VentlyClient {
    static readonly Auth: AuthApi;
    static readonly Categories: CategoryApi;
    static readonly Users: UsersApi;
    static readonly Organizations: OrganizationsApi;
    static readonly Events: EventsApi;
    static readonly Images: ImagesApi;
    static readonly Notifications: NotificationsApi;
    static readonly Posts: PostsApi;
    static readonly Cities: CityApi;
    static readonly Payments: PaymentsApi;
    static initialize(isWeb: boolean, isMobile: boolean, storage: StorageInterface): void;
}
declare const _default: VentlyClient;
export default _default;
