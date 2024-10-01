import { AuthApi } from "./authApi";
import { CategoryApi } from "./categoryApi";

export class APIs {
    static readonly Auth = new AuthApi();
    static readonly Categories = new CategoryApi();
}

export default new APIs();