import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Paymentsuccess({ clicktransfer, tobene, amount, clickmain }) {


    return (
        <>
            <View style={{width: "100%", padding: 20, alignItems: "center"}}>
                <Image
                    source={require("../../assets/paymentsuccess.png")}
                    style={{ width: 327, height: 216 }}
                />

                <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold", marginTop: 20 }}>
                    Payment success!
                </Text>

                <Text style={{ color: "#343434", fontSize: 14, marginTop: 20, fontWeight: "bold" }}>
                    You have successfully paid mobile prepaid!
                </Text>

                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={clickmain}
                    style={{
                        backgroundColor: "#3629B7",
                        borderRadius: 15,
                        marginTop: 15,
                        width: "100%",
                        padding: 10,
                        alignItems: "center",
                        marginTop: 30,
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
        padding: 10,
        width: 327,
        height: 242,
        backgroundColor: "white",
        marginTop: 20,
        borderRadius: 15,
        shadowColor: "#3629B7",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 15,
        elevation: 8,
        alignItems: "center",
    },
    signin4: {
        width: "100%",
        flex: 1,
        marginTop: 100,
        backgroundColor: "#D2D5DBE5",
        padding: 5,
        alignItems: "center",
    },

});
