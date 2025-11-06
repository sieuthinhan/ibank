import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Main({ clickadd, Transfertoanotherbankdata, Transfertothesamebankdata, Transferviacardnumberdata, clickhome }) {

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
                    Beneficiary
                </Text>
            </View>

            <Text style={{ marginTop: 20, marginLeft: 20, color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                Transfer via card number
            </Text>
            <FlatList
                style={styles.signin3}
                data={Transferviacardnumberdata}
                numColumns={1}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View
                        activeOpacity={0.6}
                        style={styles.grid}
                    >
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                            <Image
                                source={item.avatar}
                                style={{ width: 40, height: 40, borderRadius: "50%" }}
                            />
                            <View>
                                <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                    {item.name}
                                </Text>
                                <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold" }}>
                                    {item.phone}
                                </Text>
                            </View>
                        </View>
                    </View>
                )}
            />

            <Text style={{ marginLeft: 20, color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                Transfer to the same bank
            </Text>
            <FlatList
                style={styles.signin3}
                data={Transfertothesamebankdata}
                numColumns={1}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View
                        activeOpacity={0.6}
                        style={styles.grid}
                    >
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                            <Image
                                source={item.avatar}
                                style={{ width: 40, height: 40, borderRadius: "50%" }}
                            />
                            <View>
                                <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                    {item.name}
                                </Text>
                                <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold" }}>
                                    {item.phone}
                                </Text>
                            </View>
                        </View>
                    </View>
                )}
            />

            <Text style={{ marginLeft: 10, color: "#979797", fontSize: 12, fontWeight: "bold" }}>
                Transfer to another bank
            </Text>
            <FlatList
                style={styles.signin3}
                data={Transfertoanotherbankdata}
                numColumns={1}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View
                        activeOpacity={0.6}
                        style={styles.grid}
                    >
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                            <Image
                                source={item.avatar}
                                style={{ width: 40, height: 40, borderRadius: "50%" }}
                            />
                            <View>
                                <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>
                                    {item.name}
                                </Text>
                                <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold" }}>
                                    {item.phone}
                                </Text>
                            </View>
                        </View>
                    </View>
                )}
            />

            <TouchableOpacity
                style={{ position: "absolute", bottom: 30, right: 20, width: 50, height: 50, backgroundColor: "#3629B7", borderRadius: "50%", alignItems: "center", justifyContent: "center", padding: 10 }}
                activeOpacity={0.6}
                onPress={clickadd}
            >
                <Text style={{ color: "white", fontSize: 50, fontWeight: "light", marginBottom: 10 }}>+</Text>
            </TouchableOpacity>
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
        paddingHorizontal: 20,
        backgroundColor: "white",
        width: "100%",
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
