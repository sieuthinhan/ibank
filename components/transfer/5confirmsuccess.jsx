import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Confirmsuccess({ clicktransfer, tobene, amount }) {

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

                    <View style={styles.signin3}>
                        <Image
                            source={require("../../assets/confirmsuccess.png")}
                            style={{ width: 327, height: 216 }}
                        />

                        <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold", marginTop: 20 }}>
                            Trasfer successful!
                        </Text>

                        <Text style={{ color: "#343434", fontSize: 14, marginTop: 20, fontWeight: "bold" }}>
                            You have successfully transferred
                        </Text>

                        <Text style={{ color: "#343434", fontSize: 14, fontWeight: "bold" }}>
                            <Text style={{color: "#ff5b5bff"}}>{amount}</Text> to <Text style={{color: "#3629B7"}}>{tobene}</Text>!
                        </Text>

                        <TouchableOpacity
                            activeOpacity={0.6}
                            onPress={clicktransfer}
                            style={{
                                backgroundColor: "#3629B7",
                                borderRadius: 15,
                                marginTop: 15,
                                width: "100%",
                                padding: 10,
                                alignItems: "center",
                                marginTop: 30,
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

                    <View style={{
                        backgroundColor: "#CACACA",
                        width: 134,
                        height: 5,
                        position: "absolute",
                        bottom: 5,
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
        padding: 10,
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
        alignItems: "center",
    },
    signin4: {
        width: "100%",
        flex: 1,
        marginTop: 100,
        backgroundColor: "#D2D5DBE5",
        padding: 5,
        alignItems: "center",
    },

});
