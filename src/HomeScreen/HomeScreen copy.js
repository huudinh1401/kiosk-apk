import React, { useState, useEffect } from 'react';
import {
    View, Text, ScrollView, StatusBar, Image, SafeAreaView, TouchableOpacity
} from 'react-native';
import {
    Card,
    Title,
    Paragraph,
    Button,
    Avatar,
    Surface,
    useTheme,
    FAB,
    IconButton
} from 'react-native-paper';

const HomeScreen = ({ navigation }) => {
    const theme = useTheme();
    const [greeting, setGreeting] = useState('');

    // Màu chủ đạo vàng
    const primaryColor = '#FFD700'; // Màu vàng chủ đạo
    const darkYellow = '#E6B800'; // Màu vàng đậm
    const lightYellow = '#FFF0B3'; // Màu vàng nhạt
    const complementColor = '#333333'; // Màu tương phản

    useEffect(() => {
        Text.defaultProps = { allowFontScaling: false, fontFamily: 'Inter' };

        // Set greeting based on time of day
        const hour = new Date().getHours();
        if (hour < 12) {
            setGreeting('Chào buổi sáng');
        } else if (hour < 18) {
            setGreeting('Chào buổi chiều');
        } else {
            setGreeting('Chào buổi tối');
        }
    }, []);

    const subjects = [
        {
            id: 1,
            name: 'Lịch Sử',
            icon: 'book-open-page-variant',
            color: '#6A0572',
            description: 'Cổ đại, Trung đại, Cận đại',
            screen: 'LichSu'  // Added screen property for navigation
        },
        {
            id: 2,
            name: 'Toán Học',
            icon: 'calculator',
            color: '#FF6B6B',
            description: 'Đại số, Hình học, Giải tích'
        },
        {
            id: 3,
            name: 'Vật Lý',
            icon: 'atom',
            color: '#4ECDC4',
            description: 'Cơ học, Điện học, Quang học'
        },
        {
            id: 4,
            name: 'Hóa Học',
            icon: 'flask',
            color: '#FFD166',
            description: 'Hóa hữu cơ, Hóa vô cơ'
        },
        {
            id: 5,
            name: 'Địa Lý',
            icon: 'earth',
            color: '#1A936F',
            description: 'Tự nhiên, Nhân văn, Môi trường'
        }
    ];

    const popularCourses = [
        {
            id: 1,
            title: 'Giải tích nâng cao',
            subject: 'Toán Học',
            progress: 45,
            imageUrl: 'https://placehold.co/600x400/4287f5/ffffff?text=Toán+Học'
        },
        {
            id: 2,
            title: 'Vật lý hiện đại',
            subject: 'Vật Lý',
            progress: 30,
            imageUrl: 'https://placehold.co/600x400/42f59e/ffffff?text=Vật+Lý'
        }
    ];

    // Function to handle subject icon press
    const handleSubjectPress = (subject) => {
        if (subject.screen) {
            navigation.navigate(subject.screen);
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: primaryColor }}>
            <StatusBar backgroundColor={primaryColor} barStyle="dark-content" translucent={false} />

            {/* Header Section */}
            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: 20,
                paddingTop: 20,
                paddingBottom: 10,
                backgroundColor: primaryColor
            }}>
                <View>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: complementColor, fontFamily: 'Inter-Bold' }}>Vina Study</Text>
                    <Text style={{ fontSize: 14, color: complementColor, fontFamily: 'Inter-Regular' }}>{greeting}</Text>
                </View>
                <Avatar.Image
                    size={50}
                    source={require('../assets/images/logos/logoapp.jpg')}
                    style={{ backgroundColor: darkYellow }}
                />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                style={{ backgroundColor: '#f5f5f5' }}
            >
                {/* Search Bar */}
                <Surface style={{
                    margin: 20,
                    marginTop: 10,
                    marginBottom: 20,
                    borderRadius: 30,
                    elevation: 2,
                    backgroundColor: '#FFFFFF'
                }}>
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingVertical: 0,
                        borderRadius: 30,
                        borderColor: 'green',
                        borderWidth: 1,
                        overflow: 'hidden'
                    }}>
                        <IconButton icon="magnify" size={24} color={darkYellow} />
                        <Text style={{ flex: 1, fontSize: 14, color: '#999' }}>Tìm kiếm môn học hoặc khóa học</Text>
                    </View>
                </Surface>

                {/* Subject Categories */}
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingHorizontal: 20,
                    marginTop: 10
                }}>
                    <Title style={{ fontSize: 18, fontWeight: 'bold', fontFamily: 'Inter-SemiBold', color: complementColor }}>Danh Mục Môn Học</Title>
                    <Button uppercase={false} color={darkYellow}>Xem tất cả</Button>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 10 }}
                >
                    {subjects.map((subject) => (
                        <TouchableOpacity
                            key={subject.id}
                            onPress={() => handleSubjectPress(subject)}
                            activeOpacity={0.7}
                        >
                            <Surface style={{
                                marginHorizontal: 8,
                                borderRadius: 15,
                                elevation: 3,
                                backgroundColor: '#FFFFFF'
                            }}>
                                {/* Bọc nội dung bên trong một View riêng để tránh lỗi overflow */}
                                <View style={{
                                    width: 120,
                                    padding: 15,
                                    borderRadius: 15,
                                    alignItems: 'center',
                                    borderColor: 'green',
                                    borderWidth: 1,
                                    overflow: 'hidden'
                                }}>
                                    <View style={{
                                        width: 60,
                                        height: 60,
                                        borderRadius: 30,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        marginBottom: 10,
                                        backgroundColor: subject.color
                                    }}>
                                        <Avatar.Icon
                                            icon={subject.icon}
                                            size={40}
                                            color="#fff"
                                            style={{ backgroundColor: 'transparent' }}
                                        />
                                    </View>
                                    <Text style={{
                                        fontSize: 14,
                                        fontWeight: '600',
                                        textAlign: 'center',
                                        marginBottom: 5,
                                        fontFamily: 'Inter-SemiBold'
                                    }}>{subject.name}</Text>
                                    <Text style={{
                                        fontSize: 10,
                                        color: '#888',
                                        textAlign: 'center',
                                        fontFamily: 'Inter-Regular'
                                    }}>{subject.description}</Text>
                                </View>
                            </Surface>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Continue Learning */}
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingHorizontal: 20,
                    marginTop: 10
                }}>
                    <Title style={{
                        fontSize: 18,
                        fontWeight: 'bold',
                        fontFamily: 'Inter-SemiBold',
                        color: complementColor
                    }}>Tiếp Tục Học</Title>
                    <Button uppercase={false} color={darkYellow}>Xem tất cả</Button>
                </View>

                {popularCourses.map((course) => (
                    <View key={course.id} style={{
                        marginHorizontal: 20,
                        marginBottom: 20,
                        borderRadius: 15,
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 4,
                        elevation: 3
                    }}>
                        <Card style={{
                            borderRadius: 15,
                            borderColor: lightYellow,
                            borderWidth: 1
                        }}>
                            <Card.Cover source={{ uri: course.imageUrl }} style={{ height: 120, borderTopLeftRadius: 15, borderTopRightRadius: 15 }} />
                            <Card.Content>
                                <Title style={{
                                    fontSize: 16,
                                    fontWeight: 'bold',
                                    marginTop: 5,
                                    fontFamily: 'Inter-Bold'
                                }}>{course.title}</Title>
                                <Paragraph style={{
                                    fontSize: 12,
                                    color: '#666',
                                    fontFamily: 'Inter-Regular'
                                }}>{course.subject}</Paragraph>
                                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                                    <View style={{
                                        flex: 1,
                                        height: 6,
                                        backgroundColor: '#e0e0e0',
                                        borderRadius: 3,
                                        marginRight: 10
                                    }}>
                                        <View style={{
                                            height: '100%',
                                            width: `${course.progress}%`,
                                            borderRadius: 3,
                                            backgroundColor: darkYellow
                                        }} />
                                    </View>
                                    <Text style={{ fontSize: 12, color: '#666', fontFamily: 'Inter-Regular' }}>{course.progress}%</Text>
                                </View>
                            </Card.Content>
                            <Card.Actions style={{ justifyContent: 'space-between', paddingHorizontal: 15 }}>
                                <Button
                                    icon="play-circle"
                                    mode="contained"
                                    onPress={() => { }}
                                    style={{ backgroundColor: 'green' }}
                                >
                                    Tiếp tục
                                </Button>
                                <IconButton
                                    icon="bookmark-outline"
                                    size={24}
                                    color={darkYellow}
                                />
                            </Card.Actions>
                        </Card>
                    </View>
                ))}

                {/* Empty Space for FAB */}
                <View style={{ height: 80 }} />
            </ScrollView>

            {/* Floating Action Button */}
            {/* <FAB
                style={{
                    position: 'absolute',
                    right: 20,
                    bottom: 20,
                    backgroundColor: darkYellow
                }}
                icon="plus"
                color="#fff"
                onPress={() => { }}
            /> */}
        </SafeAreaView>
    );
}

export default HomeScreen;