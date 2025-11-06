import { Stack } from 'expo-router';
import { useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Withdraw({ clickverify, handleselect, phone, setphone, clickhome, time, cardselected, setcardselected, carddata }) {

    const [color, setcolor] = useState(false)
    const changecolor = (item) => {
        setcolor(item)
    }

    const amountdata = [
        { id: '1', amount: '$10' },
        { id: '2', amount: '$50' },
        { id: '3', amount: '$100' },
        { id: '4', amount: '$150' },
        { id: '5', amount: '$200' },
        { id: '6', amount: 'Other' },
    ];

    const [phonenumber, setphonenumber] = useState("")

    const [card, setcard] = useState(false)
    const selectcard = () => {
        setcard(!card)
    }
    const [select, setselect] = useState(false)
    const handletick = (item) => {
        setselect(item)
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
                        <TouchableOpacity
                            activeOpacity={0.6}
                            onPress={() => {
                                clickhome();
                                setphonenumber("");
                            }}
                        >
                            <Image
                                source={require("../assets/backblack.png")}
                                style={{ width: 30, height: 30 }}
                            />
                        </TouchableOpacity>

                        <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                            Withdraw
                        </Text>
                    </View>

                    <View style={{ marginTop: 20, width: "100%", paddingHorizontal: 20 }}>
                        <Image
                            source={require("../assets/confirmsuccess.png")}
                            style={{ width: 342, height: 188 }}
                        />

                        <TouchableOpacity
                            style={{ flexDirection: "row", justifyContent: "space-between", width: "100%", borderColor: "#CBCBCB", borderRadius: 15, borderWidth: 1, padding: 10, marginTop: 30 }}
                            activeOpacity={0.6}
                            onPress={selectcard}
                        >
                            <TextInput
                                placeholder='Choose account / card'
                                placeholderTextColor={"#979797"}
                                style={{ outlineStyle: "none" }}
                                editable={false}
                                value={cardselected}
                                onChangeText={setcardselected}
                            />
                            <Image
                                source={require("../assets/down.png")}
                                style={{ width: 12, height: 24 }}
                            />
                        </TouchableOpacity>

                        <View
                            style={styles.textinput}
                        >
                            {phonenumber > 0 && (
                                <Text style={{ fontSize: 14, marginRight: 10 }}>
                                    (+84)
                                </Text>
                            )}

                            <TextInput
                                style={{ fontSize: 14, outlineStyle: "none" }}
                                placeholder="Phone number"
                                placeholderTextColor={"#979797"}
                                value={phonenumber}
                                onChangeText={(text) => {
                                    const numericText = text.replace(/[^0-9]/g, '');
                                    setphonenumber(numericText);
                                }}
                            />
                        </View>

                        <Text style={{ color: "#979797", fontSize: 12, marginTop: 20 }}>Choose amount</Text>

                        <FlatList
                            data={amountdata}
                            numColumns={3}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    activeOpacity={0.6}
                                    onPress={() => {
                                        handleselect(item.id);
                                        changecolor(item.id);
                                    }}
                                    style={{ backgroundColor: color === item.id ? "#3629B7" : "#FFFFFF", width: 100, height: 60, shadowColor: "#0000000D", borderRadius: 15, alignItems: "center", justifyContent: "center", gap: 10, padding: 10, margin: 5, elevation: 3, shadowOpacity: 1, shadowRadius: 10 }}
                                >
                                    <Text style={{ color: color === item.id ? "#FFFFFF" : "#989898", fontSize: 16 }}>{item.amount}</Text>
                                </TouchableOpacity>
                            )}
                        />

                        <TouchableOpacity
                            disabled={color && cardselected && phonenumber ? false : true}
                            onPress={clickverify}
                            style={{
                                backgroundColor: color && cardselected && phonenumber ? "#3629B7" : "#F2F1F9",
                                borderRadius: 15,
                                marginTop: 30,
                                marginBottom: 20,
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
                                Verify
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {card && (
                        <View style={{ position: "absolute", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", backgroundColor: "#79797980" }}>
                            <View style={{ borderRadius: 15, backgroundColor: "white", width: "80%", padding: 20, gap: 10 }}>
                                <TouchableOpacity
                                    style={{ position: "absolute", top: "1%", right: "3%", width: 20, height: 20, alignItems: "center", justifyContent: "center" }}
                                    activeOpacity={0.6}
                                    onPress={selectcard}
                                >
                                    <Text style={{ fontSize: 17, color: "#898989" }}>X</Text>
                                </TouchableOpacity>

                                <View style={{ width: "100%", alignItems: "center" }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                        Select account/ card
                                    </Text>
                                </View>

                                <FlatList
                                    style={{ paddingRight: 20 }}
                                    data={carddata}
                                    numColumns={1}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            activeOpacity={0.6}
                                            onPress={() => {
                                                handletick(item.id);
                                                setcardselected(item.card);
                                            }}
                                        >
                                            <View style={styles.card}>
                                                <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                                                    <Text style={{
                                                        fontSize: 16,
                                                        color: select === item.id ? "#3629B7" : "#343434",
                                                        fontWeight: "semibold",
                                                    }}>
                                                        {item.card}
                                                    </Text>
                                                </View>

                                                {select === item.id && (
                                                    <Image
                                                        source={require("../assets/tick.png")}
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
    textinput: {
        padding: 10,
        border: "#CBCBCB 1px solid",
        borderRadius: 15,
        width: "100%",
        height: 44,
        marginTop: 20,
        flexDirection: "row",
        alignItems: "center",
    },

});
