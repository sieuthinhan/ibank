import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Management({ clickmain, clickadd, clickwaterbill, clickelectricbill, clickpaymenthistory, time, clicksetting, clickexchange, clicklanguage, clickexchangerate, clickhome, clickmessage, clickbranch, clickinterestrate }) {

    const managementdata = [
        { id: 1, account: "1900 8988 5456", from: "02/11/2019", to: "02/11/2020", timedeposit: "12 months", interestrate: "5%" },
        { id: 2, account: "1900 8112 5222", from: "02/11/2019", to: "02/11/2020", timedeposit: "12 months", interestrate: "5%" },
        { id: 3, account: "4411 0000 1234", from: "02/11/2019", to: "02/11/2020", timedeposit: "12 months", interestrate: "5%" },
    ]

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
                    Management
                </Text>
            </View>

            <FlatList
                style={styles.signin3}
                data={managementdata}
                numColumns={1}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View
                        activeOpacity={0.6}
                        style={styles.grid}
                    >
                        <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                            <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                Account
                            </Text>
                            <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                {item.account}
                            </Text>
                        </View>
                        <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                                From
                            </Text>
                            <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>
                                {item.from}
                            </Text>
                        </View>
                        <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                                To
                            </Text>
                            <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>
                                {item.to}
                            </Text>
                        </View>
                        <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                                Time deposit
                            </Text>
                            <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>
                                {item.timedeposit}
                            </Text>
                        </View>
                        <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                                Interest rate
                            </Text>
                            <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>
                                {item.interestrate}
                            </Text>
                        </View>
                    </View>
                )}
            />
        </>
    );
}

const styles = StyleSheet.create({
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
        gap: 10,
    },
    grid: {
        width: "100%",
        padding: 10,
        shadowColor: "#3629B7",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 15,
        elevation: 8,
        marginBottom: 20,
    }

});
