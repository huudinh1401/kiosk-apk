import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

const VoteScreen = () => {
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <StatusBar barStyle="dark-content" />
            <WebView
                source={{ uri: 'http://192.168.1.172:5173/vote' }}
                startInLoadingState
                javaScriptEnabled
                domStorageEnabled
            />
        </SafeAreaView>
    );
};

export default VoteScreen;
