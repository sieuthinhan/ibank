import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, FlatList, Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const carddata = [
    { id: "1", card: "VISA **** **** **** 1234", balance: "10.000$" },
    { id: "2", card: "VISA **** **** **** 5678", balance: "20.000$" },
];

const transactiondata = [
    { id: "1", image: require("../assets/cardwhite.png"), trans: "Transfer via card number" },
    { id: "2", image: require("../assets/personwhite.png"), trans: "Transfer to the same bank" },
    { id: "3", image: require("../assets/bankwhite.png"), trans: "Transfer to another bank" },
];

const beneficiarydata = [
    { id: "1", image: require("../assets/plus.png") },
    { id: "2", image: require("../assets/emma.jpg"), name: "Emma" },
    { id: "3", image: require("../assets/justin.jpg"), name: "Justin" },
    { id: "4", image: require("../assets/emma.jpg"), name: "Amanda" },
];

const bankdata = [
    { id: "1", benebank: "Fifth Third" },
    { id: "2", benebank: "Bank of the West" },
    { id: "3", benebank: "Wells Fago" },
    { id: "4", benebank: "JP Morgan Chae" },
    { id: "5", benebank: "US bank" },
    { id: "6", benebank: "HSBS bank" },
    { id: "7", benebank: "City bank" },
    { id: "8", benebank: "Ame Express" },
];
const branchdata = [
    { id: "1", branch: "New York" },
];

