import React, { useState, useEffect } from 'react';
import { SafeAreaView, StatusBar, View, Text, Alert, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { Modal, Portal, TextInput, Button, Provider as PaperProvider } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DEFAULT_IP = '192.168.1.172';
const IP_STORAGE_KEY = 'saved_ip_address';

const App = () => {
    const [ipAddress, setIpAddress] = useState('');
    const [inputIp, setInputIp] = useState(DEFAULT_IP);
    const [showModal, setShowModal] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Đọc IP từ bộ nhớ khi app khởi động
    useEffect(() => {
        loadSavedIp();
    }, []);

    const loadSavedIp = async () => {
        try {
            const savedIp = await AsyncStorage.getItem(IP_STORAGE_KEY);
            if (savedIp) {
                setIpAddress(savedIp);
                setIsLoading(false);
            } else {
                // Không có IP đã lưu, hiển thị modal
                setShowModal(true);
                setIsLoading(false);
            }
        } catch (error) {
            console.error('Lỗi khi đọc IP từ bộ nhớ:', error);
            // Nếu có lỗi, hiển thị modal để người dùng nhập lại
            setShowModal(true);
            setIsLoading(false);
        }
    };

    const saveIpAddress = async (ip: string) => {
        try {
            await AsyncStorage.setItem(IP_STORAGE_KEY, ip);
            setIpAddress(ip);
            setShowModal(false);
        } catch (error) {
            console.error('Lỗi khi lưu IP:', error);
            Alert.alert('Lỗi', 'Không thể lưu địa chỉ IP. Vui lòng thử lại.');
        }
    };

    const handleConfirmIp = () => {
        if (inputIp.trim()) {
            saveIpAddress(inputIp.trim());
        } else {
            Alert.alert('Thông báo', 'Vui lòng nhập địa chỉ IP hợp lệ.');
        }
    };

    if (isLoading) {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="dark-content" />
                <View style={styles.loadingContainer}>
                    <Text>Đang tải...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <PaperProvider>
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="dark-content" />

                {ipAddress && !showModal && (
                    <WebView
                        source={{ uri: `http://${ipAddress}:5173/display-tv.html` }}
                        startInLoadingState
                        javaScriptEnabled
                        domStorageEnabled
                    />
                )}

                <Portal>
                    <Modal
                        visible={showModal}
                        dismissable={false}
                        contentContainerStyle={styles.modalContainer}
                    >
                        <Text style={styles.modalTitle}>Cấu hình địa chỉ IP</Text>
                        <Text style={styles.modalDescription}>
                            Vui lòng nhập địa chỉ IP của server để kết nối:
                        </Text>

                        <TextInput
                            label="Địa chỉ IP"
                            value={inputIp}
                            onChangeText={setInputIp}
                            mode="outlined"
                            style={styles.textInput}
                            placeholder="Ví dụ: 192.168.1.172"
                            keyboardType="numeric"
                            autoFocus={true}
                            selectTextOnFocus={true}
                            returnKeyType="done"
                            onSubmitEditing={handleConfirmIp}
                        />

                        <Button
                            mode="contained"
                            onPress={handleConfirmIp}
                            style={styles.confirmButton}
                        >
                            Xác nhận
                        </Button>
                    </Modal>
                </Portal>
            </SafeAreaView>
        </PaperProvider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        backgroundColor: 'white',
        padding: 20,
        margin: 20,
        borderRadius: 8,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    modalDescription: {
        fontSize: 14,
        marginBottom: 20,
        textAlign: 'center',
        color: '#666',
    },
    textInput: {
        marginBottom: 20,
    },
    confirmButton: {
        marginTop: 10,
    },
});

export default App;