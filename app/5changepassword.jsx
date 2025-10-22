import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Changepassword({ clicksuccess, setpassword, clicksend }) {

    const [select, setselect] = useState(false)
    const [newpass, setnewpass] = useState("")
    const [confirm, setconfirm] = useState("")
    const [secure1, setsecure1] = useState(true)
    const [secure2, setsecure2] = useState(true)

    const New = () => {
        setselect(true)
    }
    const Con = () => {
        setselect(false)
    }

    const Select = () => {
        setselect(!select)
    }

    const handleSpaceNew = () => {
        setnewpass(() => {
            return newpass + " ";
        });
    };
    const handleSpaceCon = () => {
        setconfirm(() => {
            return confirm + " ";
        });
    };

    const handlePressNew = (txt) => {
        setnewpass(() => {
            return newpass + txt;
        });
    };
    const handlePressCon = (txt) => {
        setconfirm(() => {
            return confirm + txt;
        });
    };

    const handleDeleteNew = () => {
        setnewpass(() => {
            if (newpass.length > 0) return newpass.slice(0, -1);
            return newpass;
        });
    };
    const handleDeleteCon = () => {
        setconfirm(() => {
            if (confirm.length > 0) return confirm.slice(0, -1);
            return confirm;
        });
    };

    const handleChange = () => {
        if (newpass == confirm) {
            clicksuccess();
            setpassword(confirm);
        }
    };

    const clickeye1 = () => {
        setsecure1(!secure1)
    }

    const clickeye2 = () => {
        setsecure2(!secure2)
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
                        <Pressable onPress={clicksend}>
                            <Image
                                source={require("../assets/backblack.png")}
                                style={{ width: 30, height: 30 }}
                            />
                        </Pressable>
                        <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                            Change password
                        </Text>
                    </View>

                    <View style={styles.signin3}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                            Type your new password
                        </Text>

                        <View style={styles.textinput}>
                            <Pressable onPress={New} style={{ flex: 1, }}>
                                <TextInput
                                    style={{ flex: 1, outlineStyle: "none" }}
                                    value={newpass}
                                    onChangeText={setnewpass}
                                    secureTextEntry={secure1}
                                />
                            </Pressable>

                            <Pressable onPress={clickeye1}>
                                <Image
                                    source={require("../assets/eye.png")}
                                    style={{ width: 16, height: 16 }}
                                />
                            </Pressable>
                        </View>

                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                            Confirm password
                        </Text>

                        <View style={styles.textinput}>
                            <Pressable onPress={Con} style={{ flex: 1, }}>
                                <TextInput
                                    style={{ flex: 1, outlineStyle: "none" }}
                                    value={confirm}
                                    onChangeText={setconfirm}
                                    secureTextEntry={secure2}
                                />
                            </Pressable>

                            <Pressable onPress={clickeye2}>
                                <Image
                                    source={require("../assets/eye.png")}
                                    style={{ width: 16, height: 16 }}
                                />
                            </Pressable>
                        </View>

                        <Pressable onPress={handleChange}
                            style={{
                                backgroundColor: newpass == confirm ? "#3629B7" : "#F2F1F9",
                                borderRadius: 15,
                                marginTop: 15,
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
                                Change password
                            </Text>
                        </Pressable>
                    </View>

                    {select && (
                        <View style={styles.signin4}>
                            {[
                                ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
                                ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
                                ["⇪", "z", "x", "c", "v", "b", "n", "m", "delete"],
                                ['123', 'space', 'return'],
                            ].map((row, rowIndex) => (
                                <View key={rowIndex} style={{ flexDirection: "row", gap: 5, marginBottom: 5, width: "100%", justifyContent: "center" }}>
                                    {row.map((item, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            activeOpacity={0.6}
                                            style={
                                                item === 'delete' || item === "⇪" ? styles.key1
                                                    : item === "123" || item === "return" ? styles.key2
                                                        : item === "space" ? styles.space
                                                            : styles.key}
                                            onPress={() => {
                                                if (item === 'delete') { handleDeleteNew(); }
                                                else if (item === 'space') { handleSpaceNew(); }
                                                else if (item === 'return') { Select(); }
                                                else { handlePressNew(item); }
                                            }}
                                        >
                                            {item === 'delete' ? <Image source={require("../assets/delete.png")} style={{ width: 23, height: 18 }} />
                                                : <Text style={{ fontSize: 17 }}>{item}</Text>}
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            ))}

                            <View style={{ width: "100%", justifyContent: "space-between", flexDirection: "row", padding: 20 }}>
                                <Image
                                    source={require("../assets/emoj.png")}
                                    style={{ width: 26, height: 26 }}
                                />

                                <Image
                                    source={require("../assets/mic.png")}
                                    style={{ width: 25, height: 25 }}
                                />
                            </View>

                            <View style={{
                                backgroundColor: "#000000",
                                width: 134,
                                height: 5,
                                marginTop: 10,
                            }}
                            />
                        </View>
                    )}

                    {!select && (
                        <View style={styles.signin4}>
                            {[
                                ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
                                ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
                                ["⇪", "z", "x", "c", "v", "b", "n", "m", "delete"],
                                ['123', 'space', 'return'],
                            ].map((row, rowIndex) => (
                                <View key={rowIndex} style={{ flexDirection: "row", gap: 5, marginBottom: 5, width: "100%", justifyContent: "center" }}>
                                    {row.map((item, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            activeOpacity={0.6}
                                            style={
                                                item === 'delete' || item === "⇪" ? styles.key1
                                                    : item === "123" || item === "return" ? styles.key2
                                                        : item === "space" ? styles.space
                                                            : styles.key}
                                            onPress={() => {
                                                if (item === 'delete') { handleDeleteCon(); }
                                                else if (item === 'space') { handleSpaceCon(); }
                                                else if (item === 'return') { Select(); }
                                                else { handlePressCon(item); }
                                            }}
                                        >
                                            {item === 'delete' ? <Image source={require("../assets/delete.png")} style={{ width: 23, height: 18 }} />
                                                : <Text style={{ fontSize: 17 }}>{item}</Text>}
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            ))}

                            <View style={{ width: "100%", justifyContent: "space-between", flexDirection: "row", padding: 20 }}>
                                <Image
                                    source={require("../assets/emoj.png")}
                                    style={{ width: 26, height: 26 }}
                                />

                                <Image
                                    source={require("../assets/mic.png")}
                                    style={{ width: 25, height: 25 }}
                                />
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
                    )}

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
        gap: 5,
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
        alignSelf: "flex-start",
        justifyContent: "space-between",
        padding: 10,
        border: "#CBCBCB 1px solid",
        borderRadius: 15,
        width: "100%",
        fontSize: 14,
        marginBottom: 10,
        flexDirection: "row",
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
    key: {
        width: 32,
        height: 42,
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "white",
    },
    key1: {
        width: 42,
        height: 42,
        borderRadius: 5,
        backgroundColor: "#ACB4BE",
        alignItems: "center",
        justifyContent: "center",
    },
    space: {
        width: 182,
        height: 42,
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "white",
    },
    key2: {
        width: 87,
        height: 42,
        borderRadius: 5,
        backgroundColor: "#ACB4BE",
        alignItems: "center",
        justifyContent: "center",
    },

});
