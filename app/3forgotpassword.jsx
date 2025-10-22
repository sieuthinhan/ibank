import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Forgotpass({ clicksignin, clicksend, phone, setphone }) {

    const handleDelete = () => {
        setphone(() => {
            if (phone.length > 6) return phone.slice(0, -1);
            return phone;
        });
    };

    const handleSend = () => {
        if (phone.length >= 13) {
            clicksend();
        }
    };

    function getCurrentTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        return `${hours}:${minutes}`;
    }
    const [time, setTime] = useState(getCurrentTime());

    useEffect(() => {
        setInterval(() => {
            setTime(getCurrentTime());
        }, 1000);
    }, []);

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
                        <Pressable onPress={clicksignin}>
                            <Image
                                source={require("../assets/backblack.png")}
                                style={{ width: 30, height: 30 }}
                            />
                        </Pressable>
                        <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                            Forgot password
                        </Text>
                    </View>

                    <View style={styles.signin3}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                            Type your phone number
                        </Text>

                        <TextInput
                            style={styles.textinput}
                            value={phone}
                            editable={false}
                        />

                        <Text style={{ color: "#343434", fontSize: 14, fontWeight: "semibold" }}>
                            We texted you a code to verify your phone number
                        </Text>

                        <Pressable 
                        disabled={phone.length >= 13 ? false : true}
                        onPress={handleSend}
                            style={{
                                backgroundColor: phone.length >= 13 ? "#3629B7" : "#F2F1F9",
                                borderRadius: 15,
                                marginTop: 15,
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
                                Send
                            </Text>
                        </Pressable>
                    </View>

                    <View style={styles.signin4}>
                        <View style={{ flexDirection: "row", gap: 5, marginBottom: 5, width: "100%" }}>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => setphone(phone + "1")} style={styles.number}><Text style={{ fontSize: 17 }}>1</Text></TouchableOpacity>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => setphone(phone + "2")} style={styles.number}><Text style={{ fontSize: 17 }}>2</Text></TouchableOpacity>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => setphone(phone + "3")} style={styles.number}><Text style={{ fontSize: 17 }}>3</Text></TouchableOpacity>
                        </View>

                        <View style={{ flexDirection: "row", gap: 5, marginBottom: 5, width: "100%" }}>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => setphone(phone + "4")} style={styles.number}><Text style={{ fontSize: 17 }}>4</Text></TouchableOpacity>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => setphone(phone + "5")} style={styles.number}><Text style={{ fontSize: 17 }}>5</Text></TouchableOpacity>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => setphone(phone + "6")} style={styles.number}><Text style={{ fontSize: 17 }}>6</Text></TouchableOpacity>
                        </View>

                        <View style={{ flexDirection: "row", gap: 5, marginBottom: 5, width: "100%" }}>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => setphone(phone + "7")} style={styles.number}><Text style={{ fontSize: 17 }}>7</Text></TouchableOpacity>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => setphone(phone + "8")} style={styles.number}><Text style={{ fontSize: 17 }}>8</Text></TouchableOpacity>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => setphone(phone + "9")} style={styles.number}><Text style={{ fontSize: 17 }}>9</Text></TouchableOpacity>
                        </View>

                        <View style={{ flexDirection: "row", gap: 5, marginBottom: 5, width: "100%" }}>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => setphone(phone + ".")} style={styles.symbol}><Text style={{ fontSize: 30 }}>.</Text></TouchableOpacity>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => setphone(phone + "0")} style={styles.number}><Text style={{ fontSize: 17 }}>0</Text></TouchableOpacity>
                            <TouchableOpacity activeOpacity={0.6} onPress={handleDelete} style={styles.symbol}><Image source={require("../assets/delete.png")} style={{ width: 23, height: 18 }} /></TouchableOpacity>
                        </View>

                        <View style={{
                            backgroundColor: "black",
                            width: 134,
                            height: 5,
                            position: "absolute",
                            bottom: 5,
                        }}
                        ></View>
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
        padding: 10,
        gap: 15,
        width: 327,
        height: 242,
        backgroundColor: "white",
        marginTop: 20,
        borderRadius: 15,
        shadowColor: "#3629B7",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 15,
        elevation: 8,
    },
    textinput: {
        padding: 10,
        border: "#CBCBCB 1px solid",
        borderRadius: 15,
        width: "100%",
        height: 44,
        fontSize: 14,
    },
    signin4: {
        width: "100%",
        flex: 1,
        marginTop: 100,
        backgroundColor: "#D2D5DBE5",
        padding: 5,
        alignItems: "center",
    },
    number: {
        flex: 1,
        height: 48,
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 5,
        cursor: "pointer",
    },
    symbol: {
        flex: 1,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 5,
        cursor: "pointer",
    },

});
