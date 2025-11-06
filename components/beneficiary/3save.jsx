import { Stack } from 'expo-router';
import { Dimensions, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Save({ clickmain, clickadd, branchselected, avatarselected, cardnumber, name, cardselected, bankselected, clickrepass, clickai, time, clickhome, clicktransfer, clicklanguage, clicksearch, clickmessage, handleselect, select, sethome }) {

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
                                source={require("../../assets/mobilesignalwhite.png")}
                                style={{ width: 17, height: 11 }}
                            />
                            <Image
                                source={require("../../assets/wifiwhite.png")}
                                style={{ width: 15, height: 11 }}
                            />
                            <Image
                                source={require("../../assets/batterywhite.png")}
                                style={{ width: 24, height: 11 }}
                            />
                        </View>
                    </View>

                    <View style={styles.signin2}>
                        <TouchableOpacity
                            activeOpacity={0.6}
                            onPress={clickadd}
                        >
                            <Image
                                source={require("../../assets/backwhite.png")}
                                style={{ width: 30, height: 30 }}
                            />
                        </TouchableOpacity>

                        <Text style={{ fontWeight: "bold", fontSize: 20, color: "white" }}>
                            Beneficiary
                        </Text>
                    </View>

                    <View style={styles.signin3}>
                        <Image
                            source={avatarselected}
                            style={{ width: 100, height: 100, borderRadius: "50%", position: "absolute", top: "-8%" }}
                        />

                        <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold", marginTop: 40 }}>Push Puttichai</Text>

                        <View style={{ width: "100%", gap: 10, marginTop: 20, paddingHorizontal: 10 }}>
                            <View
                                style={{ width: "100%", marginBottom: 10 }}
                            >
                                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                                    Choose bank
                                </Text>

                                <TextInput
                                    placeholderTextColor={"#979797"}
                                    style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                    value={bankselected}
                                    editable={false}
                                />
                            </View>

                            <View
                                style={{ width: "100%", marginBottom: 10 }}
                            >
                                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                                    Choose branch
                                </Text>

                                <TextInput
                                    placeholderTextColor={"#979797"}
                                    style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                    value={branchselected}
                                    editable={false}
                                />
                            </View>

                            <View
                                style={{ width: "100%", marginBottom: 10 }}
                            >
                                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                                    Transaction name
                                </Text>

                                <TextInput
                                    placeholderTextColor={"#979797"}
                                    style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                    value={name}
                                    editable={false}
                                />
                            </View>

                            <View
                                style={{ width: "100%", marginBottom: 10 }}
                            >
                                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                                    Card number
                                </Text>

                                <TextInput
                                    placeholderTextColor={"#979797"}
                                    style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                    value={cardnumber}
                                    editable={false}
                                />
                            </View>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={clickmain}
                                style={{
                                    backgroundColor: "#3629B7",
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
        position: "absolute",
        top: "-6%",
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
        paddingTop: 10,
        flexDirection: "row",
        gap: 15,
        alignItems: "center",
    },
    signin3: {
        padding: 20,
        flex: 1,
        backgroundColor: "#f7f5f5ff",
        marginTop: 60,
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
