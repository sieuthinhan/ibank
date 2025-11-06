import { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Checkbill({ clickmain, clickbill }) {

    const [billcode, setbillcode] = useState("")

    return (
        <>
            <View style={styles.signin2}>
                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={clickmain}
                >
                    <Image
                        source={require("../../../assets/backblack.png")}
                        style={{ width: 30, height: 30 }}
                    />
                </TouchableOpacity>

                <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                    Pay the bill
                </Text>
            </View>

            <View style={styles.signin3}>
                <View style={{ width: "100%", gap: 10 }}>
                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                        Type electric bill code
                    </Text>

                    <View style={{ width: "100%", borderColor: "#CBCBCB", borderRadius: 15, borderWidth: 1, padding: 10 }}>
                        <TextInput
                            placeholder='Bill code'
                            placeholderTextColor={"#979797"}
                            style={{ outlineStyle: "none" }}
                            value={billcode}
                            onChangeText={setbillcode}
                        />
                    </View>
                </View>

                <View style={{ width: "100%" }}>
                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                        Please enter the correct bill code to <br />
                        check information.
                    </Text>
                </View>

                <TouchableOpacity
                    disabled={billcode ? false : true}
                    onPress={clickbill}
                    style={{
                        backgroundColor: billcode ? "#3629B7" : "#F2F1F9",
                        borderRadius: 15,
                        marginTop: 10,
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
                        Check
                    </Text>
                </TouchableOpacity>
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
        overflowY: "scroll"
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

});
