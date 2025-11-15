import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StatusBar, Image, SafeAreaView, TouchableOpacity, FlatList, Dimensions, ActivityIndicator } from 'react-native';
import { Title, Paragraph, Button, Surface, useTheme, FAB, IconButton, Appbar, Searchbar, Portal, Modal, Provider as PaperProvider } from 'react-native-paper';
import axios from 'axios';

const LichSuScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [visible, setVisible] = useState(false);
    const windowWidth = Dimensions.get('window').width;
    const theme = useTheme();
    const [historicalEvents, setHistoricalEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    const primaryColor = '#FFD700'; // Màu vàng chủ đạo cho SafeArea
    const darkYellow = '#E6B800'; // Màu vàng đậm
    const lightYellow = '#FFF0B3'; // Màu vàng nhạt
    const complementColor = '#333333'; // Màu tương phản
    const greenColor = 'green';
    const cardColors = ['#FF6B6B', '#4ECDC4', '#FFD166', '#6A0572', '#1A936F'];
    const backgroundColor = '#F5F5F5'; // Màu nền nhẹ nhàng hơn

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('https://gist.githubusercontent.com/huudinh1401/7c8d9d51f25e138f3eda59ddce5a8e0e/raw/lichsu.json');
                processData(response.data);
            } catch (error) {
                console.error('Lỗi khi tải từ API:', error.message);
                setLoading(false);
                alert(`Không thể tải dữ liệu từ API. Lỗi: ${error.message}`);
            }
        };
        const processData = (data) => {
            if (data && data.events && Array.isArray(data.events)) {
                const formattedData = data.events.map((event, index) => ({
                    ...event,
                    color: cardColors[index % cardColors.length],
                    id: index + 1
                }));
                setHistoricalEvents(formattedData);
            } else { console.error('Cấu trúc dữ liệu không đúng:', data); }
            setLoading(false);
        };
        fetchData();
    }, []);

    // Lọc sự kiện theo tìm kiếm
    const removeVietnameseAccent = (str) => {
        if (!str) return '';
        str = str.toLowerCase();
        str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
        str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
        str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
        str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
        str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
        str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
        str = str.replace(/đ/g, 'd');
        // Các ký tự đặc biệt
        str = str.replace(/[^a-z0-9]/g, ' ');
        // Xóa khoảng trắng thừa
        str = str.replace(/\s+/g, ' ');
        str = str.trim();
        return str;
    };

    // Lọc sự kiện theo tìm kiếm (hỗ trợ tiếng Việt có dấu và không dấu)
    const filteredEvents = searchQuery
        ? historicalEvents.filter(event => {
            // Chuyển chuỗi tìm kiếm thành không dấu
            const normalizedQuery = removeVietnameseAccent(searchQuery);

            // Chuyển các chuỗi trong dữ liệu thành không dấu để so sánh
            const normalizedTitle = removeVietnameseAccent(event.title);
            const normalizedYear = removeVietnameseAccent(event.year);
            const normalizedContent = removeVietnameseAccent(event.content);

            // So sánh các chuỗi đã chuẩn hóa
            if (normalizedTitle.includes(normalizedQuery)) return true;
            if (normalizedYear.includes(normalizedQuery)) return true;
            if (normalizedContent.includes(normalizedQuery)) return true;

            // Tìm kiếm trong danh sách nhân vật lịch sử
            if (event.key_figures && event.key_figures.length > 0) {
                for (const figure of event.key_figures) {
                    const normalizedFigure = removeVietnameseAccent(figure);
                    if (normalizedFigure.includes(normalizedQuery)) return true;
                }
            }
            return false;
        })
        : historicalEvents;

    const showEventDetails = (event) => {
        setSelectedEvent(event);
        setVisible(true);
    };
    const hideModal = () => {
        setVisible(false);
    };

    // Render Timeline Item - Thiết kế đơn giản
    const renderTimelineItem = ({ item, index }) => (
        <View style={{ flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 10, alignItems: 'center' }}>
            {/* Phần trái - Năm (đã thu nhỏ) */}
            <View style={{ width: 50, alignItems: 'center' }}><Text style={{ fontSize: 14, fontWeight: 'bold', color: complementColor }}>{item.year}</Text></View>
            {/* Phần giữa - Nút timeline */}
            <View style={{ width: 20, alignItems: 'center' }}>
                {index !== 0 && (<View style={{ width: 2, height: 30, backgroundColor: darkYellow, position: 'absolute', top: -25 }} />)}
                <TouchableOpacity onPress={() => showEventDetails(item)} style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: item.color, borderWidth: 2, borderColor: '#FFF', elevation: 2, zIndex: 2 }} />
                {index !== filteredEvents.length - 1 && (<View style={{ width: 2, height: 30, backgroundColor: darkYellow, position: 'absolute', bottom: -25 }} />)}
            </View>
            {/* Phần phải - Nội dung */}
            <TouchableOpacity
                style={{ flex: 1, backgroundColor: '#FFF', borderRadius: 10, padding: 12, marginLeft: 12, borderLeftWidth: 4, borderLeftColor: item.color, elevation: 2 }}
                onPress={() => showEventDetails(item)}
                activeOpacity={0.7}
            >
                <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 4 }} numberOfLines={2}>{item.title}</Text>
                <Text style={{ fontSize: 13, color: '#666' }} numberOfLines={2}>{item.content}</Text>
            </TouchableOpacity>
        </View>
    );
    return (
        <PaperProvider theme={theme}>
            <SafeAreaView style={{ flex: 1, backgroundColor: primaryColor }}>
                <StatusBar backgroundColor={primaryColor} barStyle="dark-content" translucent={false} />
                <Appbar.Header style={{ backgroundColor: primaryColor, height: 50, marginTop: -40 }}>
                    <Appbar.BackAction onPress={() => navigation.goBack()} color={complementColor} size={24} />
                    <Appbar.Content title="Lịch Sử Việt Nam" titleStyle={{ color: complementColor, fontWeight: 'bold', fontSize: 20, }} />
                    {/* <Appbar.Action icon="information-outline" color={complementColor} size={28} onPress={() => { }} /> */}
                </Appbar.Header>
                {/* Phần nội dung chính - Nền màu nhẹ nhàng */}
                <View style={{ flex: 1, backgroundColor: backgroundColor }}>
                    <Surface style={{ margin: 16, marginTop: 16, marginBottom: 12, borderRadius: 30, backgroundColor: '#FFFFFF', elevation: 2 }}>
                        <Searchbar
                            placeholder="Tìm kiếm sự kiện, nhân vật lịch sử..."
                            onChangeText={setSearchQuery}
                            value={searchQuery}
                            style={{ borderRadius: 28, backgroundColor: '#FFFFFF', borderColor: greenColor, borderWidth: 1, height: 56 }}
                            iconColor={darkYellow}
                            inputStyle={{ fontSize: 16 }}
                        />
                    </Surface>

                    {/* Timeline Header - Đã thiết kế lại */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginTop: 6, marginBottom: 6, paddingVertical: 6 }}>
                        <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: darkYellow, justifyContent: 'center', alignItems: 'center', marginRight: 10 }}>
                            <IconButton icon="timeline-outline" size={16} color="#FFFFFF" style={{ margin: 0 }} />
                        </View>
                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: complementColor }}>Dòng thời gian lịch sử</Text>
                    </View>

                    {/* Loading indicator */}
                    {loading ? (
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <ActivityIndicator size="large" color={darkYellow} />
                            <Text style={{ marginTop: 10, color: complementColor }}>Đang tải dữ liệu lịch sử...</Text>
                        </View>
                    ) : (
                        <FlatList
                            data={filteredEvents}
                            renderItem={renderTimelineItem}
                            keyExtractor={item => item.id.toString()}
                            contentContainerStyle={{ paddingVertical: 12, paddingBottom: 80 }}
                            showsVerticalScrollIndicator={false}
                            ListEmptyComponent={() => (
                                <View style={{ padding: 20, alignItems: 'center' }}>
                                    <Text style={{ fontSize: 16, color: '#666', textAlign: 'center' }}>Không tìm thấy sự kiện lịch sử nào phù hợp với từ khóa tìm kiếm.</Text>
                                </View>
                            )}
                        />
                    )}

                    <Portal>
                        <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={{ backgroundColor: 'white', margin: 5, padding: 0, borderRadius: 15, elevation: 5, height: '90%', }}  >
                            {selectedEvent && (
                                <ScrollView showsVerticalScrollIndicator={true}  >
                                    <View style={{ borderTopLeftRadius: 15, borderTopRightRadius: 15, backgroundColor: selectedEvent.color, padding: 10, alignItems: 'center' }}>
                                        <Text style={{ color: 'white', fontSize: 24, fontWeight: 'bold', textAlign: 'center' }}>{selectedEvent.year}</Text>
                                    </View>

                                    <View style={{ padding: 15, paddingBottom: 30 }}>
                                        <Title style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 15 }}>{selectedEvent.title}</Title>
                                        <Paragraph style={{ fontSize: 16, lineHeight: 24, marginBottom: 20, textAlign: 'justify' }}>{selectedEvent.content}</Paragraph>

                                        {selectedEvent.keyFigures && selectedEvent.keyFigures.length > 0 && (
                                            <View>
                                                <Title style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>Nhân vật lịch sử</Title>
                                                <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 }}>
                                                    {selectedEvent.keyFigures.map((figure, idx) => (
                                                        <View key={idx} style={{ backgroundColor: lightYellow, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, margin: 4 }}  >
                                                            <Text style={{ fontSize: 14, color: complementColor }}>{figure} </Text>
                                                        </View>
                                                    ))}
                                                </View>
                                            </View>
                                        )}
                                        {selectedEvent.locations && selectedEvent.locations.length > 0 && (
                                            <View>
                                                <Title style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>Địa điểm lịch sử</Title>
                                                <View style={{ marginBottom: 20 }}>
                                                    {selectedEvent.locations.map((location, idx) => (
                                                        <View key={idx} style={{ backgroundColor: '#F0F0F0', padding: 10, borderRadius: 10, marginBottom: 5 }}  >
                                                            <Text style={{ fontSize: 14, color: complementColor }}><Text style={{ fontWeight: 'bold' }}>Lịch sử:</Text> {location.historical}</Text>
                                                            <Text style={{ fontSize: 14, color: complementColor }}><Text style={{ fontWeight: 'bold' }}>Hiện đại:</Text> {location.modern}</Text>
                                                        </View>
                                                    ))}
                                                </View>
                                            </View>
                                        )}
                                        <Button mode="contained" onPress={hideModal} style={{ backgroundColor: selectedEvent.color, borderRadius: 10, paddingVertical: 8, marginTop: 10, marginBottom: 5 }} >Đóng</Button>
                                    </View>
                                </ScrollView>
                            )}
                        </Modal>
                    </Portal>
                    {/* Floating Action Button */}
                    <FAB
                        style={{ position: 'absolute', right: 20, bottom: 20, backgroundColor: greenColor }}
                        icon="filter-variant" color="#fff"
                        onPress={() => { }}
                    />
                </View>
            </SafeAreaView>
        </PaperProvider>
    );
}

export default LichSuScreen;