import { Stack } from 'expo-router';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Transactionreport({ clickhome, time, clicksetting, clicktransfer, clicklanguage, clicksearch, clickmessage, handleselect, select, sethome }) {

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
                        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={clickhome}
                            >
                                <Image
                                    source={require("../assets/backwhite.png")}
                                    style={{ width: 30, height: 30 }}
                                />
                            </TouchableOpacity>

                            <Text style={{ fontSize: 20, color: "white", fontWeight: "bold" }}>
                                Transaction report
                            </Text>
                        </View>
                    </View>

                    <View style={styles.signin3}>
                        <View style={{ width: "90%", height: 190, alignItems: "center", position: "absolute", top: -80, zIndex: 1 }}>
                            <View style={{ width: "100%", height: 180, backgroundColor: "#1573FF", borderRadius: 10, zIndex: 2, overflow: "hidden", padding: 20 }}>
                                <View style={{ position: "absolute", borderRadius: "50%", backgroundColor: "#1E1671", width: 353, height: 347, left: "-40%", top: "-10%" }} />
                                <View style={{ position: "absolute", borderRadius: "50%", backgroundColor: "#4EB4FF", width: 190, height: 187, left: "70%", top: "-30%" }} />
                                <Image source={require("../assets/visa.png")} style={{ width: 46, height: 15, position: "absolute", top: "80%", left: "80%" }} />

                                <Text style={{ fontSize: 24, color: "white" }}>John Smith</Text>
                                <Text style={{ fontSize: 14, color: "white", marginTop: 35 }}>Amazon Platinium</Text>
                                <Text style={{ fontSize: 16, color: "white", marginTop: 5 }}>4756   • • • •  • • • •   9018</Text>
                                <Text style={{ fontSize: 20, color: "white", marginTop: 5 }}>$3.469.52</Text>
                            </View>

                            <View style={{ width: "85%", height: 185, backgroundColor: "#FF4267", borderRadius: 10, zIndex: 1, position: "absolute" }} />
                            <View style={{ width: "75%", height: "100%", backgroundColor: "#5655B9", borderRadius: 10, position: "absolute" }} />
                        </View>

                        <View style={{ width: "100%", flex: 1, overflow: "auto" }}>
                            <View style={{ width: "100%", paddingHorizontal: 10, paddingVertical: 20, borderRadius: 30, marginTop: 90, shadowColor: "#3629B712", shadowRadius: 10 }}>
                                <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold" }}>Balance</Text>
                                <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                                    <Text style={{ color: "#3629B7", fontSize: 32, fontWeight: "semibold" }}>1000</Text>
                                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold", position: "absolute", left: 78, bottom: 8 }}>USD</Text>
                                </View>
                                <View style={{ width: "100%", marginTop: 50, gap: 20 }}>
                                    <View style={{ width: "100%", borderBottomColor: "#EBECF1", borderStyle: "dashed", borderBottomWidth: 1 }} />
                                    <View style={{ width: "100%", borderBottomColor: "#EBECF1", borderStyle: "dashed", borderBottomWidth: 1 }} />
                                    <View style={{ width: "100%", borderBottomColor: "#EBECF1", borderStyle: "dashed", borderBottomWidth: 1 }} />
                                    <View style={{ width: "100%", borderBottomColor: "#EBECF1", borderBottomWidth: 1 }} />
                                    <View style={{ width: "100%", borderBottomColor: "#EBECF1", borderStyle: "dashed", borderBottomWidth: 1 }} />
                                    <View style={{ width: "100%", flexDirection: "row", gap: 35, alignItems: "center", justifyContent: "center" }}>
                                        <Text style={{ color: "#CACACA", fontSize: 12, fontWeight: "bold" }}>Jan</Text>
                                        <Text style={{ color: "#CACACA", fontSize: 12, fontWeight: "bold" }}>Feb</Text>
                                        <Text style={{ color: "#CACACA", fontSize: 12, fontWeight: "bold" }}>Mar</Text>
                                        <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>Apr</Text>
                                        <Text style={{ color: "#CACACA", fontSize: 12, fontWeight: "bold" }}>May</Text>
                                        <Text style={{ color: "#CACACA", fontSize: 12, fontWeight: "bold" }}>Jun</Text>
                                    </View>
                                    <View style={{ paddingHorizontal: 20, alignItems: "center", width: "100%", flexDirection: "row", gap: 34, position: "absolute", top: "20%", left: "50%", transform: [{ translateX: "-50%" }, { translateY: "-50%" }] }}>
                                        <View style={{ width: 6, height: 50 }}>
                                            <View style={{ backgroundColor: "#3629B7", width: "100%", height: "40%", borderTopLeftRadius: 10, borderTopRightRadius: 10 }}></View>
                                            <View style={{ backgroundColor: "#FBB8FF", width: "100%", height: "20%" }}></View>
                                            <View style={{ backgroundColor: "#FF4267", width: "100%", height: "40%", borderBottomLeftRadius: 10, borderBottomRightRadius: 10 }}></View>
                                        </View>
                                        <View style={{ width: 6, height: 86 }}>
                                            <View style={{ backgroundColor: "#3629B7", width: "100%", height: "40%", borderTopLeftRadius: 10, borderTopRightRadius: 10 }}></View>
                                            <View style={{ backgroundColor: "#FBB8FF", width: "100%", height: "20%" }}></View>
                                            <View style={{ backgroundColor: "#FF4267", width: "100%", height: "40%", borderBottomLeftRadius: 10, borderBottomRightRadius: 10 }}></View>
                                        </View>
                                        <View style={{ width: 6, height: 127 }}>
                                            <View style={{ backgroundColor: "#3629B7", width: "100%", height: "40%", borderTopLeftRadius: 10, borderTopRightRadius: 10 }}></View>
                                            <View style={{ backgroundColor: "#FBB8FF", width: "100%", height: "20%" }}></View>
                                            <View style={{ backgroundColor: "#FF4267", width: "100%", height: "40%", borderBottomLeftRadius: 10, borderBottomRightRadius: 10 }}></View>
                                        </View>
                                        <View style={{ width: 6, height: 69 }}>
                                            <View style={{ backgroundColor: "#3629B7", width: "100%", height: "40%", borderTopLeftRadius: 10, borderTopRightRadius: 10 }}></View>
                                            <View style={{ backgroundColor: "#FBB8FF", width: "100%", height: "20%" }}></View>
                                            <View style={{ backgroundColor: "#FF4267", width: "100%", height: "40%", borderBottomLeftRadius: 10, borderBottomRightRadius: 10 }}></View>
                                        </View>
                                        <View style={{ width: 6, height: 40 }}>
                                            <View style={{ backgroundColor: "#3629B7", width: "100%", height: "40%", borderTopLeftRadius: 10, borderTopRightRadius: 10 }}></View>
                                            <View style={{ backgroundColor: "#FBB8FF", width: "100%", height: "20%" }}></View>
                                            <View style={{ backgroundColor: "#FF4267", width: "100%", height: "40%", borderBottomLeftRadius: 10, borderBottomRightRadius: 10 }}></View>
                                        </View>
                                        <View style={{ width: 6, height: 92 }}>
                                            <View style={{ backgroundColor: "#3629B7", width: "100%", height: "40%", borderTopLeftRadius: 10, borderTopRightRadius: 10 }}></View>
                                            <View style={{ backgroundColor: "#FBB8FF", width: "100%", height: "20%" }}></View>
                                            <View style={{ backgroundColor: "#FF4267", width: "100%", height: "40%", borderBottomLeftRadius: 10, borderBottomRightRadius: 10 }}></View>
                                        </View>
                                        <View style={{ width: 6, height: 40 }}>
                                            <View style={{ backgroundColor: "#3629B7", width: "100%", height: "40%", borderTopLeftRadius: 10, borderTopRightRadius: 10 }}></View>
                                            <View style={{ backgroundColor: "#FBB8FF", width: "100%", height: "20%" }}></View>
                                            <View style={{ backgroundColor: "#FF4267", width: "100%", height: "40%", borderBottomLeftRadius: 10, borderBottomRightRadius: 10 }}></View>
                                        </View>
                                        <View style={{ width: 6, height: 73 }}>
                                            <View style={{ backgroundColor: "#3629B7", width: "100%", height: "40%", borderTopLeftRadius: 10, borderTopRightRadius: 10 }}></View>
                                            <View style={{ backgroundColor: "#FBB8FF", width: "100%", height: "20%" }}></View>
                                            <View style={{ backgroundColor: "#FF4267", width: "100%", height: "40%", borderBottomLeftRadius: 10, borderBottomRightRadius: 10 }}></View>
                                        </View>
                                    </View>
                                </View>
                            </View>

                            <View style={{ paddingHorizontal: 10, width: "100%", marginTop: 10, gap: 5 }}>
                                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Today</Text>
                                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomColor: "#ECECEC", borderBottomWidth: 1, paddingBottom: 10 }}>
                                    <View style={{ flexDirection: "row", gap: 10 }}>
                                        <View style={{ alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, backgroundColor: "#3629B7" }}>
                                            <Image
                                                source={require("../assets/water.png")}
                                                style={{ width: 12, height: 15 }}
                                            />
                                        </View>

                                        <View>
                                            <Text style={{ fontWeight: "bold", color: "#343434", fontSize: 16 }}>Water Bill</Text>
                                            <Text style={{ color: "#989898", fontWeight: "bold", fontSize: 12 }}>Unsuccessfully</Text>
                                        </View>
                                    </View>

                                    <Text style={{ color: "#FF4267", fontSize: 16, fontWeight: "bold" }}>- $280</Text>
                                </View>

                                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold", marginTop: 10 }}>Yesterday</Text>
                                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomColor: "#ECECEC", borderBottomWidth: 1, paddingBottom: 10 }}>
                                    <View style={{ flexDirection: "row", gap: 10 }}>
                                        <View style={{ alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, backgroundColor: "#FF4267" }}>
                                            <Image
                                                source={require("../assets/income.png")}
                                                style={{ width: 12, height: 15 }}
                                            />
                                        </View>

                                        <View>
                                            <Text style={{ fontWeight: "bold", color: "#343434", fontSize: 16 }}>Income: Salary Oct</Text>
                                        </View>
                                    </View>

                                    <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>+S1200</Text>
                                </View>

                                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomColor: "#ECECEC", borderBottomWidth: 1, paddingBottom: 10 }}>
                                    <View style={{ flexDirection: "row", gap: 10 }}>
                                        <View style={{ alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, backgroundColor: "#0890FE" }}>
                                            <Image
                                                source={require("../assets/electric.png")}
                                                style={{ width: 12, height: 15 }}
                                            />
                                        </View>

                                        <View>
                                            <Text style={{ fontWeight: "bold", color: "#343434", fontSize: 16 }}>Electrec Bill</Text>
                                            <Text style={{ color: "#989898", fontWeight: "bold", fontSize: 12 }}>Successfully</Text>
                                        </View>
                                    </View>

                                    <Text style={{ color: "#FF4267", fontSize: 16, fontWeight: "bold" }}>- $480</Text>
                                </View>

                                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomColor: "#ECECEC", borderBottomWidth: 1, paddingBottom: 10 }}>
                                    <View style={{ flexDirection: "row", gap: 10 }}>
                                        <View style={{ alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, backgroundColor: "#FFAF2A" }}>
                                            <Image
                                                source={require("../assets/bill1.png")}
                                                style={{ width: 12, height: 15 }}
                                            />
                                        </View>

                                        <View>
                                            <Text style={{ fontWeight: "bold", color: "#343434", fontSize: 16 }}>Income : Jane transfers</Text>
                                        </View>
                                    </View>

                                    <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>+ $500</Text>
                                </View>

                                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomColor: "#ECECEC", borderBottomWidth: 1, paddingBottom: 10 }}>
                                    <View style={{ flexDirection: "row", gap: 10 }}>
                                        <View style={{ alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, backgroundColor: "#52D5BA" }}>
                                            <Image
                                                source={require("../assets/bill2.png")}
                                                style={{ width: 12, height: 15 }}
                                            />
                                        </View>

                                        <View>
                                            <Text style={{ fontWeight: "bold", color: "#343434", fontSize: 16 }}>Internet Bill</Text>
                                            <Text style={{ color: "#989898", fontWeight: "bold", fontSize: 12 }}>Successfully</Text>
                                        </View>
                                    </View>

                                    <Text style={{ color: "#FF4267", fontSize: 16, fontWeight: "bold" }}>- $100</Text>
                                </View>
                            </View>
                        </View>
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
