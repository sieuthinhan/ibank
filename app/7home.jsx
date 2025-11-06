import { Stack } from 'expo-router';
import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const data = [
    { id: '1', title: 'Account and Card', image: require("../assets/wallet.png") },
    { id: '2', title: "Transfer", image: require("../assets/transfer.png") },
    { id: '3', title: 'Withdraw', image: require("../assets/withdraw.png") },
    { id: '4', title: 'Mobile prepaid', image: require("../assets/mobilebanking.png") },
    { id: '5', title: 'Pay the bill', image: require("../assets/bill.png") },
    { id: '6', title: 'Save online', image: require("../assets/save.png") },
    { id: '7', title: 'Credit card', image: require("../assets/creditcard.png") },
    { id: '8', title: 'Transaction report', image: require("../assets/file.png") },
    { id: '9', title: 'Beneficiary', image: require("../assets/contact.png") },
];

export default function Home({ clickcreditcard, clickbeneficiary, clicksaveonline, clickpaythebill, clickmobileprepaid, clickwithdraw, clickaac, clicktransreport, time, clicksetting, clicktransfer, clicklanguage, clicksearch, clickmessage, handleselect, select, sethome }) {

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                <View style={styles.signin}>
                    <View style={styles.signin1}>
                        <Text style={{ color: "white", fontSize: 15, }}>
                            {time}
                        </Text>
                        <View style={{ gap: 2, flexDirection: "row" }}>
                            <Image
                                source={require("../assets/mobilesignalwhite.png")}
                                style={{ width: 17, height: 11 }}
                            />
                            <Image
                                source={require("../assets/wifiwhite.png")}
                                style={{ width: 15, height: 11 }}
                            />
                            <Image
                                source={require("../assets/batterywhite.png")}
                                style={{ width: 24, height: 11 }}
                            />
                        </View>
                    </View>

                    <View style={styles.signin2}>
                        <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                            <Image
                                source={require("../assets/avatar.png")}
                                style={{ width: 50, height: 50, borderRadius: "50%" }}
                            />
                            <Text style={{ fontSize: 16, color: "white" }}>
                                Hi, Push Puttichai
                            </Text>
                        </View>

                        <TouchableOpacity
                            activeOpacity={0.6}
                            
                        >
                            <Image
                                source={require("../assets/noti.png")}
                                style={{ width: 26, height: 26 }}
                            />
                            <View style={{ position: "absolute", width: 15, height: 15, backgroundColor: "#FF4267", borderRadius: "50%", alignItems: "center", justifyContent: "center", top: -5, left: 15 }}>
                                <Text style={{ color: "white", fontSize: 10 }}>
                                    3
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.signin3}>
                        <View style={{ width: "100%", height: 190, alignItems: "center" }}>
                            <View style={{ width: "100%", height: 180, backgroundColor: "#1573FF", borderRadius: 10, zIndex: 2, overflow: "hidden", padding: 20 }}>
                                <View style={{ position: "absolute", borderRadius: "50%", backgroundColor: "#1E1671", width: 353, height: 347, left: "-40%", top: "-10%" }} />
                                <View style={{ position: "absolute", borderRadius: "50%", backgroundColor: "#4EB4FF", width: 190, height: 187, left: "70%", top: "-30%" }} />
                                <Image source={require("../assets/visa.png")} style={{ width: 46, height: 15, position: "absolute", top: "80%", left: "80%" }} />

                                <Text style={{ fontSize: 24, color: "white" }}>John Smith</Text>
                                <Text style={{ fontSize: 14, color: "white", marginTop: 35 }}>Amazon Platinium</Text>
                                <Text style={{ fontSize: 16, color: "white", marginTop: 5 }}>4756   • • • •  • • • •   9018</Text>
                                <Text style={{ fontSize: 20, color: "white", marginTop: 5 }}>$3.469.52</Text>
                            </View>

                            <View style={{ width: "85%", height: 185, backgroundColor: "#FF4267", borderRadius: 10, zIndex: 1, position: "absolute" }} />
                            <View style={{ width: "75%", height: "100%", backgroundColor: "#5655B9", borderRadius: 10, position: "absolute" }} />
                        </View>

                        <View style={{ marginTop: 10, width: "100%", overflow: "hidden", alignItems: "center" }}>
                            <FlatList
                                data={data}
                                numColumns={3}
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        style={styles.card}
                                        onPress={() => {
                                            handleselect(item.id);
                                            if (item.title === "Transfer") clicktransfer();
                                            if (item.title === "Transaction report") clicktransreport();
                                            if (item.title === "Account and Card") clickaac();
                                            if (item.title === "Withdraw") clickwithdraw();
                                            if (item.title === "Mobile prepaid") clickmobileprepaid();
                                            if (item.title === "Pay the bill") clickpaythebill();
                                            if (item.title === "Save online") clicksaveonline();
                                            if (item.title === "Beneficiary") clickbeneficiary();
                                            if (item.title === "Credit card") clickcreditcard();
                                        }}
                                    >
                                        <View style={{ alignItems: "center" }}>
                                            <Image source={item.image} style={styles.image} />
                                            <Text style={styles.title}>{item.title}</Text>
                                        </View>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    </View>

                    <View style={{ backgroundColor: "white", paddingVertical: 10, gap: 10, paddingHorizontal: 20, width: "100%", alignItems: "center", position: "absolute", bottom: 0 }}>
                        <View style={{ width: "100%", flexDirection: "row", gap: 40, justifyContent: "center" }}>
                            <TouchableOpacity
                                activeOpacity={0.6}
                            >
                                <View style={{ borderRadius: 20, flexDirection: "row", alignItems: "center", paddingVertical: 5, paddingHorizontal: 15, gap: 5, backgroundColor: "#3629B7" }}>
                                    <Image
                                        source={require("../assets/home.png")}
                                        style={{ width: 20, height: 20 }}
                                    />

                                    <Text style={{ color: "#FFFFFF", fontSize: 12 }}>Home</Text>
                                </View>
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={clicksearch}
                            >
                                <Image
                                    source={require("../assets/search.png")}
                                    style={{ width: 24, height: 24 }}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={clickmessage}
                            >
                                <Image
                                    source={require("../assets/mail.png")}
                                    style={{ width: 24, height: 24 }}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={clicksetting}
                            >
                                <Image
                                    source={require("../assets/setting.png")}
                                    style={{ width: 24, height: 24 }}
                                />
                            </TouchableOpacity>
                        </View>

                        <View style={{
                            backgroundColor: "#CACACA",
                            width: 134,
                            height: 5,
                            marginTop: 10,
                        }}
                        />
                    </View>   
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
        backgroundColor: '#3629B7',
    },
    signin1: {
        justifyContent: "space-between",
        paddingVertical: 10,
        paddingRight: 20,
        paddingLeft: 20,
        flexDirection: "row",
    },
    signin2: {
        padding: 20,
        paddingBottom: 0,
        paddingTop: 10,
        flexDirection: "row",
        gap: 15,
        alignItems: "center",
        justifyContent: "space-between",
    },
    signin3: {
        padding: 20,
        flex: 1,
        backgroundColor: "#f7f5f5ff",
        marginTop: 20,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        alignItems: "center",
    },

    card: {
        width: 85,
        height: 90,
        flexDirection: "column",
        gap: 10,
        padding: 10,
        margin: 5,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: "center",
        elevation: 3,
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },

    image: {
        width: 28,
        height: 28,
    },

    title: {
        fontSize: 12,
        textAlign: "center",
    },

});
