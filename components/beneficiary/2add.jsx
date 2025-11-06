import { useState } from 'react';
import { Dimensions, FlatList, Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const transactiondata = [
    { id: "1", image: require("../../assets/cardwhite.png"), trans: "Transfer via card number" },
    { id: "2", image: require("../../assets/personwhite.png"), trans: "Transfer to the same bank" },
    { id: "3", image: require("../../assets/bankwhite.png"), trans: "Transfer to another bank" },
];

const avatardata = [
    { id: "1", image: require("../../assets/avatar.png") },
    { id: "2", image: require("../../assets/emma.jpg") },
    { id: "3", image: require("../../assets/justin.jpg") },
    { id: "4", image: require("../../assets/harper.jpg") },
    { id: "5", image: require("../../assets/olivia.jpg") },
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

export default function Add({ clicksave, setbranchselected, branchselected, setavatarselected, avatarselected, clickmain, carddata, time, setbankselected, bankselected, clickhome, cardselected, setcardselected, name, setname, tobene, settobene, cardnumber, setcardnumber, amount, setamount, content, setcontent, clickconfirm1, clickconfirm2, balance, setbalance }) {

    const [avatar, setavatar] = useState(false)
    const selectavatar = () => {
        setavatar(!avatar)
    }
    const [bank, setbank] = useState(false)
    const selectbank = () => {
        setbank(!bank)
    }
    const [branch, setbranch] = useState(false)
    const selectbranch = () => {
        setbranch(!branch)
    }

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

    const [transfernumber, settransfernumber] = useState(false)
    const clicktransfernumber = () => {
        settransfernumber(true)
        settransferbank(false)
    }
    const [transferbank, settransferbank] = useState(true)
    const clicktransferbank = () => {
        settransfernumber(false)
        settransferbank(true)
    }

    return (
        <View style={{ width: "100%", height: "100%" }}>
            <TouchableOpacity
                activeOpacity={0.6}
                onPress={clickmain}
            >
                <View style={styles.signin2}>
                    <Image
                        source={require("../../assets/backblack.png")}
                        style={{ width: 30, height: 30 }}
                    />
                    <Text style={{ fontWeight: "bold", fontSize: 20, color: "black" }}>
                        Add new
                    </Text>
                </View>
            </TouchableOpacity>

            <View style={{ width: "100%", alignItems: "center", paddingTop: 10, gap: 10 }}>
                <TouchableOpacity

                    activeOpacity={0.6}
                    onPress={selectavatar}
                >
                    {avatarselected && (
                        <>
                            <Image
                                source={avatarselected}
                                style={{ width: 120, height: 120, borderRadius: "50%" }}
                            />
                            <View
                                style={{ position: "absolute", bottom: 0, right: 0, width: 30, height: 30, backgroundColor: "#3629B7", borderRadius: "50%", alignItems: "center", justifyContent: "center", padding: 10 }}
                            >
                                <Image
                                    source={require("../../assets/edit.png")}
                                    style={{ width: 20, height: 20 }}
                                />
                            </View>
                        </>
                    )}

                    {!avatarselected && (
                        <View style={{ backgroundColor: "#F2F1F9", width: 120, height: 120, borderRadius: "50%", alignItems: "center", justifyContent: "center" }}>
                            <Image
                                source={require("../../assets/personwhite.png")}
                                style={{ width: 60, height: 60 }}
                            />
                            <View
                                style={{ position: "absolute", bottom: 0, right: 0, width: 30, height: 30, backgroundColor: "#3629B7", borderRadius: "50%", alignItems: "center", justifyContent: "center", padding: 10 }}
                            >
                                <Text style={{ color: "white", fontSize: 30, fontWeight: "light", marginBottom: 10 }}>+</Text>
                            </View>
                        </View>
                    )}
                </TouchableOpacity>

                <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>
                    Push Puttichai
                </Text>
            </View>

            <View style={{ width: "100%", padding: 10, gap: 10 }}>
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

            <View style={{ width: "100%", height: "100%", alignItems: "center" }}>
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
                                                ? require("../../assets/checkbox.png")
                                                : require("../../assets/checked.png")
                                        }
                                    />
                                </Pressable>
                                <Text style={{ color: "#979797", fontSize: 14, fontWeight: "bold" }}>Save to directory of beneficiary </Text>
                            </View>

                            <TouchableOpacity
                                disabled={colortrans && name && cardnumber && amount && content && checked ? false : true}

                                style={{
                                    backgroundColor: colortrans && name && cardnumber && amount && content && checked ? "#3629B7" : "#F2F1F9",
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
                                    source={require("../../assets/down.png")}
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
                                    source={require("../../assets/down.png")}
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

                            <TouchableOpacity
                                disabled={colortrans && name && bankselected && cardnumber ? false : true}
                                onPress={clicksave}
                                style={{
                                    backgroundColor: colortrans && name && bankselected && cardnumber ? "#3629B7" : "#F2F1F9",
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
                                    Save to directory
                                </Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>
            </View>

            {
                avatar && (
                    <View style={{ position: "absolute", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", backgroundColor: "#79797980" }}>
                        <View style={{ borderRadius: 15, backgroundColor: "white", width: "80%", padding: 20, gap: 10 }}>
                            <TouchableOpacity
                                style={{ position: "absolute", top: "1%", right: "3%", width: 20, height: 20, alignItems: "center", justifyContent: "center" }}
                                activeOpacity={0.6}
                                onPress={selectavatar}
                            >
                                <Text style={{ fontSize: 17, color: "#898989" }}>X</Text>
                            </TouchableOpacity>

                            <View style={{ width: "100%", alignItems: "center" }}>
                                <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                    Select available avatar
                                </Text>
                            </View>

                            <FlatList
                                style={{ paddingRight: 20 }}
                                data={avatardata}
                                numColumns={3}
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        onPress={() => {
                                            handletick(item.id);
                                            setavatarselected(item.image);
                                        }}
                                    >
                                        <View style={styles.card}>
                                            <View style={{ flexDirection: "row", gap: 10, alignItems: "center", padding: 5, borderColor: select === item.id && "#3629B7" }}>
                                                <Image
                                                    source={item.image}
                                                    style={{ width: 60, height: 60 }}
                                                />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    </View>
                )
            }

            {
                bank && (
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

                            <FlatList
                                style={{ paddingRight: 20 }}
                                data={bankdata}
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
                )
            }

            {
                branch && (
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
                )
            }
        </View >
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
        paddingHorizontal: 20,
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
