import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const interestratedata = [
    { id: "1", interestkind: "Individual customers", deposit: "1m", rate: "4.50%" },
    { id: "2", interestkind: "Corporate customers", deposit: "2m", rate: "5.50%" },
    { id: "3", interestkind: "Individual customers", deposit: "1m", rate: "4.50%" },
    { id: "4", interestkind: "Corporate customers", deposit: "8m", rate: "2.50%" },
    { id: "5", interestkind: "Individual customers", deposit: "1m", rate: "4.50%" },
    { id: "6", interestkind: "Corporate customers", deposit: "8m", rate: "6.50%" },
    { id: "7", interestkind: "Individual customers", deposit: "1m", rate: "4.50%" },
    { id: "8", interestkind: "Individual customers", deposit: "1m", rate: "4.50%" },
    { id: "9", interestkind: "Corporate customers", deposit: "7m", rate: "6.80%" },
    { id: "10", interestkind: "Individual customers", deposit: "1m", rate: "4.50%" },
    { id: "11", interestkind: "Individual customers", deposit: "12m", rate: "5.90%" },
    { id: "12", interestkind: "Individual customers", deposit: "1m", rate: "4.50%" },
];

export default function InterestRate({ clicksearch }) {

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
                        onPress={clicksearch}
                    >
                        <View style={styles.signin2}>
                            <Image
                                source={require("../../assets/backblack.png")}
                                style={{ width: 30, height: 30 }}
                            />
                            <Text style={{ fontWeight: "bold", fontSize: 20, color: "black" }}>
                                Interest rate
                            </Text>
                        </View>
                    </TouchableOpacity>

                    <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between", padding: 20 }}>
                        <Text style={{ color: "#989898", fontSize: 16, fontWeight: "semibold" }}>Interest kind</Text>
                        <Text style={{ color: "#989898", fontSize: 16, fontWeight: "semibold" }}>Deposit</Text>
                        <Text style={{ color: "#989898", fontSize: 16, fontWeight: "semibold" }}>Rate</Text>
                    </View>

                    <FlatList
                        style={{ paddingRight: 20 }}
                        data={interestratedata}
                        numColumns={1}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <View style={styles.card}>
                                <Text style={styles.interestkind}>{item.interestkind}</Text>
                                <View style={{flexDirection: "row", justifyContent: "space-between", width: "45%"}}>
                                    <Text style={styles.deposit}>{item.deposit}</Text>
                                    <Text style={styles.rate}>{item.rate}</Text>
                                </View>
                            </View>
                        )}
                    />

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
                </View >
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
        padding: 20,
        flex: 1,
        backgroundColor: "white",
        position: "absolute",
        top: "55%",
        width: "100%",
        height: "100%",
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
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
    interestkind: {
        fontSize: 16,
        color: "#343434",
        fontWeight: "semibold",
    },
    deposit: {
        fontSize: 16,
        color: "#343434",
        fontWeight: "semibold",
    },
    rate: {
        fontSize: 16,
        color: "#3629B7",
        fontWeight: "semibold",
    },

});
