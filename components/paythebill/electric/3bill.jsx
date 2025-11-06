import { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Paythebill({ clicksuccess, clickcheckelectricbill, clickpaythebill, clicktransactionsuccess }) {

    const [otp, setotp] = useState("");

    return (
        <>
            <View style={styles.signin2}>
                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={clickcheckelectricbill}
                >
                    <Image
                        source={require("../../../assets/backblack.png")}
                        style={{ width: 30, height: 30 }}
                    />
                </TouchableOpacity>

                <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                    Internet Bill
                </Text>
            </View>

            <View style={{ width: "100%" }}>
                <View style={{ width: "100%", paddingHorizontal: 20 }}>
                    <Image
                        source={require("../../../assets/confirmsuccess.png")}
                        style={{ width: "100%", height: 216 }}
                    />
                </View>

                <View style={{ width: "100%", paddingHorizontal: 20, alignItems: "center" }}>
                    <Text style={{ color: "#989898", fontSize: 12, fontWeight: "semibold" }}>
                        01/10/2019 - 01/11/2019
                    </Text>
                </View>

                <View style={styles.signin3}>
                    <View style={{ width: "100%" }}>
                        <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                            All the Bills
                        </Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Name</Text>
                        <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold" }}>Jackson Maine</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Address</Text>
                        <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold", textAlign: "right" }}>
                            403 East 4th Street, <br />
                            Santa Ana</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Phone number</Text>
                        <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold" }}>+8424599721</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Code</Text>
                        <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold" }}>#2343543</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>From</Text>
                        <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold" }}>01/10/2019</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>To</Text>
                        <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold" }}>01/11/2019</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 16, fontWeight: "bold" }}>Internet fee</Text>
                        <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>$470</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 16, fontWeight: "bold" }}>Tax</Text>
                        <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>$10</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>TOTAL</Text>
                        <Text style={{ color: "#FF4267", fontSize: 24, fontWeight: "bold" }}>$480</Text>
                    </View>
                </View>

                <View style={{ width: "100%", paddingHorizontal: 20, marginTop: 20 }}>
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
                            onPress={clicksuccess}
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
        gap: 20,
        padding: 30,
        marginTop: 10,
        marginHorizontal: 20,
        width: "100%",
        alignItems: "center",
        shadowColor: "#3629B7",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 15,
        elevation: 8,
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
