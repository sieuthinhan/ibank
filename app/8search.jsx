import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Search({ clicksetting, clickexchange, clicklanguage, clickexchangerate, clickhome, clickmessage, clickbranch, clickinterestrate }) {

    function getCurrentTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        return `${hours}:${minutes}`;
    }
    const [time, setTime] = useState(getCurrentTime());

    useEffect(() => {
        setInterval(() => {
            setTime(getCurrentTime());
        }, 1000);
    }, []);

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                <View style={styles.signin}>
                    <View style={styles.signin1}>
                        <Text style={{ color: "black", fontSize: 15, }}>
                            {time}
                        </Text>
                        <View style={{ gap: 2, flexDirection: "row" }}>
                            <Image
                                source={require("../assets/mobilesignalblack.png")}
                                style={{ width: 17, height: 11 }}
                            />
                            <Image
                                source={require("../assets/wifiblack.png")}
                                style={{ width: 15, height: 11 }}
                            />
                            <Image
                                source={require("../assets/batteryblack.png")}
                                style={{ width: 24, height: 11 }}
                            />
                        </View>
                    </View>

                    <View style={styles.signin2}>
                        <TouchableOpacity
                            activeOpacity={0.6}
                            onPress={clickhome}
                        >
                            <Image
                                source={require("../assets/backblack.png")}
                                style={{ width: 30, height: 30 }}
                            />
                        </TouchableOpacity>

                        <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                            Search
                        </Text>
                    </View>

                    <View style={styles.signin3}>
                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                            onPress={clickbranch}
                        >
                            <View style={styles.grid}>
                                <View style={{ gap: 10 }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Branch</Text>
                                    <Text style={{ color: "#979797", fontSize: 12 }}>Search for branch</Text>
                                </View>

                                <Image
                                    source={require("../assets/branch.png")}
                                    style={{ width: 100, height: 78 }}
                                />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                            onPress={clickinterestrate}
                        >
                            <View style={styles.grid}>
                                <View style={{ gap: 10 }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Interest rate</Text>
                                    <Text style={{ color: "#979797", fontSize: 12 }}>Search for interest rate</Text>
                                </View>

                                <Image
                                    source={require("../assets/interest.png")}
                                    style={{ width: 100, height: 78 }}
                                />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                            onPress={clickexchangerate}
                        >
                            <View style={styles.grid}>
                                <View style={{ gap: 10 }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Exchange rate</Text>
                                    <Text style={{ color: "#979797", fontSize: 12 }}>Search for exchange rate</Text>
                                </View>

                                <Image
                                    source={require("../assets/exchangerate.png")}
                                    style={{ width: 100, height: 78 }}
                                />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                            onPress={clickexchange}
                        >
                            <View style={styles.grid}>
                                <View style={{ gap: 10 }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Exchange</Text>
                                    <Text style={{ color: "#979797", fontSize: 12 }}>Exchange amount of money</Text>
                                </View>

                                <Image
                                    source={require("../assets/exchange.png")}
                                    style={{ width: 100, height: 78 }}
                                />
                            </View>
                        </TouchableOpacity>
                    </View>

                    <View style={{ backgroundColor: "white", paddingVertical: 10, gap: 10, paddingHorizontal: 20, width: "100%", alignItems: "center", position: "absolute", bottom: 0 }}>
                        <View style={{ width: "100%", flexDirection: "row", gap: 40, justifyContent: "center" }}>
                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={clickhome}
                            >
                                <Image
                                    source={require("../assets/home.png")}
                                    style={{ width: 24, height: 24 }}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                            >
                                <View style={{ borderRadius: 20, flexDirection: "row", alignItems: "center", paddingVertical: 5, paddingHorizontal: 15, gap: 5, backgroundColor: "#3629B7" }}>
                                    <Image
                                        source={require("../assets/search.png")}
                                        style={{ width: 24, height: 24 }}
                                    />

                                    <Text style={{ color: "#FFFFFF", fontSize: 12 }}>Search</Text>
                                </View>
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={clickmessage}
                            >
                                <Image
                                    source={require("../assets/mail.png")}
                                    style={{ width: 24, height: 24 }}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={clicksetting}
                            >
                                <Image
                                    source={require("../assets/setting.png")}
                                    style={{ width: 24, height: 24 }}
                                />
                            </TouchableOpacity>
                        </View>

                        <View style={{
                            backgroundColor: "#CACACA",
                            width: 134,
                            height: 5,
                            marginTop: 10,
                        }}
                        />
                    </View>

                </View>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'black',
    },
    signin: {
        width: width * 0.5,
        height: height * 1,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
    },
    signin1: {
        width: "100%",
        justifyContent: "space-between",
        paddingVertical: 10,
        paddingRight: 20,
        paddingLeft: 20,
        flexDirection: "row",
    },
    signin2: {
        alignSelf: "flex-start",
        padding: 15,
        paddingBottom: 0,
        flexDirection: "row",
        gap: 15,
    },
    signin3: {
        padding: 20,
        backgroundColor: "white",
        marginTop: 10,
        width: "100%",
        alignItems: "center",
        gap: 10,
    },
    grid: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 10,
        shadowColor: "#3629B7",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 15,
        elevation: 8,
    }

});
