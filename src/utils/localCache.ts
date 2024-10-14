import { CurrentStorage } from "./currentStorage.js";

export class LocalCache {
    public static getItem<T>(key: string): T | null {
        const item = CurrentStorage.getStorage().getItem(key);
        if (item) {
            return JSON.parse(item) as T;
        }
        return null;
    }

    public static cacheItem(key: string, item: any) {
        CurrentStorage.getStorage().setItem(key, JSON.stringify(item));
    }

    public static removeItem(key: string) {
        CurrentStorage.getStorage().removeItem(key);
    }
}

export default new LocalCache();