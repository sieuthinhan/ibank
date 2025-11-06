import { Dimensions, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Main({ clickotp, handletick, select, changecolorbene, changecolor, handleselect, color, card, colorbene, amountdata, phonenumber, setphonenumber, beneficiarydata, selectcard, carddata, time, setbankselected, bankselected, clickhome, cardselected, setcardselected, name, setname, tobene, settobene, cardnumber, setcardnumber, amount, setamount, content, setcontent, clickconfirm1, clickconfirm2, balance, setbalance, phone, setphone }) {

    return (
        <>
            <TouchableOpacity
                activeOpacity={0.6}
                onPress={clickhome}
            >
                <View style={styles.signin2}>
                    <Image
                        source={require("../../assets/backblack.png")}
                        style={{ width: 30, height: 30 }}
                    />
                    <Text style={{ fontWeight: "bold", fontSize: 20, color: "black" }}>
                        Mobile prepaid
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
                        source={require("../../assets/down.png")}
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

                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold", marginTop: 10 }}>Phone number</Text>

                <TextInput
                    style={styles.textinput}
                    value={phonenumber}
                    placeholder='Phone number'
                    placeholderTextColor={"#979797"}
                    onChangeText={(text) => {
                        const numericText = text.replace(/[^0-9]/g, '');
                        setphone(numericText);
                        setphonenumber(numericText);
                    }}
                />

                <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold", marginTop: 10 }}>Choose amount</Text>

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
                                setamount(item.amount)
                            }}
                            style={{ backgroundColor: color === item.id ? "#3629B7" : "#FFFFFF", width: 100, height: 60, shadowColor: "#0000000D", borderRadius: 15, alignItems: "center", justifyContent: "center", gap: 10, padding: 10, margin: 5, elevation: 3, shadowOpacity: 1, shadowRadius: 10 }}
                        >
                            <Text style={{ color: color === item.id ? "#FFFFFF" : "#989898", fontSize: 16 }}>{item.amount}</Text>
                        </TouchableOpacity>
                    )}
                />
            </View>

            <View style={{ width: "100%", height: "100%", alignItems: "center", marginTop: 20, paddingHorizontal: 20 }}>
                <TouchableOpacity
                    disabled={colorbene && cardselected && color && phone ? false : true}
                    onPress={clickotp}
                    style={{
                        backgroundColor: colorbene && cardselected && color && phone ? "#3629B7" : "#F2F1F9",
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
    textinput: {
        padding: 10,
        border: "#CBCBCB 1px solid",
        borderRadius: 15,
        width: "100%",
        height: 44,
        flexDirection: "row",
        alignItems: "center",
        outline: "none"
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
