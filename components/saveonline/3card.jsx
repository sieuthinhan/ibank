import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Card({ setcardselected, clickcarddetail, clickadd }) {

    return (
        <>
            <View style={styles.signin2}>
                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={clickadd}
                >
                    <Image
                        source={require("../../assets/backblack.png")}
                        style={{ width: 30, height: 30 }}
                    />
                </TouchableOpacity>

                <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                    Choose card
                </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20, alignItems: "center" }}>

                <View style={{ width: "100%", padding: 20 }}>
                    <TouchableOpacity
                        activeOpacity={0.6}
                        onPress={setcardselected("4756   • • • •  • • • •   9018")}
                        style={{ width: "100%", height: 180, backgroundColor: "#1573FF", borderRadius: 10, zIndex: 2, overflow: "hidden", padding: 20 }}
                    >
                        <View style={{ position: "absolute", borderRadius: "50%", backgroundColor: "#1E1671", width: 353, height: 347, left: "-40%", top: "-10%" }} />
                        <View style={{ position: "absolute", borderRadius: "50%", backgroundColor: "#4EB4FF", width: 190, height: 187, left: "70%", top: "-30%" }} />
                        <Image source={require("../../assets/visa.png")} style={{ width: 46, height: 15, position: "absolute", top: "80%", left: "80%" }} />

                        <Text style={{ fontSize: 24, color: "white" }}>John Smith</Text>
                        <Text style={{ fontSize: 14, color: "white", marginTop: 35 }}>Amazon Platinium</Text>
                        <Text style={{ fontSize: 16, color: "white", marginTop: 5 }}>4756   • • • •  • • • •   9018</Text>
                        <Text style={{ fontSize: 20, color: "white", marginTop: 5 }}>$3.469.52</Text>
                    </TouchableOpacity>
                </View>

                <View style={{ width: "100%", paddingHorizontal: 20 }}>
                    <TouchableOpacity
                        activeOpacity={0.6}
                        onPress={setcardselected("4756   • • • •  • • • •   9018")}
                        style={{ width: "100%", height: 180, backgroundColor: "#FFC256", borderRadius: 10, zIndex: 2, overflow: "hidden", padding: 20 }}
                    >
                        <View style={{ position: "absolute", borderRadius: "50%", backgroundColor: "#FFAF2A", width: 353, height: 347, left: "-35%", top: "-43%" }} />
                        <View style={{ position: "absolute", borderRadius: "50%", backgroundColor: "#FFCA73", width: 190, height: 187, left: "-17%", top: "-53%" }} />
                        <View style={{ position: "absolute", borderRadius: "50%", backgroundColor: "#FFCA73", width: 22, height: 22, left: "50%", top: "35%" }} />
                        <View style={{ position: "absolute", borderRadius: "50%", backgroundColor: "#FFCA73", width: 55, height: 55, left: "35%", top: "60%" }} />
                        <Image source={require("../../assets/mastercard.png")} style={{ width: 47, height: 28, position: "absolute", top: "75%", left: "80%" }} />

                        <Text style={{ fontSize: 24, color: "white" }}>John Smith</Text>
                        <Text style={{ fontSize: 14, color: "white", marginTop: 35 }}>Amazon Platinium</Text>
                        <Text style={{ fontSize: 16, color: "white", marginTop: 5 }}>4756   • • • •  • • • •   9018</Text>
                        <Text style={{ fontSize: 20, color: "white", marginTop: 5 }}>$3.469.52</Text>
                    </TouchableOpacity>
                </View>

                <View style={{ width: "100%", padding: 20, marginTop: 40 }}>
                    <TouchableOpacity
                        activeOpacity={0.6}
                        style={{ borderColor: "#A8A3D7", borderStyle: "dashed", borderWidth: 2, width: "100%", padding: 10, alignItems: "center" }}
                    >
                        <Text style={{ color: "#A8A3D7", fontSize: 14 }}>Add new card</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </>
    );
}

const styles = StyleSheet.create({

    signin2: {
        alignSelf: "flex-start",
        padding: 15,
        paddingBottom: 0,
        flexDirection: "row",
        gap: 15,
    },

});
