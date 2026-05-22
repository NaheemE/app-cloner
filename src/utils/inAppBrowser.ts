import InAppBrowser from "react-native-inappbrowser-reborn";

export const inAppBrowser = async (url: string) => {
    if (await InAppBrowser.isAvailable()) {
        await InAppBrowser.open(url, {
            toolbarColor: '#fff',
            navigationBarColor: '#000',
            navigationBarDividerColor: 'white',
            enableUrlBarHiding: true,
            enableDefaultShare: true,
            forceCloseOnRedirection: false,
        });
    } else {
        console.log('In app browser not available');
    }
}