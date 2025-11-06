import { Stack } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import Main from "../components/beneficiary/1main";
import Add from "../components/beneficiary/2add";
import Save from "../components/beneficiary/3save";

const { width, height } = Dimensions.get('window');

export default function Beneficiary({ time, clickhome, carddata, setbankselected, bankselected, cardselected, setcardselected, name, setname, cardnumber, setcardnumber, amount, setamount, content, setcontent }) {

    const Transferviacardnumberdata = [
        { id: 1, avatar: require("../assets/avatar.png"), name: "Push", phone: "12788980890" },
        { id: 2, avatar: require("../assets/olivia.jpg"), name: "Olivia", phone: "0345976231" },
    ]
    const Transfertothesamebankdata = [
        { id: 1, avatar: require("../assets/justin.jpg"), name: "Alexander", phone: "12788980890" },
        { id: 2, avatar: require("../assets/harper.jpg"), name: "Harper", phone: "0345976231" },
    ]
    const Transfertoanotherbankdata = [
        { id: 1, avatar: require("../assets/avatar.png"), name: "Thomas", phone: "12788980890" },
        { id: 2, avatar: require("../assets/harper.jpg"), name: "Sanmatha", phone: "0345976231" },
        { id: 3, avatar: require("../assets/justin.jpg"), name: "Justin Biber", phone: "12788980890" },
    ]

    const [main, setmain] = useState(true)
    const [add, setadd] = useState(false)
    const [save, setsave] = useState(false)

    const clickmain = () => {
        setmain(true)
        setadd(false)
        setsave(false)
    }
    const clickadd = () => {
        setmain(false)
        setadd(true)
        setsave(false)
    }
    const clicksave = () => {
        setsave(true)
        setadd(false)
    }

    const [branchselected, setbranchselected] = useState("")
    const [avatarselected, setavatarselected] = useState("")

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                <View style={styles.signin}>
                    <View style={styles.signin1}>
                        <Text style={{ color: "black", fontSize: 15 }}>
                            {time}
                        </Text>
                        <View style={{ gap: 2, flexDirection: "row" }}>
                            <Image
                                source={require("../assets/mobilesignalblack.png")}
                                style={{ width: 17, height: 11 }}
                            />
                            <Image
                                source={require("../assets/wifiblack.png")}
                                style={{ width: 15, height: 11 }}
                            />
                            <Image
                                source={require("../assets/batteryblack.png")}
                                style={{ width: 24, height: 11 }}
                            />
                        </View>
                    </View>

                    {main && (
                        <Main
                            Transferviacardnumberdata={Transferviacardnumberdata}
                            Transfertothesamebankdata={Transfertothesamebankdata}
                            Transfertoanotherbankdata={Transfertoanotherbankdata}
                            clickhome={clickhome}
                            clickadd={clickadd}
                        />
                    )}
                    {add && (
                        <Add
                            clickmain={clickmain}
                            carddata={carddata}
                            cardselected={cardselected}
                            setcardselected={setcardselected}
                            name={name}
                            setname={setname}
                            cardnumber={cardnumber}
                            setcardnumber={setcardnumber}
                            bankselected={bankselected}
                            setbankselected={setbankselected}
                            amount={amount}
                            setamount={setamount}
                            content={content}
                            setcontent={setcontent}
                            clicksave={clicksave}
                            avatarselected={avatarselected}
                            setavatarselected={setavatarselected}
                            branchselected={branchselected}
                            setbranchselected={setbranchselected}
                        />
                    )}
                    {save && (
                        <Save
                            time={time}
                            clickadd={clickadd}
                            bankselected={bankselected}
                            cardselected={cardselected}
                            name={name}
                            cardnumber={cardnumber}
                            avatarselected={avatarselected}
                            branchselected={branchselected}
                            clickmain={clickmain}
                        />
                    )}  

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
