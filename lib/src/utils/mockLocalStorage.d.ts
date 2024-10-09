import { StorageInterface } from './storageInterface';
export declare class MockLocalStorage implements StorageInterface {
    private storage;
    getItem(key: string): Promise<string | null>;
    setItem(key: string, value: string): Promise<void>;
    removeItem(key: string): Promise<void>;
}
