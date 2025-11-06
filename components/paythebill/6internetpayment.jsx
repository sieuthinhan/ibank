import { Stack } from 'expo-router';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Internetpayment({ clickpaymenthistory, clickinternetbill, clickmobilebill, clickwaterbill, clickelectricbill, electricbill, waterbill, mobilebill, internetbill, clickpaythebill, time }) {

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
                            Internet payment
                        </Text>
                    </View>

                    <View style={styles.signin3}>
                        <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Name</Text>
                            <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold" }}>Jackson Maine</Text>
                        </View>

                        <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Address</Text>
                            <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold", textAlign: "right"}}>
                                403 East 4th Street, <br />
                                Santa Ana</Text>
                        </View>

                        <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Phone number</Text>
                            <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold" }}>+8424599721</Text>
                        </View>

                        <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Code</Text>
                            <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold" }}>#2343543</Text>
                        </View>

                        <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>From</Text>
                            <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold" }}>01/10/2019</Text>
                        </View>

                        <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>To</Text>
                            <Text style={{ color: "#343434", fontSize: 12, fontWeight: "bold" }}>01/11/2019</Text>
                        </View>

                        <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 16, fontWeight: "bold" }}>Internet fee</Text>
                            <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>$50</Text>
                        </View>

                        <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#979797", fontSize: 16, fontWeight: "bold" }}>Tax</Text>
                            <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>$10</Text>
                        </View>
                        
                        <View style={{ width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>TOTAL</Text>
                            <Text style={{ color: "#FF4267", fontSize: 24, fontWeight: "bold" }}>$60</Text>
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
    }

});
