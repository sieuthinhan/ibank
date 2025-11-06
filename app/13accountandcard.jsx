import { Stack } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Account from "../components/accountandcard/1account";
import Card from "../components/accountandcard/2card";

const { width, height } = Dimensions.get('window');

export default function Accountandcard({ clickcarddetail, setcarddetail, clickhome, password, setpassword, newpass, setnewpass, confirm, setconfirm, time, clicksetting }) {

    const [account, setaccount] = useState(true);
    const [card, setcard] = useState(false);

    const clickaccount = () => {
        setaccount(true)
        setcard(false)
    }
    const clickcard = () => {
        setaccount(false)
        setcard(true)
    }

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
                            Account and card
                        </Text>
                    </View>

                    <View style={{ paddingHorizontal: 30, marginTop: 20, flexDirection: "row", justifyContent: "space-between" }}>
                        <TouchableOpacity
                            activeOpacity={0.6}
                            onPress={clickaccount}
                            style={{ backgroundColor: account ? "#3629B7" : "#F2F1F9", borderRadius: 15, padding: 10, width: 155, alignItems: "center" }}
                        >
                            <Text style={{ color: account ? "#FFFFFF" : "#343434", fontSize: 16, fontWeight: "semibold" }}>
                                Account
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            activeOpacity={0.6}
                            onPress={clickcard}
                            style={{ backgroundColor: card ? "#3629B7" : "#F2F1F9", borderRadius: 15, padding: 10, width: 155, alignItems: "center" }}
                        >
                            <Text style={{ color: card ? "#FFFFFF" : "#343434", fontSize: 16, fontWeight: "semibold" }}>
                                Card
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {account && (
                        <Account/>
                    )}

                    {card && (
                        <Card
                            clickcarddetail={clickcarddetail}
                        />
                    )}

                    <View style={{
                        backgroundColor: "#CACACA",
                        width: 134,
                        height: 5,
                        position: "absolute",
                        bottom: 5,
                        left: "35%",
                        borderRadius: 100,
                    }}
                    ></View>

                </View>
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
        backgroundColor: '#FFFFFF',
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
        gap: 20,
        overflowY: "scroll",
    },

});
