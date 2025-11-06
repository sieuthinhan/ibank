import { Stack } from 'expo-router';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Carddetail({ clickaac, time }) {


    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                <View style={styles.signin}>
                    <View style={styles.signin1}>
                        <Text style={{ color: "black", fontSize: 15, }}>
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
                            onPress={clickaac}
                        >
                            <Image
                                source={require("../../assets/backblack.png")}
                                style={{ width: 30, height: 30 }}
                            />
                        </TouchableOpacity>

                        <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                            Card
                        </Text>
                    </View>

                    <View style={{ marginTop: 20, width: "100%", paddingHorizontal: 20 }}>
                        <View style={{ paddingVertical: 10, borderBottomColor: "#ECECEC", borderBottomWidth: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#898989", fontSize: 16 }}>Name</Text>
                            <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>Push Puttichai</Text>
                        </View>
                        <View style={{ paddingVertical: 10, borderBottomColor: "#ECECEC", borderBottomWidth: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#898989", fontSize: 16 }}>Card number</Text>
                            <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>**** **** 9018</Text>
                        </View>
                        <View style={{ paddingVertical: 10, borderBottomColor: "#ECECEC", borderBottomWidth: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#898989", fontSize: 16 }}>Valid from</Text>
                            <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>10/15</Text>
                        </View>
                        <View style={{ paddingVertical: 10, borderBottomColor: "#ECECEC", borderBottomWidth: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#898989", fontSize: 16 }}>Good thru</Text>
                            <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>10/20</Text>
                        </View>
                        <View style={{ paddingVertical: 10, borderBottomColor: "#ECECEC", borderBottomWidth: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                            <Text style={{ color: "#898989", fontSize: 16 }}>Available balance</Text>
                            <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>$10,000</Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        activeOpacity={0.6}
                        style={{ width: "100%", alignItems: "center", position: "absolute", bottom: "15%" }}
                    >
                        <Text style={{ color: "#FF4267", fontSize: 16 }}>Delete card</Text>
                    </TouchableOpacity>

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
        backgroundColor: '#FFFFFF',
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
        gap: 20,
        overflowY: "scroll",
    },

});
