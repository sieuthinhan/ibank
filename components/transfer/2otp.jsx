import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Otp({ setotp, otp, clickfinger }) {

    return (
        <>
            <View style={{ width: "100%", gap: 5, paddingHorizontal: 20 }}>
                <Text style={{ color: "#989898", fontSize: 12, fontWeight: "bold" }}>Get OTP to verify transaction</Text>
                <View style={{ width: "100%", flexDirection: "row", gap: 10, alignItems: "center" }}>
                    <TextInput
                        placeholder='OTP'
                        placeholderTextColor={"#CACACA"}
                        style={{ outlineStyle: "none", color: "#343434", fontSize: 14, fontWeight: "semibold", borderColor: "#989898", borderWidth: 1, borderRadius: 15, padding: 10, color: "#343434", fontSize: 14, fontWeight: "bold" }}
                        value={otp}
                        onChangeText={(text) => {
                            const numericText = text.replace(/[^0-9]/g, '');
                            setotp(numericText);
                        }}
                    />

                    <TouchableOpacity
                        activeOpacity={0.6}
                        style={{
                            backgroundColor: otp ? "#FFFFFF" : "#3629B7",
                            borderRadius: 15,
                            padding: 10,
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Text
                            style={{
                                color: "#FFFFFF",
                                fontSize: 16,
                                fontWeight: "semibold",
                            }}
                        >
                            Get OTP
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={{ width: "100%", paddingHorizontal: 20, alignItems: "center" }}>
                <TouchableOpacity
                    disabled={otp && otp.length === 4 ? false : true}
                    onPress={clickfinger}
                    style={{
                        backgroundColor: otp && otp.length === 4 ? "#3629B7" : "#F2F1F9",
                        borderRadius: 15,
                        marginTop: 30,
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
