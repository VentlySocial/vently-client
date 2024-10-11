import { CurrentStorage } from "./currentStorage";

export class LocalCache {
    public static async getItem<T>(key: string): Promise<T | null> {
        const item = await CurrentStorage.getStorage().getItem(key);
        if (item) {
            return JSON.parse(item) as T;
        }
        return null;
    }

    public static async cacheItem(key: string, item: any) {
        await CurrentStorage.getStorage().setItem(key, JSON.stringify(item));
    }

    public static async removeItem(key: string) {
        await CurrentStorage.getStorage().removeItem(key);
    }
}

export default new LocalCache();