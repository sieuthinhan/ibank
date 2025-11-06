import { Stack } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import Main from "../components/mobileprepaid/1main";
import Getotp from "../components/mobileprepaid/2otp";

const { width, height } = Dimensions.get('window');

const beneficiarydata = [
    { id: "1", image: require("../assets/plus.png") },
    { id: "2", image: require("../assets/emma.jpg"), name: "Emma" },
    { id: "3", image: require("../assets/justin.jpg"), name: "Justin" },
    { id: "4", image: require("../assets/emma.jpg"), name: "Amanda" },
];

const bankdata = [
    { id: "1", benebank: "Fifth Third" },
    { id: "2", benebank: "Bank of the West" },
    { id: "3", benebank: "Wells Fago" },
    { id: "4", benebank: "JP Morgan Chae" },
    { id: "5", benebank: "US bank" },
    { id: "6", benebank: "HSBS bank" },
    { id: "7", benebank: "City bank" },
    { id: "8", benebank: "Ame Express" },
];

export default function Mobileprepaid({ clickmobileprepaid, handleselect, carddata, time, setbankselected, bankselected, clickhome, cardselected, setcardselected, name, setname, tobene, settobene, cardnumber, setcardnumber, content, setcontent, clickconfirm1, clickconfirm2, balance, setbalance, phone, setphone }) {

    const [main, setmain] = useState(true)
    const [otp, setotp] = useState(false)
    const clickmain = () => {
        setmain(true)
        setotp(false)
    }
    const clickotp = () => {
        setmain(false)
        setotp(true)
    }

    const [color, setcolor] = useState(false)
    const changecolor = (item) => {
        setcolor(item)
    }

    const [amount, setamount] = useState("")
    const amountdata = [
        { id: '1', amount: '$10' },
        { id: '2', amount: '$20' },
        { id: '3', amount: '$30' },
    ];

    const [phonenumber, setphonenumber] = useState("")

    const [card, setcard] = useState(false)
    const selectcard = () => {
        setcard(!card)
    }

    const [select, setselect] = useState(false)
    const handletick = (item) => {
        setselect(item)
    };

    const [colorbene, setcolorbene] = useState(false)
    const changecolorbene = (item) => {
        setcolorbene(item)
    }

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                <View style={styles.signin}>
                    <View style={{ width: "100%", height: "100%", overflow: "auto" }}>
                        <View style={styles.signin1}>
                            <Text style={{ color: "black", fontSize: 15, }}>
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
                                selectcard={selectcard}
                                beneficiarydata={beneficiarydata}
                                phonenumber={phonenumber}
                                amountdata={amountdata}
                                colorbene={colorbene}
                                card={card}
                                color={color}
                                handleselect={handleselect}
                                setphonenumber={setphonenumber}
                                changecolor={changecolor}
                                setphone={setphone}
                                changecolorbene={changecolorbene}
                                settobene={settobene}
                                carddata={carddata}
                                select={select}
                                handletick={handletick}
                                setcardselected={setcardselected}
                                setbalance={setbalance}
                                cardselected={cardselected}
                                balance={balance}
                                phone={phone}
                                clickotp={clickotp}
                                setamount={setamount}
                                clickhome={clickhome}
                            />
                        )}

                        {otp && (
                            <Getotp
                                clickmain={clickmain}
                                cardselected={cardselected}
                                phonenumber={phonenumber}
                                amount={amount}
                                clickmobileprepaid={clickmobileprepaid}
                            />
                        )}
                    </View>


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

                </View >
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
        backgroundColor: '#fbfafaff',
        overflow: "hidden",
    },
    signin1: {
        justifyContent: "space-between",
        paddingVertical: 10,
        paddingRight: 20,
        paddingLeft: 20,
        flexDirection: "row",
    },
    signin2: {
        padding: 15,
        paddingBottom: 0,
        flexDirection: "row",
        gap: 15,
    },
    signin3: {
        padding: 20,
        backgroundColor: "white",
        width: "90%",
        height: 400,
        borderRadius: 30,
        shadowColor: "#3629B7",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 15,
        elevation: 8,
        gap: 10,
    },
    textinput: {
        padding: 10,
        border: "#CBCBCB 1px solid",
        borderRadius: 15,
        width: "100%",
        height: 44,
        flexDirection: "row",
        alignItems: "center",
        outline: "none"
    },
    card: {
        width: "100%",
        flexDirection: "row",
        padding: 5,
        margin: 5,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
        borderBottomColor: "#ECEBEB",
        borderBottomWidth: 1,
        justifyContent: "space-between"
    },

});
