import { Dimensions, FlatList, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Internet({ clickinternetpayment, internetdata, clickpayinternetbill }) {

    return (
        <FlatList
            data={internetdata}
            style={{ width: "100%" }}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <TouchableOpacity
                    activeOpacity={0.6}
                    style={{ width: "100%", padding: 10, gap: 10, shadowColor: "#3629B7", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 15, elevation: 8, marginTop: 15 }}
                    onPress={() => {
                        if (item.status === "Successfully") clickinternetpayment();
                        if (item.status === "Unsuccessfully") clickpayinternetbill();
                    }}
                >
                    <View style={{ alignItems: "center", flexDirection: "row", justifyContent: "space-between" }}>
                        <Text style={{ color: "#343434", fontSize: 16, fontWeight: "bold" }}>{item.month}</Text>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>{item.date}</Text>
                    </View>

                    <View style={{ alignItems: "center", flexDirection: "row", justifyContent: "space-between" }}>
                        <View style={{ alignItems: "center", flexDirection: "row", gap: 5 }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Status</Text>
                            <Text style={{ color: item.status === "Unsuccessfully" ? "#FF4267" : "#3629B7", fontSize: 12, fontWeight: "bold" }}>{item.status}</Text>
                        </View>

                        <View style={{ alignItems: "center", flexDirection: "row", gap: 5 }}>
                            <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Amount</Text>
                            <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>{item.amount}</Text>
                        </View>
                    </View>

                    <View style={{ alignItems: "center", flexDirection: "row", gap: 5 }}>
                        <Text style={{ color: "#979797", fontSize: 12, fontWeight: "bold" }}>Company</Text>
                        <Text style={{ color: "#3629B7", fontSize: 12, fontWeight: "bold" }}>{item.company}</Text>
                    </View>
                </TouchableOpacity>
            )}
        />
    );
}
