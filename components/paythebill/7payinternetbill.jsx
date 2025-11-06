import { Stack } from 'expo-router';
import { useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Internetbill from "./8internetbill";
import Transactionsuccess from "./9transactionsuccess";

const { width, height } = Dimensions.get('window');

export default function Payinternetbill({ clickpaymenthistory, time }) {

    const [billcode, setbillcode] = useState("")
    const [companyselected, setcompanyselected] = useState("")
    const companydata = [
        { id: "1", company: "Capi Telecom" },
    ];

    const [company, setcompany] = useState(false)
    const selectcompany = () => {
        setcompany(!company)
    }

    const [select, setselect] = useState(false)
    const handletick = (item) => {
        setselect(item)
    };

    const [paythebill, setpaythebill] = useState(true)
    const [internetbill, setinternetbill] = useState(false)
    const [transactionsuccess, settransactionsuccess] = useState(false)

    const clickpaythebill = () => {
        setpaythebill(true)
        setinternetbill(false)
        settransactionsuccess(false)
    }
    const clickinternetbill = () => {
        setinternetbill(true)
        setpaythebill(false)
        settransactionsuccess(false)
    }
    const clicktransactionsuccess = () => {
        settransactionsuccess(true)
        setpaythebill(false)
        setinternetbill(false)
    }

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                <View style={styles.signin}>
                    <View style={styles.signin1}>
                        <Text style={{ color: "black", fontSize: 15 }}>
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

                    {paythebill && (
                        <>
                            <View style={styles.signin2}>
                                <TouchableOpacity
                                    activeOpacity={0.6}
                                    onPress={clickpaymenthistory}
                                >
                                    <Image
                                        source={require("../../assets/backblack.png")}
                                        style={{ width: 30, height: 30 }}
                                    />
                                </TouchableOpacity>

                                <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                                    Pay the bill
                                </Text>
                            </View>

                            <View style={styles.signin3}>
                                <TouchableOpacity
                                    style={{ flexDirection: "row", justifyContent: "space-between", width: "100%", borderColor: "#CBCBCB", borderRadius: 15, borderWidth: 1, padding: 10 }}
                                    activeOpacity={0.6}
                                    onPress={selectcompany}
                                >
                                    <TextInput
                                        placeholder='Choose company'
                                        placeholderTextColor={"#979797"}
                                        style={{ outlineStyle: "none" }}
                                        editable={false}
                                        value={companyselected}
                                        onChangeText={setcompanyselected}
                                    />
                                    <Image
                                        source={require("../../assets/down.png")}
                                        style={{ width: 12, height: 24 }}
                                    />
                                </TouchableOpacity>

                                <View style={{ width: "100%", gap: 10 }}>
                                    <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                                        Type internet bill code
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
                                    disabled={billcode && companyselected ? false : true}
                                    onPress={clickinternetbill}
                                    style={{
                                        backgroundColor: billcode && companyselected ? "#3629B7" : "#F2F1F9",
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

                            {company && (
                                <View style={{ position: "absolute", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", backgroundColor: "#79797980" }}>
                                    <View style={{ borderRadius: 15, backgroundColor: "white", width: "80%", padding: 20, gap: 10 }}>
                                        <TouchableOpacity
                                            style={{ position: "absolute", top: "1%", right: "3%", width: 20, height: 20, alignItems: "center", justifyContent: "center" }}
                                            activeOpacity={0.6}
                                            onPress={selectcompany}
                                        >
                                            <Text style={{ fontSize: 17, color: "#898989" }}>X</Text>
                                        </TouchableOpacity>

                                        <View style={{ width: "100%", alignItems: "center" }}>
                                            <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                                Select company
                                            </Text>
                                        </View>

                                        <FlatList
                                            style={{ paddingRight: 20 }}
                                            data={companydata}
                                            numColumns={1}
                                            keyExtractor={(item) => item.id}
                                            renderItem={({ item }) => (
                                                <TouchableOpacity
                                                    activeOpacity={0.6}
                                                    onPress={() => {
                                                        handletick(item.id);
                                                        setcompanyselected(item.company);
                                                    }}
                                                >
                                                    <View style={styles.card}>
                                                        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                                                            <Text style={{
                                                                fontSize: 16,
                                                                color: select === item.id ? "#3629B7" : "#343434",
                                                                fontWeight: "semibold",
                                                            }}>
                                                                {item.company}
                                                            </Text>
                                                        </View>

                                                        {select === item.id && (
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
                        </>
                    )}

                    {internetbill && (
                        <Internetbill
                            clickpaythebill={clickpaythebill}
                            clicktransactionsuccess={clicktransactionsuccess}
                        />
                    )}

                    {transactionsuccess && (
                        <Transactionsuccess
                            clickpaymenthistory={clickpaymenthistory}
                        />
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
