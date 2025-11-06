import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Main({ clickpay, clickhome, time, clicksetting, clicktransfer, clicklanguage, clicksearch, clickmessage, handleselect, select, sethome }) {

    return (
        <>
            <View style={styles.signin2}>
                <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                    <TouchableOpacity
                        activeOpacity={0.6}
                        onPress={clickhome}
                    >
                        <Image
                            source={require("../../assets/backwhite.png")}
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
                        <Image source={require("../../assets/visa.png")} style={{ width: 46, height: 15, position: "absolute", top: "80%", left: "80%" }} />

                        <Text style={{ fontSize: 24, color: "white" }}>John Smith</Text>
                        <Text style={{ fontSize: 14, color: "white", marginTop: 35 }}>Amazon Platinium</Text>
                        <Text style={{ fontSize: 16, color: "white", marginTop: 5 }}>4756   • • • •  • • • •   9018</Text>
                        <Text style={{ fontSize: 20, color: "white", marginTop: 5 }}>$3.469.52</Text>
                    </View>

                    <View style={{ width: "85%", height: 185, backgroundColor: "#FF4267", borderRadius: 10, zIndex: 1, position: "absolute" }} />
                    <View style={{ width: "75%", height: "100%", backgroundColor: "#5655B9", borderRadius: 10, position: "absolute" }} />
                </View>

                <View style={{ width: "100%", flex: 1, overflow: "auto" }}>

                    <View style={{ paddingHorizontal: 10, width: "100%", marginTop: 110, gap: 5, elevation: 3, shadowOpacity: 0.2, shadowRadius: 3 }}>

                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomColor: "#ECECEC", borderBottomWidth: 1, paddingBottom: 10, marginBottom: 20 }}>
                            <View style={{ flexDirection: "row", gap: 10 }}>
                                <View style={{ alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, backgroundColor: "#3629B7" }}>
                                    <Image
                                        source={require("../../assets/camera.png")}
                                        style={{ width: 12, height: 15 }}
                                    />
                                </View>

                                <View>
                                    <Text style={{ fontWeight: "bold", color: "#343434", fontSize: 16 }}>Buy Camera</Text>
                                    <Text style={{ color: "#989898", fontWeight: "bold", fontSize: 12 }}>02/11/2018</Text>
                                </View>
                            </View>

                            <Text style={{ color: "#FF4267", fontSize: 16, fontWeight: "bold" }}>-S1200</Text>
                        </View>

                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomColor: "#ECECEC", borderBottomWidth: 1, paddingBottom: 10, marginBottom: 20 }}>
                            <View style={{ flexDirection: "row", gap: 10 }}>
                                <View style={{ alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, backgroundColor: "#FF4267" }}>
                                    <Image
                                        source={require("../../assets/tv.png")}
                                        style={{ width: 12, height: 15 }}
                                    />
                                </View>

                                <View>
                                    <Text style={{ fontWeight: "bold", color: "#343434", fontSize: 16 }}>Buy Television</Text>
                                    <Text style={{ color: "#989898", fontWeight: "bold", fontSize: 12 }}>02/11/2018</Text>
                                </View>
                            </View>

                            <Text style={{ color: "#FF4267", fontSize: 16, fontWeight: "bold" }}>-S1200</Text>
                        </View>

                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomColor: "#ECECEC", borderBottomWidth: 1, paddingBottom: 10, marginBottom: 20 }}>
                            <View style={{ flexDirection: "row", gap: 10 }}>
                                <View style={{ alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, backgroundColor: "#0890FE" }}>
                                    <Image
                                        source={require("../../assets/camera.png")}
                                        style={{ width: 12, height: 15 }}
                                    />
                                </View>

                                <View>
                                    <Text style={{ fontWeight: "bold", color: "#343434", fontSize: 16 }}>Buy Camera</Text>
                                    <Text style={{ color: "#989898", fontWeight: "bold", fontSize: 12 }}>02/11/2018</Text>
                                </View>
                            </View>

                            <Text style={{ color: "#FF4267", fontSize: 16, fontWeight: "bold" }}>-S1200</Text>
                        </View>

                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomColor: "#ECECEC", borderBottomWidth: 1, paddingBottom: 10, marginBottom: 20 }}>
                            <View style={{ flexDirection: "row", gap: 10 }}>
                                <View style={{ alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, backgroundColor: "#FFAF2A" }}>
                                    <Image
                                        source={require("../../assets/tv.png")}
                                        style={{ width: 12, height: 15 }}
                                    />
                                </View>

                                <View>
                                    <Text style={{ fontWeight: "bold", color: "#343434", fontSize: 16 }}>Buy Television</Text>
                                    <Text style={{ color: "#989898", fontWeight: "bold", fontSize: 12 }}>02/11/2018</Text>
                                </View>
                            </View>

                            <Text style={{ color: "#FF4267", fontSize: 16, fontWeight: "bold" }}>-S1200</Text>
                        </View>

                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                            <Text style={{ fontWeight: "bold", color: "#343434", fontSize: 20 }}>Total</Text>

                            <Text style={{ color: "#FF4267", fontSize: 20, fontWeight: "bold" }}>-S3100</Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        onPress={clickpay}
                        activeOpacity={0.6}
                        style={{
                            backgroundColor: "#A8A3D7",
                            borderRadius: 15,
                            marginTop: 20,
                            width: "100%",
                            padding: 10,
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
                            Pay
                        </Text>
                    </TouchableOpacity>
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
