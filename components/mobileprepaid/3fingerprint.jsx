import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function Fingerprint({ clickconfirm, faceid, clicktouch, touch}) {

    return (
        <>
            <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold", marginLeft: 20, marginBottom: 5 }}>Use Finger Prints to verify transaction</Text>
            <TouchableOpacity
                activeOpacity={0.6}
                onPress={clicktouch}
                style={{ width: "100%", alignItems: "center", justifyContent: "center", marginTop: 5 }}>
                <Image
                    source={require("../../assets/fingerprint.png")}
                    style={{ width: 64, height: 64 }}
                />
            </TouchableOpacity>

            <View style={{ width: "100%", paddingHorizontal: 20, alignItems: "center" }}>
                <TouchableOpacity
                    disabled={touch ? false : true}
                    onPress={clickconfirm}
                    style={{
                        backgroundColor: touch ? "#3629B7" : "#F2F1F9",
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
