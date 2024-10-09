import { StorageInterface } from './storageInterface';

export class CurrentStorage {
  private static storage: StorageInterface;

  public static initialize(storage: StorageInterface) {
    this.storage = storage;
  }

  public static getStorage(): StorageInterface {
    return this.storage;
  }
}
