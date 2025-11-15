import React from 'react';
import { SafeAreaView, StatusBar, View, Text } from 'react-native';
import { WebView } from 'react-native-webview';

const App = () => {
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <StatusBar barStyle="dark-content" />

            <WebView
                source={{ uri: 'https://english.nguyenluan.vn/' }}
                startInLoadingState
                javaScriptEnabled
                domStorageEnabled
            />
        </SafeAreaView>
    );
};

export default App;