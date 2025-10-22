import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, FlatList, Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Bankofamerica({ clickmessage, clicklanguage, clickexchangerate, clickhome, clicksearch, clickbranch, clickinterestrate }) {

    function getCurrentTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        return `${hours}:${minutes}`;
    }
    const [time, setTime] = useState(getCurrentTime());

    useEffect(() => {
        setInterval(() => {
            setTime(getCurrentTime());
        }, 1000);
    }, []);

    const [boadata, setboadata] = useState([
        { id: "1", date: "8/10/2018", boamess: "Did you attempt transaction on debit card ending in 0000 at Mechan1 in NJ for $1,200? Reply YES or NO", reply: "Yes" },
        { id: "2", date: "8/10/2018", boamess: "Bank of America : 256486 is your authorization code which expires in 10 minutes. If you didn't request the code. Call : 18009898 for assistance", reply: "Thanks!" },
    ]);

    const [type, settype] = useState(false)
    const clicktype = () => {
        settype(true)
    }
    const [send, setsend] = useState("")
    const clicksend = () => {
        if (!send.trim()) return;

        const newid = (boadata.length + 1).toString();

        const newitem = {
            id: newid,
            date: new Date().toLocaleDateString(),
            boamess: "",
            reply: send,
        }

        setboadata([...boadata, newitem]);
        setsend("")
        settype(false)
    }

    const handleSpace = () => {
        setsend(() => {
            return send + " ";
        });
    };

    const handlePress = (txt) => {
        setsend(() => {
            return send + txt;
        });
    };

    const handleDelete = () => {
        setsend(() => {
            if (send.length > 0) return send.slice(0, -1);
            return send;
        });
    };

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
                            onPress={clickmessage}
                        >
                            <Image
                                source={require("../../assets/backblack.png")}
                                style={{ width: 30, height: 30 }}
                            />
                        </TouchableOpacity>

                        <Text style={{ fontWeight: "bold", fontSize: 20, color: "#343434" }}>
                            Bank of America
                        </Text>
                    </View>

                    <FlatList
                        style={styles.signin3}
                        data={boadata}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => {
                            const parts = item.boamess.split(/(:\s*\d+)/);

                            return (
                                <View
                                    style={{ width: "100%", gap: 10 }}
                                >
                                    <View style={{ width: "100%", alignItems: "center" }}>
                                        <Text style={{ color: "#989898", fontSize: 12, fontWeight: 500 }}>
                                            {item.date}
                                        </Text>
                                    </View>

                                    <View style={{ width: "80%", backgroundColor: "#F2F1F9", padding: item.boamess === "" ? 0 : 16, borderRadius: 15 }}>
                                        <Text style={{ color: "#343434", fontWeight: 500, fontSize: 14 }}>
                                            {parts.map((part, index) => {
                                                if (/: *\d+/.test(part)) {
                                                    return (
                                                        <Text key={index} style={{ color: "#3629B7" }}>
                                                            {part}
                                                        </Text>
                                                    );
                                                }
                                                return <Text key={index}>{part}</Text>;
                                            })}
                                        </Text>
                                    </View>

                                    <View style={{ width: "100%" }}>
                                        <View style={{ alignSelf: "flex-end", width: "auto", backgroundColor: "#3629B7", padding: 16, borderRadius: 15 }}>
                                            <Text style={{ color: "#FFFFFF", fontWeight: 500, fontSize: 14, textAlign: "right" }}>
                                                {item.reply}
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            )
                        }}
                    />

                    <View style={{ backgroundColor: "white", paddingTop: 10, paddingBottom: 20, gap: 10, paddingHorizontal: 20, width: "100%", alignItems: "center", bottom: 0 }}>
                        <View style={{ width: "100%", flexDirection: "row", gap: 20, justifyContent: "center" }}>
                            <Pressable
                                style={{ width: "80%", borderRadius: 15, borderColor: "#CBCBCB", borderWidth: 1, padding: 10, }}
                                onPress={clicktype}
                            >
                                <TextInput
                                    placeholder='Type something....'
                                    placeholderTextColor={"#CACACA"}
                                    style={{ outlineStyle: "none" }}
                                    value={send}
                                    onChangeText={setsend}
                                />
                            </Pressable>

                            <TouchableOpacity
                                disabled={type ? false : true}
                                activeOpacity={0.6}
                                style={{ alignItems: "center", justifyContent: "center", backgroundColor: type ? "#3629B7" : "#F2F1F9", borderRadius: "50%", width: 44, height: 44 }}
                                onPress={clicksend}
                            >
                                <Image
                                    source={require("../../assets/rightarrow.png")}
                                    style={{ width: 20, height: 20 }}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {type && (
                        <View style={styles.signin4}>
                            {[
                                ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
                                ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
                                ["⇪", "z", "x", "c", "v", "b", "n", "m", "delete"],
                                ['123', 'space', 'return'],
                            ].map((row, rowIndex) => (
                                <View key={rowIndex} style={{ flexDirection: "row", gap: 5, marginBottom: 5, width: "100%", justifyContent: "center" }}>
                                    {row.map((item, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            activeOpacity={0.6}
                                            style={
                                                item === 'delete' || item === "⇪" ? styles.key1
                                                    : item === "123" || item === "return" ? styles.key2
                                                        : item === "space" ? styles.space
                                                            : styles.key}
                                            onPress={() => {
                                                if (item === 'delete') { handleDelete(); }
                                                else if (item === 'space') { handleSpace(); }
                                                else if (item === 'return') { send + "" }
                                                else { handlePress(item); }
                                            }}
                                        >
                                            {item === 'delete' ? <Image source={require("../../assets/delete.png")} style={{ width: 23, height: 18 }} />
                                                : <Text style={{ fontSize: 17 }}>{item}</Text>}
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            ))}

                            <View style={{ width: "100%", justifyContent: "space-between", flexDirection: "row", padding: 20 }}>
                                <Image
                                    source={require("../../assets/emoj.png")}
                                    style={{ width: 26, height: 26 }}
                                />

                                <Image
                                    source={require("../../assets/mic.png")}
                                    style={{ width: 25, height: 25 }}
                                />
                            </View>
                        </View>
                    )}

                    <View style={{
                        backgroundColor: "#000000",
                        width: 134,
                        height: 5,
                        position: "absolute",
                        bottom: 5,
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
        padding: 20,
        backgroundColor: "white",
        marginTop: 10,
        width: "100%",
        gap: 20,
        overflowY: "scroll",
    },
    grid: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        padding: 10,
        shadowColor: "#3629B7",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 15,
        elevation: 8,
    },
    signin4: {
        width: "100%",
        backgroundColor: "#D2D5DBE5",
        padding: 5,
        alignItems: "center",
    },
    number: {
        flex: 1,
        height: 48,
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 5,
        cursor: "pointer",
    },
    symbol: {
        flex: 1,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 5,
        cursor: "pointer",
    },
    key: {
        width: 32,
        height: 42,
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "white",
    },
    key1: {
        width: 42,
        height: 42,
        borderRadius: 5,
        backgroundColor: "#ACB4BE",
        alignItems: "center",
        justifyContent: "center",
    },
    space: {
        width: 182,
        height: 42,
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "white",
    },
    key2: {
        width: 87,
        height: 42,
        borderRadius: 5,
        backgroundColor: "#ACB4BE",
        alignItems: "center",
        justifyContent: "center",
    },

});
