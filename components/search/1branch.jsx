import { Stack } from 'expo-router';
import { useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const branchdata = [
    { id: "1", image: require("../../assets/location.png"), name: "Bank 1656 Union Street", distance: "50 m" },
    { id: "2", image: require("../../assets/location.png"), name: "Bank Secaucus", distance: "1,2 km" },
    { id: "3", image: require("../../assets/location.png"), name: "Bank 1657 Riverside Drive", distance: "5,3 km" },
    { id: "4", image: require("../../assets/location.png"), name: "Bank Rutherford", distance: "70m" },
    { id: "5", image: require("../../assets/location.png"), name: "Bank 1656 Union Street", distance: "30m" },
];

export default function Branch({ time, clicksearch }) {

    const [search, setsearch] = useState("")
    const clickx = () => {
        setsearch("")
    }
    const filteredbranchdata = branchdata.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.distance.toLowerCase().includes(search.toLowerCase())
    );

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
                                Branch
                            </Text>
                        </View>
                    </TouchableOpacity>

                    <View style={{ width: "100%", position: "absolute", top: "14%", left: "-35%" }}>
                        <Image
                            source={require("../../assets/map.png")}
                            style={{ width: 584, height: 458 }}
                            resizeMode="cover"
                        />
                    </View>

                    <Image
                        source={require("../../assets/location.png")}
                        style={{ width: 24, height: 24, position: "absolute", top: "18%", left: "6%" }}
                    />
                    <Image
                        source={require("../../assets/location.png")}
                        style={{ width: 24, height: 24, position: "absolute", top: "44%", left: "9%" }}
                    />
                    <Image
                        source={require("../../assets/location.png")}
                        style={{ width: 24, height: 24, position: "absolute", top: "25%", left: "65%" }}
                    />
                    <Image
                        source={require("../../assets/location.png")}
                        style={{ width: 24, height: 24, position: "absolute", top: "42%", left: "52%" }}
                    />
                    <Image
                        source={require("../../assets/location.png")}
                        style={{ width: 24, height: 24, position: "absolute", top: "48%", left: "80%" }}
                    />
                    <Image
                        source={require("../../assets/gps.png")}
                        style={{ width: 30, height: 30, position: "absolute", top: "34%", left: "35%" }}
                    />

                    <View style={styles.signin3}>
                        <View style={{
                            backgroundColor: "#BCBCBC80",
                            width: 36,
                            height: 4,
                            position: "absolute",
                            top: 5,
                            left: "45%",
                            borderRadius: 100,
                        }}
                        />

                        <View style={{ borderColor: "#BFBFBF", borderRadius: 15, borderWidth: 1, width: "100%", padding: 10, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                            <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                                <Image
                                    source={require("../../assets/search.png")}
                                    style={{ width: 16, height: 16 }}
                                />
                                <TextInput
                                    placeholder='search...'
                                    style={{ outlineStyle: "none" }}
                                    value={search}
                                    onChangeText={(e) => setsearch(e)}
                                />
                            </View>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={clickx}
                            >
                                <Text style={{ fontSize: 16, fontWeight: "bold" }}>X</Text>
                            </TouchableOpacity>
                        </View>

                        <FlatList
                            style={{ marginTop: 20 }}
                            data={filteredbranchdata}
                            numColumns={1}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                <View style={styles.card}>
                                    <View style={{ gap: 10, flexDirection: "row" }}>
                                        <Image source={item.image} style={styles.image} />
                                        <Text style={styles.name}>{item.name}</Text>
                                    </View>
                                    <Text style={styles.distance}>{item.distance}</Text>
                                </View>
                            )}
                        />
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
        width: 20,
        height: 20,
    },
    name: {
        fontSize: 16,
        color: "#343434",
        fontWeight: "semibold",
    },
    distance: {
        fontSize: 12,
        color: "#979797",
        fontWeight: "semibold",
    },

});
