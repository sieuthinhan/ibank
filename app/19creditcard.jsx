import { Stack } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import Main from "../components/creditcard/1main";
import Pay from "../components/creditcard/2pay";
import Success from "../components/creditcard/3success";

const { width, height } = Dimensions.get('window');

export default function Creditcard({ clickhome, time, clicksetting, clicktransfer, clicklanguage, clicksearch, clickmessage, handleselect, select, sethome }) {

    const [main, setmain] = useState(true)
    const [pay, setpay] = useState(false)
    const [success, setsuccess] = useState(false)

    const clickmain = () => {
        setmain(true)
        setpay(false)
        setsuccess(false)
    }
    const clickpay = () => {
        setpay(true)
        setmain(false)
    }
    const clicksuccess = () => {
        setsuccess(true)
        setpay(false)
    }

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

                    {main && (
                        <Main
                            clickpay={clickpay}
                            clickhome={clickhome}
                        />
                    )}
                    {pay && (
                        <Pay
                            time={time}
                            clickmain={clickmain}
                            clicksuccess={clicksuccess}
                        />
                    )}
                    {success && (
                        <Success
                            time={time}
                            clickmain={clickmain}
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
        paddingTop: 5,
        flexDirection: "row",
        gap: 15,
        alignItems: "center",
        justifyContent: "space-between",
    },
    signin3: {
        padding: 20,
        flex: 1,
        backgroundColor: "#f7f5f5ff",
        marginTop: 90,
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
