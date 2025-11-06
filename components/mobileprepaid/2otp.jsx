import { useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Fingerprint from "./3fingerprint";
import Paymentsuccess from './4paymentsuccess';

const { width, height } = Dimensions.get('window');

export default function Getotp({ clickmobileprepaid, phonenumber, clickmain, time, clicktransfer, cardselected, tobene, cardnumber, amount, content }) {

    const confirmdata = [
        { id: "1", title: "From", value: cardselected },
        { id: "2", title: "To", value: phonenumber },
        { id: "3", title: "Amount", value: amount },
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
        <View style={{ width: "100%" }}>

            <TouchableOpacity
                activeOpacity={0.6}
                onPress={clickmain}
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
                    <Text style={{ marginTop: 20, marginLeft: 20, color: "#989898", fontSize: 12, fontWeight: "bold" }}>Confirm transaction information</Text>

                    <FlatList
                        style={{ width: "100%", paddingHorizontal: 20 }}
                        data={confirmdata}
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
                        <>
                            <View style={{ width: "100%", gap: 5, paddingHorizontal: 20 }}>
                                <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold" }}>Get OTP to verify transaction</Text>
                                <View style={{ width: "100%", flexDirection: "row", gap: 10, alignItems: "center" }}>
                                    <TextInput
                                        placeholder='OTP'
                                        placeholderTextColor={"#CACACA"}
                                        style={{ outlineStyle: "none", color: "#343434", fontSize: 14, fontWeight: "semibold", borderColor: "#989898", borderWidth: 1, borderRadius: 15, padding: 10, color: "#343434", fontSize: 14, fontWeight: "bold" }}
                                        value={otp}
                                        onChangeText={(text) => {
                                            const numericText = text.replace(/[^0-9]/g, '');
                                            setotp(numericText);
                                        }}
                                    />

                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        disabled={otp ? true : false}
                                        style={{
                                            backgroundColor: otp ? "#FFFFFF" : "#3629B7",
                                            borderRadius: 15,
                                            padding: 10,
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <Text
                                            style={{
                                                color: "#FFFFFF",
                                                fontSize: 16,
                                                fontWeight: "semibold",
                                            }}
                                        >
                                            Get OTP
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={{ width: "100%", paddingHorizontal: 20, alignItems: "center" }}>
                                <TouchableOpacity
                                    disabled={otp && otp.length === 4 ? false : true}
                                    onPress={clickfinger}
                                    style={{
                                        backgroundColor: otp && otp.length === 4 ? "#3629B7" : "#F2F1F9",
                                        borderRadius: 15,
                                        marginTop: 30,
                                        width: "100%",
                                        padding: 15,
                                        alignItems: "center",
                                    }}
                                >
                                    <Text
                                        style={{
                                            color: "white",
                                            fontSize: 16,
                                            fontWeight: "semibold",
                                        }}
                                    >
                                        Confirm
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </>
                    )}

                    {fingerprint && (
                        <Fingerprint
                            clicktouch={clicktouch}
                            touch={touch}
                            faceid={faceid}
                            clickconfirm={clickconfirm}
                        />
                    )}
                </>
            )}

            {confirmsuccess && (
                <Paymentsuccess
                    tobene={tobene}
                    amount={amount}
                    clicktransfer={clicktransfer}
                    clickmain={clickmain}
                />
            )}
        </View>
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
        overflow: "hidden",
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
