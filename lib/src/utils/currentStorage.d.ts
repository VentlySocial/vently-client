import { StorageInterface } from './storageInterface';
export declare class CurrentStorage {
    private static storage;
    static initialize(storage: StorageInterface): void;
    static getStorage(): StorageInterface;
}
