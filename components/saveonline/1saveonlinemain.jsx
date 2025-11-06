import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Saveonlinemain({ clickmanagement, clickadd, clickwaterbill, clickelectricbill, clickpaymenthistory, time, clicksetting, clickexchange, clicklanguage, clickexchangerate, clickhome, clickmessage, clickbranch, clickinterestrate }) {

    return (
        <>
            <View style={styles.signin2}>
                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={clickhome}
                >
                    <Image
                        source={require("../../assets/backblack.png")}
                        style={{ width: 30, height: 30 }}
                    />
                </TouchableOpacity>

                <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                    Save online
                </Text>
            </View>

            <View style={styles.signin3}>
                <TouchableOpacity
                    style={{ width: "100%" }}
                    activeOpacity={0.6}
                    onPress={() => {
                        clickadd();
                    }}
                >
                    <View style={styles.grid}>
                        <View style={{ gap: 5 }}>
                            <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Add</Text>
                            <Text style={{ color: "#979797", fontSize: 14, fontWeight: "semibold" }}>Add new save online account</Text>
                        </View>

                        <Image
                            source={require("../../assets/add.png")}
                            style={{ width: 80, height: 70 }}
                        />
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    style={{ width: "100%" }}
                    activeOpacity={0.6}
                    onPress={clickmanagement}
                >
                    <View style={styles.grid}>
                        <View style={{ gap: 5 }}>
                            <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Management</Text>
                            <Text style={{ color: "#979797", fontSize: 14, fontWeight: "semibold" }}>Manage your save online account</Text>
                        </View>

                        <Image
                            source={require("../../assets/management.png")}
                            style={{ width: 80, height: 70 }}
                        />
                    </View>
                </TouchableOpacity>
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
        alignItems: "center",
        gap: 10,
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
    }

});
