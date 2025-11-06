import { Stack } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import Main from "../paythebill//10main";
import Payment from "./electric/1payment";
import Checkbill from "./electric/2checkbill";
import Bill from "./electric/3bill";
import Success from "./electric/4success";

const { width, height } = Dimensions.get('window');

export default function Paymenthistory({ clickpaymenthistory, clickpaythebill, clickpayinternetbill, clickinternetpayment, select, handleselect, clickinternetbill, clickmobilebill, clickwaterbill, clickelectricbill, electricbill, waterbill, mobilebill, internetbill, time, clicksetting, clickexchange, clicklanguage, clickexchangerate, clickhome, clickmessage, clickbranch, clickinterestrate }) {

    const electricdata = [
        { id: '1', month: 'October', date: "30/10/2019", status: "Unsuccessfully", amount: "$480" },
        { id: '2', month: 'September', date: "30/09/2019", status: "Successfully", amount: "$480" },
        { id: '3', month: 'August', date: "30/08/2019", status: "Successfully", amount: "$480" },
        { id: '4', month: 'July', date: "30/07/2019", status: "Successfully", amount: "$480" },
        { id: '5', month: 'June', date: "30/06/2019", status: "Successfully", amount: "$480" },
        { id: '6', month: 'May', date: "30/05/2019", status: "Successfully", amount: "$480" },
    ];
    const internetdata = [
        { id: '1', month: 'October', date: "30/10/2019", status: "Unsuccessfully", amount: "$50", company: "Capi Telecom" },
        { id: '2', month: 'September', date: "30/09/2019", status: "Successfully", amount: "$50", company: "Capi Telecom" },
        { id: '3', month: 'August', date: "30/08/2019", status: "Successfully", amount: "$50", company: "Capi Telecom" },
        { id: '4', month: 'July', date: "30/07/2019", status: "Successfully", amount: "$50", company: "Capi Telecom" },
        { id: '5', month: 'June', date: "30/06/2019", status: "Successfully", amount: "$50", company: "Capi Telecom" },
    ];

    const [main, setmain] = useState(true)
    const [electricpayment, setelectricpayment] = useState(false)
    const [checkelectricbill, setcheckelectricbill] = useState(false)
    const [bill, setbill] = useState(false)
    const [success, setsuccess] = useState(false)

    const clickmain = () => {
        setmain(true)
        setelectricpayment(false)
        setcheckelectricbill(false)
        setsuccess(false)
    }
    const clickelectricpayment = () => {
        setelectricpayment(true)
        setmain(false)
    }
    const clickcheckelectricbill = () => {
        setcheckelectricbill(true)
        setmain(false)
        setbill(false)
    }
    const clickbill = () => {
        setbill(true)
        setcheckelectricbill(false)
    }
    const clicksuccess = () => {
        setsuccess(true)
        setbill(false)
    }

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                <>
                    <View style={styles.signin}>
                        <View style={styles.signin1}>
                            <Text style={{ color: "black", fontSize: 15 }}>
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

                        {main && (
                            <Main
                                electricdata={electricdata}
                                internetdata={internetdata}
                                clickpayinternetbill={clickpayinternetbill}
                                clickinternetpayment={clickinternetpayment}
                                clickinternetbill={clickinternetbill}
                                clickmobilebill={clickmobilebill}
                                clickwaterbill={clickwaterbill}
                                clickelectricbill={clickelectricbill}
                                electricbill={electricbill}
                                waterbill={waterbill}
                                mobilebill={mobilebill}
                                internetbill={internetbill}
                                clickpaythebill={clickpaythebill}
                                clickelectricpayment={clickelectricpayment}
                                clickcheckelectricbill={clickcheckelectricbill}
                            />
                        )}
                        {electricpayment && (
                            <Payment
                                clickmain={clickmain}
                            />
                        )}
                        {checkelectricbill && (
                            <Checkbill
                                clickmain={clickmain}
                                clickbill={clickbill}
                            />
                        )}
                        {bill && (
                            <Bill
                                clickcheckelectricbill={clickcheckelectricbill}
                                clicksuccess={clicksuccess}
                            />
                        )}
                        {success && (
                            <Success
                                clickmain={clickmain}
                            />
                        )}

                    </View>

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
                </>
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
        overflowY: "scroll",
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
        paddingHorizontal: 20,
        marginTop: 10,
        width: "100%",
        alignItems: "center",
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
