import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const data = [
    { id: '1', title: 'Account and Card', image: require("../assets/wallet.png") },
    { id: '2', title: "Transfer", image: require("../assets/transfer.png") },
    { id: '3', title: 'Withdraw', image: require("../assets/withdraw.png") },
    { id: '4', title: 'Mobile prepaid', image: require("../assets/mobilebanking.png") },
    { id: '5', title: 'Pay the bill', image: require("../assets/bill.png") },
    { id: '6', title: 'Save online', image: require("../assets/save.png") },
    { id: '7', title: 'Credit card', image: require("../assets/creditcard.png") },
    { id: '8', title: 'Transaction report', image: require("../assets/file.png") },
    { id: '9', title: 'Beneficiary', image: require("../assets/contact.png") },
];

export default function Setting({ clickhome, clicktransfer, clicklanguage, clicksearch, clickmessage, handleselect, select, sethome }) {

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
                        <Text style={{ color: "white", fontSize: 15, }}>
                            {time}
                        </Text>
                        <View style={{ gap: 2, flexDirection: "row" }}>
                            <Image
                                source={require("../assets/mobilesignalwhite.png")}
                                style={{ width: 17, height: 11 }}
                            />
                            <Image
                                source={require("../assets/wifiwhite.png")}
                                style={{ width: 15, height: 11 }}
                            />
                            <Image
                                source={require("../assets/batterywhite.png")}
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
                                source={require("../assets/backwhite.png")}
                                style={{ width: 30, height: 30 }}
                            />
                        </TouchableOpacity>

                        <Text style={{ fontWeight: "bold", fontSize: 20, color: "white" }}>
                            Setting
                        </Text>
                    </View>

                    <View style={styles.signin3}>
                        <Image
                            source={require("../assets/avatar.png")}
                            style={{ width: 100, height: 100, borderRadius: "50%", position: "absolute", top: "-8%" }}
                        />

                        <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold", marginTop: 40 }}>Push Puttichai</Text>

                        <View style={{ width: "100%", gap: 10, marginTop: 20, paddingHorizontal: 10 }}>
                            <TouchableOpacity
                                activeOpacity={0.6}
                                style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: 10, borderBottomColor: "#ECECEC", borderBottomWidth: 1 }}
                            >
                                <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Password</Text>

                                <Image
                                    source={require("../assets/right.png")}
                                    style={{ width: 16, height: 16 }}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: 10, borderBottomColor: "#ECECEC", borderBottomWidth: 1 }}
                            >
                                <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Touch ID</Text>

                                <Image
                                    source={require("../assets/right.png")}
                                    style={{ width: 16, height: 16 }}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: 10, borderBottomColor: "#ECECEC", borderBottomWidth: 1 }}
                                onPress={clicklanguage}
                            >
                                <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Languages</Text>

                                <Image
                                    source={require("../assets/right.png")}
                                    style={{ width: 16, height: 16 }}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: 10, borderBottomColor: "#ECECEC", borderBottomWidth: 1 }}
                            >
                                <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>App information</Text>

                                <Image
                                    source={require("../assets/right.png")}
                                    style={{ width: 16, height: 16 }}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: 10, borderBottomColor: "#ECECEC", borderBottomWidth: 1 }}
                            >
                                <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Customer care</Text>

                                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>19008989</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={{ backgroundColor: "white", paddingVertical: 10, gap: 10, paddingHorizontal: 20, width: "100%", alignItems: "center", position: "absolute", bottom: 0 }}>
                        <View style={{ width: "100%", flexDirection: "row", gap: 40, justifyContent: "center" }}>
                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={clickhome}
                            >
                                <Image
                                    source={require("../assets/home.png")}
                                    style={{ width: 20, height: 20 }}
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
                                onPress={clickmessage}
                            >
                                <Image
                                    source={require("../assets/mail.png")}
                                    style={{ width: 24, height: 24 }}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                            >
                                <View style={{ borderRadius: 20, flexDirection: "row", alignItems: "center", paddingVertical: 5, paddingHorizontal: 15, gap: 5, backgroundColor: "#3629B7" }}>
                                    <Image
                                        source={require("../assets/setting.png")}
                                        style={{ width: 24, height: 24 }}
                                    />

                                    <Text style={{ color: "#FFFFFF", fontSize: 12 }}>Setting</Text>
                                </View>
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
        backgroundColor: '#3629B7',
    },
    signin1: {
        justifyContent: "space-between",
        paddingVertical: 10,
        paddingRight: 20,
        paddingLeft: 20,
        flexDirection: "row",
    },
    signin2: {
        padding: 20,
        paddingBottom: 0,
        paddingTop: 10,
        flexDirection: "row",
        gap: 15,
        alignItems: "center",
    },
    signin3: {
        padding: 20,
        flex: 1,
        backgroundColor: "#f7f5f5ff",
        marginTop: 60,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        alignItems: "center",
    },

    card: {
        width: 85,
        height: 90,
        flexDirection: "column",
        gap: 10,
        padding: 10,
        margin: 5,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: "center",
        elevation: 3,
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },

    image: {
        width: 28,
        height: 28,
    },

    title: {
        fontSize: 12,
        textAlign: "center",
    },

});
