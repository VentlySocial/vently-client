import { Platform } from 'react-native';

export class CurrentPlatform {

    public static readonly isWeb = Platform.OS === 'web';
    public static readonly isMobile = Platform.OS !== 'web';
    
}

export default new CurrentPlatform();