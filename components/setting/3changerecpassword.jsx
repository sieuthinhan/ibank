import { Stack } from 'expo-router';
import { Dimensions, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Changerecpassword({ password, setpassword, newpass, setnewpass, confirm, setconfirm, time, clicksetting }) {

    const handleChange = () => {
        if (newpass == confirm) {
            clicksetting();
            setpassword(confirm);
        }
    };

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

                    <View style={styles.signin2}>
                        <TouchableOpacity
                            activeOpacity={0.6}
                            onPress={clicksetting}
                        >
                            <Image
                                source={require("../../assets/backblack.png")}
                                style={{ width: 30, height: 30 }}
                            />
                        </TouchableOpacity>

                        <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                            Change password
                        </Text>
                    </View>

                    <View style={{ paddingHorizontal: 20, width: "100%" }}>
                        <View
                            style={{
                                width: "100%",
                                shadowColor: '#3629B712',
                                shadowRadius: 10,
                                gap: 10,
                                padding: 20,
                                marginTop: 30,
                            }}>
                            <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold" }}>
                                Recent password
                            </Text>

                            <View style={{ width: "100%", borderRadius: 15, borderColor: "#CBCBCB", borderWidth: 1, padding: 10 }}>
                                <TextInput
                                    placeholder='Recent password'
                                    placeholderTextColor={"#CACACA"}
                                    style={{ outlineStyle: "none", width: "100%" }}
                                    value={password}
                                    onChangeText={setpassword}
                                />
                            </View>

                            <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold" }}>
                                New password
                            </Text>

                            <View style={{ width: "100%", borderRadius: 15, borderColor: "#CBCBCB", borderWidth: 1, padding: 10 }}>
                                <TextInput
                                    placeholder='New password'
                                    placeholderTextColor={"#CACACA"}
                                    style={{ outlineStyle: "none", width: "100%" }}
                                    value={newpass}
                                    onChangeText={setnewpass}
                                />
                            </View>
                            <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold" }}>
                                Confirm password
                            </Text>

                            <View style={{ width: "100%", borderRadius: 15, borderColor: "#CBCBCB", borderWidth: 1, padding: 10 }}>
                                <TextInput
                                    placeholder='Confirm password'
                                    placeholderTextColor={"#CACACA"}
                                    style={{ outlineStyle: "none", width: "100%" }}
                                    value={confirm}
                                    onChangeText={setconfirm}
                                />
                            </View>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                disabled={newpass == confirm ? false : true}
                                onPress={handleChange}
                                style={{
                                    backgroundColor:
                                        newpass === "" || confirm === "" ? "#F2F1F9"
                                            : newpass == confirm ? "#3629B7" : "#F2F1F9",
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
                            </TouchableOpacity>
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
            </View >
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
        gap: 20,
        overflowY: "scroll",
    },
    grid: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        padding: 10,
        shadowColor: "#3629B7",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 15,
        elevation: 8,
    },
    signin4: {
        width: "100%",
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
