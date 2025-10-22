import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function Faceid({ seeface, see, clickconfirm }) {

    return (
        <>
            <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold", marginLeft: 20, marginBottom: 5 }}>Use Face ID to verify transaction</Text>
            <TouchableOpacity
                activeOpacity={0.6}
                onPress={seeface}
                style={{ width: "100%", alignItems: "center", justifyContent: "center", marginTop: 5 }}>
                <Image
                    source={require("../../assets/faceid.png")}
                    style={{ width: 64, height: 64 }}
                />
            </TouchableOpacity>

            <View style={{ width: "100%", paddingHorizontal: 20, alignItems: "center" }}>
                <TouchableOpacity
                    onPress={clickconfirm}
                    disabled={see ? false : true}
                    style={{
                        backgroundColor: see ? "#3629B7" : "#F2F1F9",
                        borderRadius: 15,
                        marginTop: 10,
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
        </>
    );
}