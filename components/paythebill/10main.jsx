import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Electric from "./2electric";
import Internet from "./5internet";

const { width, height } = Dimensions.get('window');

export default function Main({ clickcheckelectricbill, clickelectricpayment, internetdata, electricdata, clickpayinternetbill, clickinternetpayment, select, handleselect, clickinternetbill, clickmobilebill, clickwaterbill, clickelectricbill, electricbill, waterbill, mobilebill, internetbill, clickpaythebill, time, clicksetting, clickexchange, clicklanguage, clickexchangerate, clickhome, clickmessage, clickbranch, clickinterestrate }) {

    return (
        <>
            <View style={styles.signin2}>
                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={clickpaythebill}
                >
                    <Image
                        source={require("../../assets/backblack.png")}
                        style={{ width: 30, height: 30 }}
                    />
                </TouchableOpacity>

                <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                    Payment history
                </Text>
            </View>

            <View style={{ width: "100%", paddingHorizontal: 20, flexDirection: "row", gap: 10, alignItems: "center", overflowX: "scroll", marginTop: 10 }}>
                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={clickelectricbill}
                    style={{ backgroundColor: electricbill ? "#3629B7" : "#F2F1F9", width: 100, height: 40, borderRadius: 15, alignItems: "center", justifyContent: "center" }}
                >
                    <Text style={{ color: electricbill ? "#FFFFFF" : "#343434", fontSize: 16 }}>Electric</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={clickwaterbill}
                    style={{ backgroundColor: waterbill ? "#3629B7" : "#F2F1F9", width: 100, height: 40, borderRadius: 15, alignItems: "center", justifyContent: "center" }}
                >
                    <Text style={{ color: waterbill ? "#FFFFFF" : "#343434", fontSize: 16 }}>Water</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={clickmobilebill}
                    style={{ backgroundColor: mobilebill ? "#3629B7" : "#F2F1F9", width: 100, height: 40, borderRadius: 15, alignItems: "center", justifyContent: "center" }}
                >
                    <Text style={{ color: mobilebill ? "#FFFFFF" : "#343434", fontSize: 16 }}>Mobile</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={clickinternetbill}
                    style={{ backgroundColor: internetbill ? "#3629B7" : "#F2F1F9", width: 100, height: 40, borderRadius: 15, alignItems: "center", justifyContent: "center" }}
                >
                    <Text style={{ color: internetbill ? "#FFFFFF" : "#343434", fontSize: 16 }}>Internet</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.signin3}>
                {electricbill && (
                    <Electric
                        electricdata={electricdata}
                        clickelectricpayment={clickelectricpayment}
                        clickcheckelectricbill={clickcheckelectricbill}
                    />
                )}
                {waterbill && (
                    <Electric
                        electricdata={electricdata}
                    />
                )}
                {mobilebill && (
                    <Electric
                        electricdata={electricdata}
                    />
                )}
                {internetbill && (
                    <Internet
                        internetdata={internetdata}
                        clickinternetpayment={clickinternetpayment}
                        clickpayinternetbill={clickpayinternetbill}
                    />
                )}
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
        paddingHorizontal: 20,
        marginTop: 10,
        width: "100%",
        alignItems: "center",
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
