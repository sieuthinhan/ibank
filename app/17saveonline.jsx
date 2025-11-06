import { Stack } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import Saveonlinemain from "../components/saveonline/1saveonlinemain";
import Add from "../components/saveonline/2add";
import Card from "../components/saveonline/3card";
import Success from "../components/saveonline/4success";
import Management from "../components/saveonline/5management";

const { width, height } = Dimensions.get('window');

export default function Saveonline({ clickinternetbill, clickmobilebill, clickwaterbill, clickelectricbill, clickpaymenthistory, time, clicksetting, clickexchange, clicklanguage, clickexchangerate, clickhome, clickmessage, clickbranch, clickinterestrate }) {

    const [cardselected, setcardselected] = useState("")

    const [main, setmain] = useState(true)
    const [add, setadd] = useState(false)
    const [card, setcard] = useState(false)
    const [success, setsuccess] = useState(false)
    const [management, setmanagement] = useState(false)

    const clickmain = () => {
        setmain(true)
        setadd(false)
        setsuccess(false)
        setmanagement(false)
    }
    const clickadd = () => {
        setmain(false)
        setadd(true)
        setcard(false)
    }
    const clickcard = () => {
        setadd(false)
        setcard(true)
    }
    const clicksuccess = () => {
        setadd(false)
        setsuccess(true)
    }
    const clickmanagement = () => {
        setmanagement(true)
        setmain(false)
    }

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                <View style={styles.signin}>
                    <View style={styles.signin1}>
                        <Text style={{ color: "black", fontSize: 15 }}>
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

                    {main && (
                        <Saveonlinemain
                            clickadd={clickadd}
                            clickhome={clickhome}
                            clickmanagement={clickmanagement}
                        />
                    )}
                    {add && (
                        <Add
                            clickmain={clickmain}
                            clickcard={clickcard}
                            cardselected={cardselected}
                            setcardselected={setcardselected}
                            clicksuccess={clicksuccess}
                        />
                    )}
                    {card && (
                        <Card
                            clickadd={clickadd}
                            setcardselected={setcardselected}
                        />
                    )}
                    {success && (
                        <Success
                            clickmain={clickmain}
                        />
                    )}
                    {management && (
                        <Management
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
