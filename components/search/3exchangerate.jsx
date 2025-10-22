import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const interestratedata = [
    { id: "1", image: require("../../assets/vietnam.png"), country: "Vietnam", buy: "1.403", sell: "1.746" },
    { id: "2", image: require("../../assets/nicaragua.png"), country: "Nicaragua", buy: "9.123", sell: "12.09" },
    { id: "3", image: require("../../assets/korea.png"), country: "Korea", buy: "3.704", sell: "5.151" },
    { id: "4", image: require("../../assets/russia.png"), country: "Russia", buy: "116.0", sell: "144.4" },
    { id: "5", image: require("../../assets/china.png"), country: "China", buy: "1.725", sell: "2.234" },
    { id: "6", image: require("../../assets/portuguese.png"), country: "Portuguese", buy: "1.403", sell: "1.746" },
    { id: "7", image: require("../../assets/korea.png"), country: "Korea", buy: "3.454", sell: "4.312" },
    { id: "8", image: require("../../assets/french.png"), country: "French", buy: "23.45", sell: "34.56" },
    { id: "9", image: require("../../assets/nicaragua.png"), country: "Nicaragua", buy: "263.1", sell: "300.3" },
    { id: "10", image: require("../../assets/china.png"), country: "China", buy: "1.725", sell: "2.234" },
];

export default function ExchangeRate({ clicksearch }) {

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
                        <Text style={{ color: "#989898", fontSize: 16, fontWeight: "semibold" }}>Country</Text>
                        <Text style={{ color: "#989898", fontSize: 16, fontWeight: "semibold" }}>Buy</Text>
                        <Text style={{ color: "#989898", fontSize: 16, fontWeight: "semibold" }}>Sell</Text>
                    </View>

                    <FlatList
                        style={{ paddingRight: 20 }}
                        data={interestratedata}
                        numColumns={1}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <View style={styles.card}>
                                <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                                    <Image source={item.image} style={styles.image} />
                                    <Text style={styles.country}>{item.country}</Text>
                                </View>

                                <View style={{flexDirection: "row", justifyContent: "space-between", width: "48%"}}>
                                    <Text style={styles.buy}>{item.buy}</Text>
                                    <Text style={styles.sell}>{item.sell}</Text>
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
    image: {
        width: 40,
        height: 30,
    },
    country: {
        fontSize: 16,
        color: "#343434",
        fontWeight: "semibold",
    },
    buy: {
        fontSize: 16,
        color: "#343434",
        fontWeight: "semibold",
    },
    sell: {
        fontSize: 16,
        color: "#3629B7",
        fontWeight: "semibold",
    },

});
