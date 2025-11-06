import { Stack } from 'expo-router';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Paythebill({ clickinternetbill, clickmobilebill, clickwaterbill, clickelectricbill, clickpaymenthistory, time, clicksetting, clickexchange, clicklanguage, clickexchangerate, clickhome, clickmessage, clickbranch, clickinterestrate }) {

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
                            Pay the bill
                        </Text>
                    </View>

                    <View style={styles.signin3}>
                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                            onPress={() => {
                                clickpaymenthistory();
                                clickelectricbill();
                            }}
                        >
                            <View style={styles.grid}>
                                <View style={{ gap: 5 }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Electric bill</Text>
                                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Pay electric bill this month</Text>
                                </View>

                                <Image
                                    source={require("../assets/electricbill.png")}
                                    style={{ width: 80, height: 80 }}
                                />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                            onPress={() => {
                                clickpaymenthistory();
                                clickwaterbill();
                            }}
                        >
                            <View style={styles.grid}>
                                <View style={{ gap: 5 }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Water bill</Text>
                                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Pay water bill this month</Text>
                                </View>

                                <Image
                                    source={require("../assets/waterbill.png")}
                                    style={{ width: 80, height: 80 }}
                                />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                            onPress={() => {
                                clickpaymenthistory();
                                clickmobilebill();
                            }}
                        >
                            <View style={styles.grid}>
                                <View style={{ gap: 5 }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Mobile bill</Text>
                                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Pay mobile bill this month</Text>
                                </View>

                                <Image
                                    source={require("../assets/mobilebill.png")}
                                    style={{ width: 80, height: 80 }}
                                />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={{ width: "100%" }}
                            activeOpacity={0.6}
                            onPress={() => {
                                clickpaymenthistory();
                                clickinternetbill();
                            }}
                        >
                            <View style={styles.grid}>
                                <View style={{ gap: 5 }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Internet bill</Text>
                                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Pay internet bill this month</Text>
                                </View>

                                <Image
                                    source={require("../assets/internetbill.png")}
                                    style={{ width: 80, height: 80 }}
                                />
                            </View>
                        </TouchableOpacity>
                    </View>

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
