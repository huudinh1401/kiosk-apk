import React, { useState, useEffect } from 'react';
import { SafeAreaView, StatusBar, View, Text, Alert } from 'react-native';
import { WebView } from 'react-native-webview';
import { Modal, Portal, TextInput, Button, Provider as PaperProvider } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'SO_QUAY';

const App = () => {
    const [soQuay, setSoQuay] = useState<string>('');
    const [showModal, setShowModal] = useState<boolean>(false);
    const [inputSoQuay, setInputSoQuay] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(true);

    // Kiểm tra số quầy đã lưu khi app khởi động
    useEffect(() => {
        checkSoQuay();
    }, []);

    const checkSoQuay = async () => {
        try {
            const savedSoQuay = await AsyncStorage.getItem(STORAGE_KEY);
            if (savedSoQuay) {
                setSoQuay(savedSoQuay);
                setIsLoading(false);
            } else {
                setShowModal(true);
                setIsLoading(false);
            }
        } catch (error) {
            console.error('Lỗi khi đọc số quầy:', error);
            setShowModal(true);
            setIsLoading(false);
        }
    };

    const saveSoQuay = async () => {
        const trimmedInput = inputSoQuay.trim();

        if (trimmedInput === '') {
            Alert.alert('Thông báo', 'Vui lòng nhập số quầy!');
            return;
        }

        // Validation số nguyên dương
        const soQuayNumber = parseInt(trimmedInput, 10);
        if (isNaN(soQuayNumber) || soQuayNumber <= 0 || !Number.isInteger(soQuayNumber)) {
            Alert.alert('Thông báo', 'Số quầy phải là số nguyên dương (ví dụ: 1, 2, 3...)!');
            return;
        }

        try {
            await AsyncStorage.setItem(STORAGE_KEY, trimmedInput);
            setSoQuay(trimmedInput);
            setShowModal(false);
            setInputSoQuay('');
        } catch (error) {
            console.error('Lỗi khi lưu số quầy:', error);
            Alert.alert('Lỗi', 'Có lỗi xảy ra khi lưu số quầy!');
        }
    };

    if (isLoading) {
        return (
            <SafeAreaView style={{ flex: 1 }}>
                <StatusBar barStyle="dark-content" />
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text>Đang tải...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <PaperProvider>
            <SafeAreaView style={{ flex: 1 }}>
                <StatusBar barStyle="dark-content" />

                {soQuay && (
                    <WebView
                        source={{ uri: `http://192.168.1.172:5173/lcdquay${soQuay}.html` }}
                        startInLoadingState
                        javaScriptEnabled
                        domStorageEnabled
                        style={{ flex: 1 }}
                    />
                )}

                <Portal>
                    <Modal
                        visible={showModal}
                        dismissable={false}
                        contentContainerStyle={{ backgroundColor: 'white', padding: 20, margin: 20, borderRadius: 8 }}
                    >
                        <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' }}>Cấu hình số quầy</Text>
                        <Text style={{ fontSize: 16, marginBottom: 20, textAlign: 'center', color: '#666' }}>
                            Vui lòng nhập số quầy để tiếp tục sử dụng ứng dụng
                        </Text>

                        <TextInput
                            label="Số quầy"
                            value={inputSoQuay}
                            onChangeText={setInputSoQuay}
                            mode="outlined"
                            keyboardType="numeric"
                            style={{ marginBottom: 20 }}
                            placeholder="Nhập số nguyên dương (ví dụ: 1, 2, 3...)"
                        />

                        <Button
                            mode="contained"
                            onPress={saveSoQuay}
                            style={{ marginTop: 10 }}
                        >
                            Lưu
                        </Button>
                    </Modal>
                </Portal>
            </SafeAreaView>
        </PaperProvider>
    );
};

export default App;