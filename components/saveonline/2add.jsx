import { useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Add({ clicksuccess, setcardselected, cardselected, clickmain, clickcard }) {

    const timedepositdata = [
        { id: "1", timedeposit: "3 months (Interest rate 4%)", rate: "4%/ 3 months" },
        { id: "2", timedeposit: "6 months (Interest rate 4.5%)", rate: "4.5%/ 6 months" },
        { id: "3", timedeposit: "12 months (Interest rate 5%)", rate: "5%/ 12 months" },
        { id: "4", timedeposit: "16 months (Interest rate 5.5%)", rate: "5.5%/ 16 months" },
        { id: "5", timedeposit: "24 months (Interest rate 6%)", rate: "6%/ 24 months" },
    ];

    const [timeselected, settimeselected] = useState("")
    const [amount, setamount] = useState("")
    const [rate, setrate] = useState("")

    const [select, setselect] = useState(false)
    const handletick = (item) => {
        setselect(item)
    };

    const [timedeposit, settimedeposit] = useState(false)
    const selecttimedeposit = () => {
        settimedeposit(!timedeposit)
    }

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
            <View style={styles.signin2}>
                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={clickmain}
                >
                    <Image
                        source={require("../../assets/backblack.png")}
                        style={{ width: 30, height: 30 }}
                    />
                </TouchableOpacity>

                <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                    Add
                </Text>
            </View>

            <View style={{ width: "100%", paddingHorizontal: 20 }}>
                <Image
                    source={require("../../assets/addpage.png")}
                    style={{ width: "100%", height: 234 }}
                />
            </View>

            <View style={styles.signin3}>
                <View style={{ width: "100%" }}>
                    <TouchableOpacity
                        style={{ flexDirection: "row", justifyContent: "space-between", width: "100%", borderColor: "#CBCBCB", borderRadius: 15, borderWidth: 1, padding: 10 }}
                        activeOpacity={0.6}
                        onPress={clickcard}
                    >
                        <TextInput
                            placeholder='Choose account/ card'
                            placeholderTextColor={"#979797"}
                            style={{ outlineStyle: "none" }}
                            editable={false}
                            value={cardselected}
                            onChangeText={setcardselected}
                        />
                    </TouchableOpacity>
                    {cardselected && (
                        <View style={{ width: "100%", paddingHorizontal: 15 }}>
                            <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>
                                Available balance: 10000$
                            </Text>
                        </View>
                    )}
                </View>

                <View style={{width: "100%"}}>
                    <TouchableOpacity
                        style={{ flexDirection: "row", justifyContent: "space-between", width: "100%", borderColor: "#CBCBCB", borderRadius: 15, borderWidth: 1, padding: 10 }}
                        activeOpacity={0.6}
                        onPress={selecttimedeposit}
                    >
                        <TextInput
                            placeholder='Choose time deposit'
                            placeholderTextColor={"#979797"}
                            style={{ outlineStyle: "none", width: "100%" }}
                            editable={false}
                            value={timeselected}
                            onChangeText={settimeselected}
                        />
                    </TouchableOpacity>
                    {timeselected && (
                        <View style={{ width: "100%", paddingHorizontal: 15 }}>
                            <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>
                                Interest rate {rate}
                            </Text>
                        </View>
                    )}
                </View>

                <TouchableOpacity
                    style={{ width: "100%", borderColor: "#CBCBCB", borderRadius: 15, borderWidth: 1, padding: 10 }}
                    activeOpacity={0.6}
                >
                    <View style={{ flexDirection: "row" }}>
                        {amount && (
                            <Text>
                                $
                            </Text>
                        )}

                        <TextInput
                            placeholder='Amount (At least $1000)'
                            placeholderTextColor={"#979797"}
                            style={{ outlineStyle: "none" }}
                            value={amount}
                            onChangeText={(text) => {
                                const numericText = text.replace(/[^0-9]/g, '');
                                setamount(numericText);
                            }}
                        />
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    disabled={cardselected && timeselected && amount < 10000 ? false : true}
                    onPress={clicksuccess}
                    style={{
                        backgroundColor: cardselected && timeselected && amount < 10000 ? "#3629B7" : "#F2F1F9",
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
                        Verify
                    </Text>
                </TouchableOpacity>
            </View>

            {timedeposit && (
                <View style={{ position: "absolute", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", backgroundColor: "#79797980" }}>
                    <View style={{ borderRadius: 15, backgroundColor: "white", width: "80%", padding: 20, gap: 10 }}>
                        <TouchableOpacity
                            style={{ position: "absolute", top: "1%", right: "3%", width: 20, height: 20, alignItems: "center", justifyContent: "center" }}
                            activeOpacity={0.6}
                            onPress={selecttimedeposit}
                        >
                            <Text style={{ fontSize: 17, color: "#898989" }}>X</Text>
                        </TouchableOpacity>

                        <View style={{ width: "100%", alignItems: "center" }}>
                            <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                Choose time deposit
                            </Text>
                        </View>

                        <FlatList
                            style={{ paddingRight: 20 }}
                            data={timedepositdata}
                            numColumns={1}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    activeOpacity={0.6}
                                    onPress={() => {
                                        handletick(item.id);
                                        settimeselected(item.timedeposit);
                                        setrate(item.rate);
                                    }}
                                >
                                    <View style={styles.card}>
                                        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                                            <Text style={{
                                                fontSize: 16,
                                                color: select === item.id ? "#3629B7" : "#343434",
                                                fontWeight: "semibold",
                                            }}>
                                                {item.timedeposit}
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