export default function Transfer({ setbankselected, bankselected, clickhome, cardselected, setcardselected, name, setname, tobene, settobene, cardnumber, setcardnumber, amount, setamount, content, setcontent, clickconfirm1, clickconfirm2, balance, setbalance }) {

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

    const [card, setcard] = useState(false)
    const selectcard = () => {
        setcard(!card)
    }
    const [bank, setbank] = useState(false)
    const selectbank = () => {
        setbank(!bank)
    }
    const [branch, setbranch] = useState(false)
    const selectbranch = () => {
        setbranch(!branch)
    }

    const [branchselected, setbranchselected] = useState("")

    const [select, setselect] = useState(false)
    const handletick = (item) => {
        setselect(item)
    };

    const [checked, setchecked] = useState(false)
    const clickcheck = () => {
        setchecked(!checked)
    }


    const [colortrans, setcolortrans] = useState(false)
    const changecolortrans = (item) => {
        setcolortrans(item)
    }
    const [colorbene, setcolorbene] = useState(false)
    const changecolorbene = (item) => {
        setcolorbene(item)
    }

    const [transfernumber, settransfernumber] = useState(true)
    const clicktransfernumber = () => {
        settransfernumber(true)
        settransferbank(false)
    }
    const [transferbank, settransferbank] = useState(false)
    const clicktransferbank = () => {
        settransfernumber(false)
        settransferbank(true)
    }

    const [search, setsearch] = useState("")

    const filteredbankdata = bankdata.filter((item) =>
        item.benebank.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                <View style={styles.signin}>
                    <View style={{ width: "100%", height: "100%", overflow: "auto" }}>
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

                        <TouchableOpacity
                            activeOpacity={0.6}
                            onPress={clickhome}
                        >
                            <View style={styles.signin2}>
                                <Image
                                    source={require("../assets/backblack.png")}
                                    style={{ width: 30, height: 30 }}
                                />
                                <Text style={{ fontWeight: "bold", fontSize: 20, color: "black" }}>
                                    Transfer
                                </Text>
                            </View>
                        </TouchableOpacity>

                        <View style={{ width: "100%", alignItems: "center", paddingHorizontal: 30, paddingTop: 20, gap: 5 }}>
                            <TouchableOpacity
                                style={{ flexDirection: "row", justifyContent: "space-between", width: "100%", borderColor: "#CBCBCB", borderRadius: 15, borderWidth: 1, padding: 10 }}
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

                            {balance && (
                                <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold", alignSelf: "flex-start", marginLeft: 5 }}>
                                    Available balance : {balance}
                                </Text>
                            )}
                        </View>

                        <View style={{ width: "100%", padding: 30, gap: 10 }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Choose transaction</Text>
                            <FlatList
                                style={{ overflowX: "scroll" }}
                                data={transactiondata}
                                horizontal
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        onPress={() => {
                                            changecolortrans(item.id);
                                            if (item.trans === "Transfer to another bank") { clicktransferbank(); }
                                            else { clicktransfernumber(); }
                                        }}
                                        style={{
                                            width: 120, height: 100, padding: 20,
                                            backgroundColor: colortrans === item.id
                                                ? item.trans === "Transfer to another bank"
                                                    ? "#FFAF2A"
                                                    : "#3629B7"
                                                : "#E0E0E0"
                                            , borderRadius: 15, gap: 5, marginRight: 10
                                        }}
                                    >
                                        <Image
                                            source={item.image}
                                            style={{ width: 28, height: 23 }}
                                        />
                                        <Text style={{ color: "#FFFFFF", fontSize: 12, fontWeight: "semibold" }}>
                                            {item.trans}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>

                        <View style={{ width: "100%", padding: 30, gap: 10 }}>
                            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Choose beneficiary</Text>
                                <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>Find beneficiary</Text>
                            </View>

                            <FlatList
                                data={beneficiarydata}
                                horizontal
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        onPress={() => {
                                            changecolorbene(item.id);
                                            settobene(item.name)
                                        }}
                                        style={{ width: 100, height: 120, padding: 20, backgroundColor: colorbene === item.id ? "#3629B7" : "#FFFFFF", borderRadius: 15, gap: 5, alignItems: "center", justifyContent: "center", marginRight: 10 }}
                                    >
                                        <Image
                                            source={item.image}
                                            style={{ width: 60, height: 60, borderRadius: "50%" }}
                                        />
                                        <Text style={{ color: colorbene === item.id ? "#FFFFFF" : "#343434", fontSize: 14, fontWeight: "semibold" }}>
                                            {item.name}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>

                        <View style={{ width: "100%", height: "100%", alignItems: "center", marginTop: 20 }}>
                            <View style={styles.signin3}>
                                {transfernumber && (
                                    <>
                                        <TextInput
                                            placeholder='Name'
                                            placeholderTextColor={"#979797"}
                                            style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                            value={name}
                                            onChangeText={setname}
                                        />

                                        <TextInput
                                            placeholder='Card Number'
                                            placeholderTextColor={"#979797"}
                                            style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                            value={cardnumber}
                                            onChangeText={(text) => {
                                                const numericText = text.replace(/[^0-9]/g, '');
                                                setcardnumber(numericText);
                                            }}
                                        />

                                        <TextInput
                                            placeholder='Amount'
                                            placeholderTextColor={"#979797"}
                                            style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                            value={amount}
                                            onChangeText={(text) => {
                                                const numericText = text.replace(/[^0-9]/g, '');
                                                setamount(numericText);
                                            }}
                                        />

                                        <TextInput
                                            placeholder='Content'
                                            placeholderTextColor={"#979797"}
                                            style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                            value={content}
                                            onChangeText={setcontent}
                                        />

                                        <View style={{ flexDirection: "row", gap: 10, marginTop: 5 }}>
                                            <Pressable onPress={clickcheck}>
                                                <Image
                                                    style={{ width: 24, height: 24 }}
                                                    source={
                                                        !checked
                                                            ? require("../assets/checkbox.png")
                                                            : require("../assets/checked.png")
                                                    }
                                                />
                                            </Pressable>
                                            <Text style={{ color: "#979797", fontSize: 14, fontWeight: "bold" }}>Save to directory of beneficiary </Text>
                                        </View>

                                        <TouchableOpacity
                                            disabled={colortrans && colorbene && name && cardselected && cardnumber && amount && content && checked ? false : true}
                                            onPress={clickconfirm1}
                                            style={{
                                                backgroundColor: colortrans && colorbene && name && cardselected && cardnumber && amount && content && checked ? "#3629B7" : "#F2F1F9",
                                                borderRadius: 15,
                                                marginTop: 20,
                                                marginBottom: 20,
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
                                    </>
                                )}

                                {transferbank && (
                                    <>
                                        <TouchableOpacity
                                            activeOpacity={0.6}
                                            onPress={selectbank}
                                            style={{ alignItems: "center", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15, flexDirection: "row", justifyContent: "space-between", marginTop: 10, }}
                                        >
                                            <TextInput
                                                placeholder='Choose bank'
                                                placeholderTextColor={"#979797"}
                                                style={{ outlineStyle: "none" }}
                                                value={bankselected}
                                                editable={false}
                                                onChangeText={setbankselected}
                                            />

                                            <Image
                                                source={require("../assets/down.png")}
                                                style={{ width: 16, height: 16 }}
                                            />
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            activeOpacity={0.6}
                                            onPress={selectbranch}
                                            style={{ alignItems: "center", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15, flexDirection: "row", justifyContent: "space-between", marginTop: 10, }}
                                        >
                                            <TextInput
                                                placeholder='Choose branch'
                                                placeholderTextColor={"#979797"}
                                                style={{ outlineStyle: "none" }}
                                                value={branchselected}
                                                editable={false}
                                                onChangeText={setbranchselected}
                                            />

                                            <Image
                                                source={require("../assets/down.png")}
                                                style={{ width: 16, height: 16 }}
                                            />
                                        </TouchableOpacity>

                                        <TextInput
                                            placeholder='Name'
                                            placeholderTextColor={"#979797"}
                                            style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                            value={name}
                                            onChangeText={setname}
                                        />

                                        <TextInput
                                            placeholder='Card Number'
                                            placeholderTextColor={"#979797"}
                                            style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                            value={cardnumber}
                                            onChangeText={(text) => {
                                                const numericText = text.replace(/[^0-9]/g, '');
                                                setcardnumber(numericText);
                                            }}
                                        />

                                        <TextInput
                                            placeholder='Amount'
                                            placeholderTextColor={"#979797"}
                                            style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                            value={amount}
                                            onChangeText={(text) => {
                                                const numericText = text.replace(/[^0-9]/g, '');
                                                setamount(numericText);
                                            }}
                                        />

                                        <TextInput
                                            placeholder='Content'
                                            placeholderTextColor={"#979797"}
                                            style={{ marginTop: 10, outlineStyle: "none", borderColor: "#CBCBCB", borderWidth: 1, padding: 10, borderRadius: 15 }}
                                            value={content}
                                            onChangeText={setcontent}
                                        />

                                        <View style={{ flexDirection: "row", gap: 10, marginTop: 5 }}>
                                            <Pressable onPress={clickcheck}>
                                                <Image
                                                    style={{ width: 24, height: 24 }}
                                                    source={
                                                        !checked
                                                            ? require("../assets/checkbox.png")
                                                            : require("../assets/checked.png")
                                                    }
                                                />
                                            </Pressable>
                                            <Text style={{ color: "#979797", fontSize: 14, fontWeight: "bold" }}>Save to directory of beneficiary </Text>
                                        </View>

                                        <TouchableOpacity
                                            disabled={colortrans && colorbene && name && cardselected && cardnumber && amount && content && checked ? false : true}
                                            onPress={clickconfirm2}
                                            style={{
                                                backgroundColor: colortrans && colorbene && name && cardselected && cardnumber && amount && content && checked ? "#3629B7" : "#F2F1F9",
                                                borderRadius: 15,
                                                marginTop: 20,
                                                marginBottom: 20,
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
                                    </>
                                )}
                            </View>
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
                                                setbalance(item.balance);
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

                    {bank && (
                        <View style={{ position: "absolute", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", backgroundColor: "#79797980" }}>
                            <View style={{ borderRadius: 15, backgroundColor: "white", width: "80%", padding: 20, gap: 10 }}>
                                <TouchableOpacity
                                    style={{ position: "absolute", top: "1%", right: "3%", width: 20, height: 20, alignItems: "center", justifyContent: "center" }}
                                    activeOpacity={0.6}
                                    onPress={selectbank}
                                >
                                    <Text style={{ fontSize: 17, color: "#898989" }}>X</Text>
                                </TouchableOpacity>

                                <View style={{ width: "100%", alignItems: "center" }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                        Select beneficiary bank
                                    </Text>
                                </View>

                                <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                                    <Image
                                        source={require("../assets/search.png")}
                                        style={{ width: 16, height: 16 }}
                                    />
                                    <TextInput
                                        placeholder='search...'
                                        style={{ outlineStyle: "none" }}
                                        value={search}
                                        onChangeText={(e) => setsearch(e)}
                                    />
                                </View>

                                <FlatList
                                    style={{ paddingRight: 20 }}
                                    data={filteredbankdata}
                                    numColumns={1}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            activeOpacity={0.6}
                                            onPress={() => {
                                                handletick(item.id);
                                                setbankselected(item.benebank);
                                            }}
                                        >
                                            <View style={styles.card}>
                                                <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                                                    <Text style={{
                                                        fontSize: 16,
                                                        color: select === item.id ? "#3629B7" : "#343434",
                                                        fontWeight: "semibold",
                                                    }}>
                                                        {item.benebank}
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

                    {branch && (
                        <View style={{ position: "absolute", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", backgroundColor: "#79797980" }}>
                            <View style={{ borderRadius: 15, backgroundColor: "white", width: "80%", padding: 20, gap: 10 }}>
                                <TouchableOpacity
                                    style={{ position: "absolute", top: "1%", right: "3%", width: 20, height: 20, alignItems: "center", justifyContent: "center" }}
                                    activeOpacity={0.6}
                                    onPress={selectbranch}
                                >
                                    <Text style={{ fontSize: 17, color: "#898989" }}>X</Text>
                                </TouchableOpacity>

                                <View style={{ width: "100%", alignItems: "center" }}>
                                    <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                        Select branch
                                    </Text>
                                </View>

                                <FlatList
                                    style={{ paddingRight: 20 }}
                                    data={branchdata}
                                    numColumns={1}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            activeOpacity={0.6}
                                            onPress={() => {
                                                handletick(item.id);
                                                setbranchselected(item.branch);
                                            }}
                                        >
                                            <View style={styles.card}>
                                                <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                                                    <Text style={{
                                                        fontSize: 16,
                                                        color: select === item.id ? "#3629B7" : "#343434",
                                                        fontWeight: "semibold",
                                                    }}>
                                                        {item.branch}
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
        backgroundColor: '#fbfafaff',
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
        height: 400,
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
