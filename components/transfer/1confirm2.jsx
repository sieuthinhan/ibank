import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Otp from "../transfer/2otp";
import Fingerprint from "./3fingerprint";
import Faceid from "./4faceid";
import Confirmsuccess from "./5confirmsuccess";

const { width, height } = Dimensions.get('window');

export default function Confirm2({ bankselected, clicktransfer, cardselected, tobene, cardnumber, amount, content }) {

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

    const confirmbankdata = [
        { id: "1", title: "From", value: cardselected },
        { id: "2", title: "To", value: tobene },
        { id: "3", title: "Beneficiary bank", value: bankselected },
        { id: "4", title: "Card number", value: cardnumber },
        { id: "5", title: "Transaction fee", value: "10$" },
        { id: "6", title: "Content", value: content },
        { id: "7", title: "Amount", value: "$" + amount },
    ];

    const [otp, setotp] = useState("");
    const [finger, setfinger] = useState(true);
    const [fingerprint, setfingerprint] = useState(false);
    const clickfinger = () => {
        setfingerprint(true)
        setfinger(false)
    }
    const [touch, settouch] = useState(false);
    const clicktouch = () => {
        settouch(true)
    }

    const [face, setface] = useState(false);
    const faceid = () => {
        setface(true)
        setfingerprint(false)
    }
    const [see, setsee] = useState(false);
    const seeface = () => {
        setsee(true)
    }
    const [confirmsuccess, setconfirmsuccess] = useState(false);
    const clickconfirm = () => {
        setconfirmsuccess(true)
        setface(false)
    }

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                <View style={styles.signin}>
                    <View style={{ width: "100%" }}>
                        <View style={styles.signin1}>
                            <Text style={{ color: "black", fontSize: 15, }}>
                                {time}
                            </Text>
                            <View style={{ gap: 2, flexDirection: "row" }}>
                                <Image
                                    source={require("../../assets/mobilesignalblack.png")}
                                    style={{ width: 17, height: 11 }}
                                />
                                <Image
                                    source={require("../../assets/wifiblack.png")}
                                    style={{ width: 15, height: 11 }}
                                />
                                <Image
                                    source={require("../../assets/batteryblack.png")}
                                    style={{ width: 24, height: 11 }}
                                />
                            </View>
                        </View>

                        <TouchableOpacity
                            activeOpacity={0.6}
                            onPress={clicktransfer}
                        >
                            <View style={styles.signin2}>
                                <Image
                                    source={require("../../assets/backblack.png")}
                                    style={{ width: 30, height: 30 }}
                                />
                                <Text style={{ fontWeight: "bold", fontSize: 20, color: "black" }}>
                                    Confirm
                                </Text>
                            </View>
                        </TouchableOpacity>

                        {!confirmsuccess && (
                            <>
                                <Text style={{ marginTop: 10, marginLeft: 20, color: "#989898", fontSize: 12, fontWeight: "bold" }}>Confirm transaction information</Text>

                                <FlatList
                                    style={{ width: "100%", paddingHorizontal: 20 }}
                                    data={confirmbankdata}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => (
                                        <View
                                            style={{ width: "100%", gap: 5, marginBottom: 10 }}
                                        >
                                            <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold" }}>
                                                {item.title}
                                            </Text>
                                            <View style={{ borderColor: "#989898", borderWidth: 1, borderRadius: 15, padding: 10 }}>
                                                <Text style={{ color: "#343434", fontSize: 14, fontWeight: "bold" }}>
                                                    {item.value}
                                                </Text>
                                            </View>
                                        </View>
                                    )}
                                />

                                {finger && (
                                    <Otp
                                        otp={otp}
                                        setotp={setotp}
                                        clickfinger={clickfinger}
                                    />
                                )}

                                {fingerprint && (
                                    <Fingerprint
                                        clicktouch={clicktouch}
                                        touch={touch}
                                        faceid={faceid}
                                    />
                                )}

                                {face && (
                                    <Faceid
                                        seeface={seeface}
                                        see={see}
                                        clickconfirm={clickconfirm}
                                    />
                                )}
                            </>
                        )}

                        {confirmsuccess && (
                            <Confirmsuccess
                                tobene={tobene}
                                amount={amount}
                                clicktransfer={clicktransfer}
                            />
                        )}
                    </View>
                </View >
                <View style={{
                    backgroundColor: "#CACACA",
                    width: 134,
                    height: 5,
                    position: "absolute",
                    bottom: 5,
                    left: "40%",
                    borderRadius: 100,
                }}
                ></View>
            </View >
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
        backgroundColor: '#fbfafaff',
        overflowY: "scroll",
    },
    signin1: {
        justifyContent: "space-between",
        paddingVertical: 10,
        paddingRight: 20,
        paddingLeft: 20,
        flexDirection: "row",
    },
    signin2: {
        padding: 15,
        paddingBottom: 0,
        flexDirection: "row",
        gap: 15,
    },
    signin3: {
        padding: 20,
        backgroundColor: "white",
        width: "90%",
        height: 400,
        borderRadius: 30,
        shadowColor: "#3629B7",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 15,
        elevation: 8,
        gap: 10,
    },
    card: {
        width: "100%",
        flexDirection: "row",
        padding: 5,
        margin: 5,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
        borderBottomColor: "#ECEBEB",
        borderBottomWidth: 1,
        justifyContent: "space-between"
    },
    value: {
        fontSize: 16,
        color: "#343434",
        fontWeight: "semibold",
    },
    as: {
        fontSize: 16,
        color: "#343434",
        fontWeight: "semibold",
    },

});
