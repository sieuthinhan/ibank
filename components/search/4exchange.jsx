import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const languagedata = [
    { id: "1", value: "VND", as: "( Viet Nam Dong )" },
    { id: "2", value: "HK$", as: "( Hong Kong Dollar )" },
    { id: "3", value: "USD", as: "( Dollar )" },
    { id: "4", value: "NT$", as: "( Taiwan Dollar )" },
    { id: "5", value: "J$", as: "( Jamaika Dollar )" },
    { id: "6", value: "KRM", as: "( Karma )" },
];

export default function Exchange({ clicksearch }) {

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

    const [from, setfrom] = useState("");
    const [to, setto] = useState("");
    const [selectlangfrom, setselectlangfrom] = useState(false);
    const [selectlangto, setselectlangto] = useState(false);
    const [selectedfrom, setselectedfrom] = useState("");
    const [selectedto, setselectedto] = useState("");
    const [selectfrom, setselectfrom] = useState(false);
    const [selectto, setselectto] = useState(false);

    const handleexchange = () => {
        setto(from * 1000);
    }

    const clickselectfrom = () => {
        setselectlangfrom(!selectlangfrom)
    }

    const clickselectto = () => {
        setselectlangto(!selectlangto)
    }

    const handletickfrom = (item) => {
        setselectfrom(item)
    };

    const handletickto = (item) => {
        setselectto(item)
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
                                Exchange
                            </Text>
                        </View>
                    </TouchableOpacity>

                    <View style={{ width: "100%", alignItems: "center", marginTop: 20 }}>
                        <Image
                            source={require("../../assets/exchangepage.png")}
                            style={{ width: "90%", height: 213 }}
                        />
                    </View>

                    <View style={{ width: "100%", alignItems: "center", marginTop: 20 }}>
                        <View style={styles.signin3}>
                            <View style={{ width: "100%", gap: 5 }}>
                                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>From</Text>
                                <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between", borderRadius: 15, borderColor: "#BFBFBF", borderWidth: 1, padding: 10 }}>
                                    <TextInput
                                        style={{ outlineStyle: "none" }}
                                        placeholder='Amount'
                                        placeholderTextColor={"#979797"}
                                        value={from}
                                        onChangeText={(text) => {
                                            const numericText = text.replace(/[^0-9]/g, '');
                                            setfrom(numericText);
                                        }}
                                        editable={selectedfrom && selectedto ? true : false}
                                    />
                                    <View style={{ flexDirection: "row", gap: 20 }}>
                                        <Text style={{ color: "#979797", height: "90%" }}>|</Text>
                                        <TextInput
                                            placeholder='USD'
                                            placeholderTextColor={"#979797"}
                                            style={{ width: 30, outlineStyle: "none" }}
                                            editable={false}
                                            value={selectedfrom}
                                        />
                                        <TouchableOpacity
                                            activeOpacity={0.6}
                                            onPress={clickselectfrom}
                                        >
                                            <Image
                                                source={require("../../assets/down.png")}
                                                style={{ width: 12, height: 24 }}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>

                            <View style={{ width: "100%", alignItems: "center", marginTop: 10 }}>
                                <Image
                                    source={require("../../assets/arrowdown.png")}
                                    style={{ width: 24, height: 24 }}
                                />
                            </View>

                            <View style={{ width: "100%", gap: 5 }}>
                                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>To</Text>
                                <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between", borderRadius: 15, borderColor: "#BFBFBF", borderWidth: 1, padding: 10 }}>
                                    <TextInput
                                        style={{ outlineStyle: "none" }}
                                        placeholder='Amount'
                                        placeholderTextColor={"#979797"}
                                        value={to}
                                        onChangeText={setto}
                                        editable={false}
                                    />
                                    <View style={{ flexDirection: "row", gap: 20 }}>
                                        <Text style={{ color: "#979797", height: "90%" }}>|</Text>
                                        <TextInput
                                            placeholder='USD'
                                            placeholderTextColor={"#979797"}
                                            style={{ width: 30, outlineStyle: "none" }}
                                            editable={false}
                                            value={selectedto}
                                        />
                                        <TouchableOpacity
                                            activeOpacity={0.6}
                                            onPress={clickselectto}
                                        >
                                            <Image
                                                source={require("../../assets/down.png")}
                                                style={{ width: 12, height: 24 }}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                {selectedfrom && (
                                    selectedto && (
                                        <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 5 }}>
                                            <Text style={{ color: "#3629B7", fontSize: 14, fontWeight: "bold" }}>Currency rate</Text>
                                            <Text style={{ color: "#343434", fontSize: 14, fontWeight: "bold" }}>1 {selectedfrom} = 1000 {selectedto}</Text>
                                        </View>
                                    )
                                )}
                            </View>

                            <View style={{ width: "100%", alignItems: "center" }}>
                                <View style={{ width: 24, height: 24 }} />
                            </View>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={handleexchange}
                                style={{
                                    backgroundColor: from ? "#3629B7" : "#F2F1F9",
                                    borderRadius: 15,
                                    marginTop: 20,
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
                                    Exchange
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


                    {selectlangfrom && (
                        <View style={{ position: "absolute", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", backgroundColor: "#79797980" }}>
                            <View style={{ borderRadius: 15, backgroundColor: "white", width: "80%", padding: 20, gap: 10 }}>
                                <TouchableOpacity
                                    style={{ position: "absolute", top: "1%", right: "3%", width: 20, height: 20, alignItems: "center", justifyContent: "center" }}
                                    activeOpacity={0.6}
                                    onPress={clickselectfrom}
                                >
                                    <Text style={{ fontSize: 17, color: "#898989" }}>X</Text>
                                </TouchableOpacity>

                                <View style={{ width: "100%", alignItems: "center" }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                        Select the currency
                                    </Text>
                                </View>

                                <FlatList
                                    style={{ paddingRight: 20 }}
                                    data={languagedata}
                                    numColumns={1}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            activeOpacity={0.6}
                                            onPress={() => {
                                                handletickfrom(item.id);
                                                setselectedfrom(item.value);
                                            }}
                                        >
                                            <View style={styles.card}>
                                                <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                                                    <Text style={{
                                                        fontSize: 16,
                                                        color: selectfrom === item.id ? "#3629B7" : "#343434",
                                                        fontWeight: "semibold",
                                                    }}>
                                                        {item.value}
                                                    </Text>
                                                    <Text style={{
                                                        fontSize: 16,
                                                        color: selectfrom === item.id ? "#3629B7" : "#343434",
                                                        fontWeight: "semibold",
                                                    }}>
                                                        {item.as}
                                                    </Text>
                                                </View>

                                                {selectfrom === item.id && (
                                                    <Image
                                                        source={require("../../assets/tick.png")}
                                                        style={{ width: 16, height: 16 }}
                                                    />
                                                )}
                                            </View>
                                        </TouchableOpacity>
                                    )}
                                />
                            </View>
                        </View>
                    )}

                    {selectlangto && (
                        <View style={{ position: "absolute", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", backgroundColor: "#79797980" }}>
                            <View style={{ borderRadius: 15, backgroundColor: "white", width: "80%", padding: 20, gap: 10 }}>
                                <TouchableOpacity
                                    style={{ position: "absolute", top: "1%", right: "3%", width: 20, height: 20, alignItems: "center", justifyContent: "center" }}
                                    activeOpacity={0.6}
                                    onPress={clickselectto}
                                >
                                    <Text style={{ fontSize: 17, color: "#898989" }}>X</Text>
                                </TouchableOpacity>

                                <View style={{ width: "100%", alignItems: "center" }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                        Select the currency
                                    </Text>
                                </View>

                                <FlatList
                                    style={{ paddingRight: 20 }}
                                    data={languagedata}
                                    numColumns={1}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            activeOpacity={0.6}
                                            onPress={() => {
                                                handletickto(item.id);
                                                setselectedto(item.value);
                                            }}
                                        >
                                            <View style={styles.card}>
                                                <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                                                    <Text style={{
                                                        fontSize: 16,
                                                        color: selectto === item.id ? "#3629B7" : "#343434",
                                                        fontWeight: "semibold",
                                                    }}>
                                                        {item.value}
                                                    </Text>
                                                    <Text style={{
                                                        fontSize: 16,
                                                        color: selectto === item.id ? "#3629B7" : "#343434",
                                                        fontWeight: "semibold",
                                                    }}>
                                                        {item.as}
                                                    </Text>
                                                </View>

                                                {selectto === item.id && (
                                                    <Image
                                                        source={require("../../assets/tick.png")}
                                                        style={{ width: 16, height: 16 }}
                                                    />
                                                )}
                                            </View>
                                        </TouchableOpacity>
                                    )}
                                />
                            </View>
                        </View>
                    )}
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
        backgroundColor: "white",
        width: "90%",
        height: 334,
        borderRadius: 30,
        shadowColor: "#3629B7",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 15,
        elevation: 8,
        gap: 10,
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
    value: {
        fontSize: 16,
        color: "#343434",
        fontWeight: "semibold",
    },
    as: {
        fontSize: 16,
        color: "#343434",
        fontWeight: "semibold",
    },

});
