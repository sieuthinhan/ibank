import { Image, Text, View } from 'react-native';

export default function Account() {

    return (
        <View style={{ width: "100%", marginTop: 20, alignItems: "center", gap: 10 }}>
            <Image
                source={require("../../assets/avatar.png")}
                style={{ width: 100, height: 100, borderRadius: "50%" }}
            />

            <Text style={{ color: "#3629B7", fontSize: 16, fontWeight: "bold" }}>Push Puttichai</Text>

            <View style={{ width: "100%", paddingHorizontal: 20, paddingVertical: 10 }}>
                <View style={{ width: "100%", borderRadius: 15, shadowColor: "#3629B712", shadowRadius: 10, padding: 10, gap: 10 }}>
                    <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                        <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Account 1</Text>
                        <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>1900 8988 1234</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Avalable balance</Text>
                        <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>$20,000</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Branch</Text>
                        <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>New York</Text>
                    </View>
                </View>
            </View>

            <View style={{ width: "100%", paddingHorizontal: 20, paddingVertical: 10 }}>
                <View style={{ width: "100%", borderRadius: 15, shadowColor: "#3629B712", shadowRadius: 10, padding: 10, gap: 10 }}>
                    <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                        <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Account 2</Text>
                        <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>8988 1234</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Avalable balance</Text>
                        <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>$12,000</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Branch</Text>
                        <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>New York</Text>
                    </View>
                </View>
            </View>

            <View style={{ width: "100%", paddingHorizontal: 20, paddingVertical: 10 }}>
                <View style={{ width: "100%", borderRadius: 15, shadowColor: "#3629B712", shadowRadius: 10, padding: 10, gap: 10 }}>
                    <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                        <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>Account 3</Text>
                        <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>1900 1234 2222</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Avalable balance</Text>
                        <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>$230,000</Text>
                    </View>

                    <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between" }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Branch</Text>
                        <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>New York</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}
