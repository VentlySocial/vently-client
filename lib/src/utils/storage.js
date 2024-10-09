import AsyncStorage from '@react-native-async-storage/async-storage';
import { CurrentPlatform } from './currentPlatform';
const storage = {
    getItem: async (key) => {
        if (CurrentPlatform.isWeb) {
            return localStorage.getItem(key);
        }
        else {
            return await AsyncStorage.getItem(key);
        }
    },
    setItem: async (key, value) => {
        if (CurrentPlatform.isWeb) {
            localStorage.setItem(key, value);
        }
        else {
            await AsyncStorage.setItem(key, value);
        }
    },
    removeItem: async (key) => {
        if (CurrentPlatform.isWeb) {
            localStorage.removeItem(key);
        }
        else {
            await AsyncStorage.removeItem(key);
        }
    },
};
export default storage;
