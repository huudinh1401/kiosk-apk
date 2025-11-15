import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

const HomeScreen = () => {
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <StatusBar barStyle="dark-content" />
            <WebView
                source={{ uri: 'http://192.168.55.240:5173/display-tv.html' }}
                startInLoadingState
                javaScriptEnabled
                domStorageEnabled
            />
        </SafeAreaView>
    );
};

export default HomeScreen;
