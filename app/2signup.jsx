import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Signup({ clicksignin, name, setname, text, settext, password, setpassword }) {

    const [checked, setchecked] = useState(false)

    const clickcheck = () => {
        setchecked(!checked)
    }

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
                        <Image
                            source={require("../assets/backwhite.png")}
                            style={{ width: 30, height: 30 }}
                        />
                        <Text style={{ fontWeight: "bold", fontSize: 20, color: "white" }}>
                            Sign up
                        </Text>
                    </View>

                    <View style={styles.signin3}>
                        <Text style={{ color: "#3629B7", fontWeight: "bold", fontSize: 24 }}>
                            Welcome to us,
                        </Text>
                        <Text style={{ fontSize: 12, fontWeight: "bold" }}>
                            Hello there, create New account
                        </Text>

                        <View style={{ justifyContent: "center", alignItems: "center" }}>
                            <Image
                                source={require("../assets/phone.png")}
                                style={{ width: 213, height: 165, marginTop: 20, marginBottom: 20 }}
                            />
                            <TextInput
                                style={styles.textinput}
                                placeholder="Name"
                                placeholderTextColor="#CACACA"
                                value={name}
                                onChangeText={setname}
                            />
                            <TextInput
                                style={styles.textinput}
                                placeholder="Text input"
                                placeholderTextColor="#CACACA"
                                value={text}
                                onChangeText={settext}
                            />
                            <TextInput
                                style={styles.textinput}
                                placeholder="Password"
                                placeholderTextColor="#CACACA"
                                value={password}
                                onChangeText={setpassword}
                                secureTextEntry={true}
                            />

                            <View style={{ flexDirection: "row", gap: 5, alignSelf: "flex-start", marginTop: 10 }}>
                                <Pressable onPress={clickcheck}>
                                    <Image
                                        style={{ width: 24, height: 24 }}
                                        source={
                                            !checked
                                                ? require("../assets/checkbox.png")
                                                : require("../assets/checked.png")
                                        }
                                    />
                                </Pressable>

                                <Text style={{ paddingRight: 30, fontSize: 14 }}>
                                    By creating an account your aggree
                                    to our  <span style={{ color: "#3629B7" }}>Term and Condtions</span>
                                </Text>
                            </View>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={clicksignin}
                                disabled={name && text && password && checked ? false : true}
                                style={{
                                    backgroundColor: name && text && password && checked ? "#3629B7" : "#F2F1F9",
                                    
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
                                    Sign up
                                </Text>
                            </TouchableOpacity>

                            <View style={{ flexDirection: "row", gap: 5 }}>
                                <Text style={{ fontSize: 12, }}>
                                    Have an account?
                                </Text>

                                <Pressable onPress={clicksignin}>
                                    {({ pressed }) => (
                                        <Text
                                            style={{
                                                color: pressed ? "#F2F1F9" : "#3629B7",
                                                fontSize: 12,
                                                fontWeight: "bold",
                                                textDecorationLine: "underline",
                                            }}
                                        >
                                            Sign in
                                        </Text>
                                    )}
                                </Pressable>

                            </View>

                        </View>
                        <View style={{
                            backgroundColor: "#CACACA",
                            width: 134,
                            height: 5,
                            position: "absolute",
                            bottom: 5,
                            left: "35%"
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
        padding: 15,
        paddingBottom: 0,
        flexDirection: "row",
        gap: 15,
    },
    signin3: {
        padding: 20,
        flex: 1,
        backgroundColor: "white",
        marginTop: 20,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
    },
    textinput: {
        alignSelf: "flex-start",
        justifyContent: "space-between",
        padding: 10,
        border: "#CBCBCB 1px solid",
        borderRadius: 15,
        width: "100%",
        fontSize: 14,
        marginBottom: 5,
    }


});
