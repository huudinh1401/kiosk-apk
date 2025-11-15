import React, { useState, useEffect } from 'react';
import { SafeAreaView, StatusBar, View, Text, Alert } from 'react-native';
import { WebView } from 'react-native-webview';
import { Modal, Portal, TextInput, Button, Provider as PaperProvider } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'SO_QUAY';
const IP_STORAGE_KEY = 'IP_ADDRESS';
const DEFAULT_IP = '192.168.1.172';

const App = () => {
    const [soQuay, setSoQuay] = useState<string>('');
    const [ipAddress, setIpAddress] = useState<string>('');
    const [showModal, setShowModal] = useState<boolean>(false);
    const [inputSoQuay, setInputSoQuay] = useState<string>('');
    const [inputIpAddress, setInputIpAddress] = useState<string>(DEFAULT_IP);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    // Kiểm tra dữ liệu đã lưu khi app khởi động
    useEffect(() => {
        checkStoredData();
    }, []);

    const checkStoredData = async () => {
        try {
            const savedSoQuay = await AsyncStorage.getItem(STORAGE_KEY);
            const savedIpAddress = await AsyncStorage.getItem(IP_STORAGE_KEY);

            if (savedSoQuay && savedIpAddress) {
                setSoQuay(savedSoQuay);
                setIpAddress(savedIpAddress);
                setIsLoading(false);
            } else {
                // Nếu chưa có dữ liệu, hiển thị modal với IP mặc định
                if (savedIpAddress) {
                    setInputIpAddress(savedIpAddress);
                }
                setShowModal(true);
                setIsLoading(false);
            }
        } catch (error) {
            console.error('Lỗi khi đọc dữ liệu:', error);
            setShowModal(true);
            setIsLoading(false);
        }
    };

    const validateIP = (ip: string) => {
        const ipRegex = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
        return ipRegex.test(ip);
    };


    const saveData = async () => {
        const trimmedSoQuay = inputSoQuay.trim();
        const trimmedIpAddress = inputIpAddress.trim();

        if (trimmedSoQuay === '') {
            Alert.alert('Thông báo', 'Vui lòng nhập số quầy!');
            return;
        }

        if (trimmedIpAddress === '') {
            Alert.alert('Thông báo', 'Vui lòng nhập địa chỉ IP!');
            return;
        }

        // Validation số nguyên dương cho số quầy
        const soQuayNumber = parseInt(trimmedSoQuay, 10);
        if (isNaN(soQuayNumber) || soQuayNumber <= 0 || !Number.isInteger(soQuayNumber)) {
            Alert.alert('Thông báo', 'Số quầy phải là số nguyên dương (ví dụ: 1, 2, 3...)!');
            return;
        }

        // Validation IP address
        if (!validateIP(trimmedIpAddress)) {
            Alert.alert('Thông báo', 'Địa chỉ IP không hợp lệ! Vui lòng nhập đúng định dạng (ví dụ: 192.168.1.172)');
            return;
        }

        try {
            await AsyncStorage.setItem(STORAGE_KEY, trimmedSoQuay);
            await AsyncStorage.setItem(IP_STORAGE_KEY, trimmedIpAddress);
            setSoQuay(trimmedSoQuay);
            setIpAddress(trimmedIpAddress);
            setShowModal(false);
            setInputSoQuay('');
            setInputIpAddress(DEFAULT_IP);
        } catch (error) {
            console.error('Lỗi khi lưu dữ liệu:', error);
            Alert.alert('Lỗi', 'Có lỗi xảy ra khi lưu dữ liệu!');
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

                {soQuay && ipAddress && (
                    <WebView
                        source={{ uri: `http://${ipAddress}:5173/lcdquay${soQuay}.html` }}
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
                        <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' }}>Cấu hình ứng dụng</Text>
                        <Text style={{ fontSize: 16, marginBottom: 20, textAlign: 'center', color: '#666' }}>
                            Vui lòng nhập địa chỉ IP và số quầy để tiếp tục sử dụng ứng dụng
                        </Text>

                        <TextInput
                            label="Địa chỉ IP"
                            value={inputIpAddress}
                            onChangeText={setInputIpAddress}
                            mode="outlined"
                            keyboardType="default"
                            autoFocus={false}
                            style={{ marginBottom: 15 }}
                            placeholder="Ví dụ: 192.168.1.172"
                        />

                        <TextInput
                            label="Số quầy"
                            value={inputSoQuay}
                            onChangeText={setInputSoQuay}
                            mode="outlined"
                            keyboardType="numeric"
                            autoFocus={false}
                            style={{ marginBottom: 20 }}
                            placeholder="Nhập số nguyên dương (ví dụ: 1, 2, 3...)"
                        />

                        <Button
                            mode="contained"
                            onPress={saveData}
                            style={{ marginTop: 10 }}
                        >
                            Lưu cấu hình
                        </Button>
                    </Modal>
                </Portal>
            </SafeAreaView>
        </PaperProvider>
    );
};

export default App;