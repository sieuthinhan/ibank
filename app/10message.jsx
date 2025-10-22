import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Message({ clicksetting, clickboa, clicklanguage, clickexchangerate, clickhome, clicksearch, clickbranch, clickinterestrate }) {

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
                            onPress={clickboa}
                        >
                            <View style={styles.grid}>
                                <View style={{ width: 40, height: 40, backgroundColor: "#3629B7", borderRadius: 10, alignItems: "center", justifyContent: "center" }}>
                                    <Image
                                        source={require("../assets/bankwhite.png")}
                                        style={{ width: 20, height: 20 }}
                                    />
                                </View>

                                <View>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Bank of America</Text>
                                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Bank of America : 256486 is the au...</Text>
                                </View>

                                <Text
                                    style={{
                                        position: "absolute",
                                        color: "#989898",
                                        fontSize: 12,
                                        fontWeight: "semibold",
                                        top: 10,
                                        right: 20,
                                    }}
                                >Today</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                        >
                            <View style={styles.grid}>
                                <View style={{ width: 40, height: 40, backgroundColor: "#FF4267", borderRadius: 10, alignItems: "center", justifyContent: "center" }}>
                                    <Image
                                        source={require("../assets/personwhite.png")}
                                        style={{ width: 20, height: 20 }}
                                    />
                                </View>

                                <View>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Account</Text>
                                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Your account is limited. Please foll...</Text>
                                </View>

                                <Text
                                    style={{
                                        position: "absolute",
                                        color: "#989898",
                                        fontSize: 12,
                                        fontWeight: "semibold",
                                        top: 10,
                                        right: 20,
                                    }}
                                >12/10</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                        >
                            <View style={styles.grid}>
                                <View style={{ width: 40, height: 40, backgroundColor: "#0890FE", borderRadius: 10, alignItems: "center", justifyContent: "center" }}>
                                    <Image
                                        source={require("../assets/notify.png")}
                                        style={{ width: 20, height: 20 }}
                                    />
                                </View>

                                <View>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Alert</Text>
                                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Your statement is ready for you to...</Text>
                                </View>

                                <Text
                                    style={{
                                        position: "absolute",
                                        color: "#989898",
                                        fontSize: 12,
                                        fontWeight: "semibold",
                                        top: 10,
                                        right: 20,
                                    }}
                                >11/10</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                        >
                            <View style={styles.grid}>
                                <View style={{ width: 40, height: 40, backgroundColor: "#FFAF2A", borderRadius: 10, alignItems: "center", justifyContent: "center" }}>
                                    <Image
                                        source={require("../assets/paypal.png")}
                                        style={{ width: 20, height: 20 }}
                                    />
                                </View>

                                <View>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Paypal</Text>
                                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Your account has been locked. Ple...</Text>
                                </View>

                                <Text
                                    style={{
                                        position: "absolute",
                                        color: "#989898",
                                        fontSize: 12,
                                        fontWeight: "semibold",
                                        top: 10,
                                        right: 20,
                                    }}
                                >10/11</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                        >
                            <View style={styles.grid}>
                                <View style={{ width: 40, height: 40, backgroundColor: "#3629B7", borderRadius: 10, alignItems: "center", justifyContent: "center" }}>
                                    <Image
                                        source={require("../assets/withdrawwhite.png")}
                                        style={{ width: 20, height: 20 }}
                                    />
                                </View>

                                <View>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Withdraw</Text>
                                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Dear customer, 2987456 is your co...</Text>
                                </View>

                                <Text
                                    style={{
                                        position: "absolute",
                                        color: "#989898",
                                        fontSize: 12,
                                        fontWeight: "semibold",
                                        top: 10,
                                        right: 20,
                                    }}
                                >10/12</Text>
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
                                onPress={clicksearch}
                            >
                                <Image
                                    source={require("../assets/search.png")}
                                    style={{ width: 24, height: 24 }}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                            >
                                <View style={{ borderRadius: 20, flexDirection: "row", alignItems: "center", paddingVertical: 5, paddingHorizontal: 15, gap: 5, backgroundColor: "#3629B7" }}>
                                    <Image
                                        source={require("../assets/mail.png")}
                                        style={{ width: 24, height: 24 }}
                                    />

                                    <Text style={{ color: "#FFFFFF", fontSize: 12 }}>Message</Text>
                                </View>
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
        gap: 30,
    },
    grid: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        padding: 10,
        shadowColor: "#3629B7",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 15,
        elevation: 8,
    }

});
