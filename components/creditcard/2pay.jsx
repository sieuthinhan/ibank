import { useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const carddata = [
    { id: "1", acc: "1900 8988 5456" },
    { id: "2", acc: "1900 8112 5222" },
    { id: "3", acc: "4411 0000 1234" },
    { id: "4", acc: "1900 8988 5456" },
    { id: "5", acc: "1900 8988 5456" },
];

export default function Pay({ clicksave, clickmain, time, clicksuccess }) {

    const [cardselected, setcardselected] = useState("")
    const [otp, setotp] = useState("");

    const [card, setcard] = useState(false)
    const selectcard = () => {
        setcard(!card)
    }

    const [select, setselect] = useState(false)
    const handletick = (item) => {
        setselect(item)
    };

    return (
        <View style={{ position: "absolute", top: "0%", width: "100%", height: "100%", backgroundColor: "white" }}>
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
                        Credit card
                    </Text>
                </View>
            </TouchableOpacity>

            <View style={{ paddingHorizontal: 30, width: "100%", marginTop: 20, gap: 5, elevation: 3, shadowOpacity: 0.2, shadowRadius: 3 }}>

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

            <View style={{ width: "100%", height: "100%", alignItems: "center" }}>
                <View style={styles.signin3}>
                    <TouchableOpacity
                        activeOpacity={0.6}
                        onPress={selectcard}
                        style={{ alignItems: "center", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15, flexDirection: "row", justifyContent: "space-between", marginTop: 10, }}
                    >
                        <TextInput
                            placeholder='Choose account/ card'
                            placeholderTextColor={"#979797"}
                            style={{ outlineStyle: "none" }}
                            value={cardselected}
                            editable={false}
                            onChangeText={setcardselected}
                        />

                        <Image
                            source={require("../../assets/down.png")}
                            style={{ width: 16, height: 16 }}
                        />
                    </TouchableOpacity>

                    <View style={{ width: "100%", gap: 5 }}>
                        <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold" }}>Get OTP to verify transaction</Text>
                        <View style={{ width: "100%", flexDirection: "row", gap: 20, alignItems: "center" }}>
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

                    <TouchableOpacity
                        disabled={cardselected && otp.length === 4 ? false : true}
                        onPress={clicksuccess}
                        style={{
                            backgroundColor: cardselected && otp.length === 4 ? "#3629B7" : "#F2F1F9",
                            borderRadius: 15,
                            marginTop: 30,
                            marginBottom: 20,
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
                            Pay
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            {
                card && (
                    <View style={{ position: "absolute", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", backgroundColor: "#79797980" }}>
                        <View style={{ borderRadius: 15, backgroundColor: "white", width: "80%", padding: 20, gap: 10 }}>
                            <TouchableOpacity
                                style={{ position: "absolute", top: "1%", right: "3%", width: 20, height: 20, alignItems: "center", justifyContent: "center" }}
                                activeOpacity={0.6}
                                onPress={selectcard}
                            >
                                <Text style={{ fontSize: 17, color: "#898989" }}>X</Text>
                            </TouchableOpacity>

                            <View style={{ width: "100%", alignItems: "center" }}>
                                <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                    Choose account:
                                </Text>
                            </View>

                            <FlatList
                                style={{ paddingRight: 20 }}
                                contentContainerStyle={{ alignItems: "center" }}
                                data={carddata}
                                numColumns={1}
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        onPress={() => {
                                            handletick(item.id);
                                            setcardselected(item.acc);
                                        }}
                                    >
                                        <View style={styles.card}>
                                            <Text style={{
                                                fontSize: 16,
                                                color: select === item.id ? "#3629B7" : "#343434",
                                                fontWeight: "semibold",
                                            }}>
                                                {item.acc}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    </View>
                )
            }
        </View >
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
        paddingHorizontal: 20,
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
