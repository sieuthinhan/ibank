import { useEffect, useState } from 'react';
import Carddetail from "../components/accountandcard/3carddetail";
import Bankofamerica from "../components/message/1bankofamerica";
import Paymenthistory from "../components/paythebill/1paymenthistory";
import Internetpayment from "../components/paythebill/6internetpayment";
import Payinternetbill from "../components/paythebill/7payinternetbill";
import Branch from "../components/search/1branch";
import InterestRate from "../components/search/2interestrate";
import ExchangeRate from "../components/search/3exchangerate";
import Exchange from "../components/search/4exchange";
import Language from "../components/setting/1language";
import Appinformation from "../components/setting/2appinformation";
import Changerecpassword from "../components/setting/3changerecpassword";
import Confirm1 from "../components/transfer/1confirm1";
import Confirm2 from "../components/transfer/1confirm2";
import Withdrawsuccess from "../components/withdraw/1withdrawsuccess";
import Message from "./10message";
import Setting from "./11setting";
import Transactionreport from "./12transactionreport";
import Accountandcard from "./13accountandcard";
import Withdraw from "./14withdraw";
import Mobileprepaid from "./15mobileprepaid";
import Paythebill from "./16paythebill";
import Saveonline from "./17saveonline";
import Beneficiary from "./18beneficiary";
import Creditcard from "./19creditcard";
import Signin from "./1signin";
import Signup from "./2signup";
import Forgotpass from "./3forgotpassword";
import Sendcode from "./4sendcode";
import Changepassword from "./5changepassword";
import Changesuccess from "./6changesuccess";
import Home from "./7home";
import Search from "./8search";
import Transfer from "./9transfer";

export default function App() {

    const carddata = [
        { id: "1", card: "VISA **** **** **** 1234", balance: "10.000$" },
        { id: "2", card: "VISA **** **** **** 5678", balance: "20.000$" },
    ];


    const [name, setname] = useState("")
    const [text, settext] = useState("asd")
    const [password, setpassword] = useState("asd")
    const [phone, setphone] = useState("(+84) ")
    const [select, setselect] = useState(false)
    const [cardselected, setcardselected] = useState("")
    const [tobene, settobene] = useState("")
    const [cardnumber, setcardnumber] = useState("")
    const [amount, setamount] = useState("")
    const [content, setcontent] = useState("")
    const [balance, setbalance] = useState("")
    const [bankselected, setbankselected] = useState("")
    const [newpass, setnewpass] = useState("")
    const [confirm, setconfirm] = useState("")


    const [signin, setsignin] = useState(true);
    const [signup, setsignup] = useState(false);
    const [forgot, setforgot] = useState(false);
    const [send, setsend] = useState(false);
    const [change, setchange] = useState(false);
    const [success, setsuccess] = useState(false);
    const [home, sethome] = useState(false);
    const [search, setsearch] = useState(false);
    const [branch, setbranch] = useState(false);
    const [interestrate, setinterestrate] = useState(false);
    const [exchangerate, setexchangerate] = useState(false);
    const [language, setlanguage] = useState(false);
    const [exchange, setexchange] = useState(false);
    const [transfer, settransfer] = useState(false);
    const [confirm1, setconfirm1] = useState(false);
    const [confirm2, setconfirm2] = useState(false);
    const [message, setmessage] = useState(false);
    const [boa, setboa] = useState(false);
    const [setting, setsetting] = useState(false);
    const [ai, setai] = useState(false);
    const [repass, setrepass] = useState(false);
    const [transreport, settransreport] = useState(false);
    const [aac, setaac] = useState(false);
    const [carddetail, setcarddetail] = useState(false);
    const [withdraw, setwithdraw] = useState(false);
    const [verify, setverify] = useState(false);
    const [mobileprepaid, setmobileprepaid] = useState(false);
    const [paythebill, setpaythebill] = useState(false);
    const [paymenthistory, setpaymenthistory] = useState(false);
    const [electricbill, setelectricbill] = useState(true)
    const [waterbill, setwaterbill] = useState(false)
    const [mobilebill, setmobilebill] = useState(false)
    const [internetbill, setinternetbill] = useState(false)
    const [internetpayment, setinternetpayment] = useState(false)
    const [payinternetbill, setpayinternetbill] = useState(false)
    const [saveonline, setsaveonline] = useState(false);
    const [beneficiary, setbeneficiary] = useState(false);
    const [creditcard, setcreditcard] = useState(false);


    const clicksignin = () => {
        setsignin(true)
        setsignup(false)
        setforgot(false)
        setsend(false)
        setchange(false)
        setsuccess(false)
        setsetting(false)
    }
    const clicksignup = () => {
        setsignin(false)
        setsignup(true)
        setforgot(false)
    }
    const clickforgot = () => {
        setforgot(true)
        setsignin(false)
        setsignup(false)
        setsend(false)
    }
    const clicksend = () => {
        setsend(true)
        setsignin(false)
        setsignup(false)
        setforgot(false)
        setchange(false)
    }
    const clickchangepass = () => {
        setchange(true)
        setsend(false)
    }
    const clicksuccess = () => {
        setsuccess(true)
        setchange(false)
    }
    const clickhome = () => {
        sethome(true)
        setsignin(false)
        setsearch(false)
        setmessage(false)
        settransfer(false)
        setsetting(false)
        settransreport(false)
        setaac(false)
        setwithdraw(false)
        setverify(false)
        setmobileprepaid(false)
        setpaythebill(false)
        setsaveonline(false)
        setbeneficiary(false)
        setcreditcard(false)
    }
    const clicksearch = () => {
        setsearch(true)
        sethome(false)
        setmessage(false)
        setbranch(false)
        setinterestrate(false)
        setexchangerate(false)
        setexchange(false)
    }
    const clickbranch = () => {
        setbranch(true)
        setsearch(false)
    }
    const clickinterestrate = () => {
        setinterestrate(true)
        setsearch(false)
    }
    const clickexchangerate = () => {
        setexchangerate(true)
        setsearch(false)
    }
    const clicklanguage = () => {
        setlanguage(true)
        setsearch(false)
        sethome(false)
        setsetting(false)
    }
    const clickexchange = () => {
        setexchange(true)
        setsearch(false)
    }
    const handleselect = (item) => {
        setselect(item)
    }
    const clicktransfer = () => {
        settransfer(true)
        sethome(false)
        setconfirm1(false)
        setconfirm2(false)
    }
    const clickconfirm1 = () => {
        setconfirm1(true)
        settransfer(false)
    }
    const clickconfirm2 = () => {
        setconfirm2(true)
        settransfer(false)
    }
    const clickmessage = () => {
        setmessage(true)
        setsearch(false)
        sethome(false)
        setboa(false)
        setsetting(false)
    }
    const clickboa = () => {
        setboa(true)
        setmessage(false)
    }
    const clicksetting = () => {
        setsetting(true)
        setmessage(false)
        setsearch(false)
        sethome(false)
        setlanguage(false)
        setai(false)
        setrepass(false)
    }
    const clickai = () => {
        setai(true)
        setsetting(false)
    }
    const clickrepass = () => {
        setrepass(true)
        setsetting(false)
    }
    const clicktransreport = () => {
        settransreport(true)
        sethome(false)
    }
    const clickaac = () => {
        setaac(true)
        sethome(false)
        setcarddetail(false)
    }
    const clickcarddetail = () => {
        setcarddetail(true)
        setaac(false)
    }
    const clickwithdraw = () => {
        setwithdraw(true)
        sethome(false)
    }
    const clickverify = () => {
        setverify(true)
        setwithdraw(false)
    }
    const clickmobileprepaid = () => {
        setmobileprepaid(true)
        sethome(false)
    }
    const clickpaythebill = () => {
        setpaythebill(true)
        sethome(false)
        setpaymenthistory(false)
    }
    const clickpaymenthistory = () => {
        setpaymenthistory(true)
        setpaythebill(false)
        setinternetpayment(false)
        setpayinternetbill(false)
    }
    const clickelectricbill = () => {
        setelectricbill(true)
        setwaterbill(false)
        setmobilebill(false)
        setinternetbill(false)
    }
    const clickwaterbill = () => {
        setelectricbill(false)
        setwaterbill(true)
        setmobilebill(false)
        setinternetbill(false)
    }
    const clickmobilebill = () => {
        setelectricbill(false)
        setwaterbill(false)
        setmobilebill(true)
        setinternetbill(false)
    }
    const clickinternetbill = () => {
        setelectricbill(false)
        setwaterbill(false)
        setmobilebill(false)
        setinternetbill(true)
    }
    const clickinternetpayment = () => {
        setinternetpayment(true)
        setpaymenthistory(false)
    }
    const clickpayinternetbill = () => {
        setpayinternetbill(true)
        setpaymenthistory(false)
    }
    const clicksaveonline = () => {
        setsaveonline(true)
        sethome(false)
    }
    const clickbeneficiary = () => {
        setbeneficiary(true)
        sethome(false)
    }
    const clickcreditcard = () => {
        setcreditcard(true)
        sethome(false)
    }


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

    return (
        <>
            {signin && (
                <Signin
                    time={time}
                    clicksignup={clicksignup}
                    clickforgot={clickforgot}
                    text={text}
                    settext={settext}
                    password={password}
                    setpassword={setpassword}
                    clickhome={clickhome}
                />
            )}

            {signup && (
                <Signup
                    time={time}
                    clicksignin={clicksignin}
                    name={name}
                    setname={setname}
                    text={text}
                    settext={settext}
                    password={password}
                    setpassword={setpassword}
                />
            )}

            {forgot && (
                <Forgotpass
                    time={time}
                    clicksignin={clicksignin}
                    clicksend={clicksend}
                    phone={phone}
                    setphone={setphone}
                />
            )}
            {send && (
                <Sendcode
                    time={time}
                    clickforgot={clickforgot}
                    phone={phone}
                    setphone={setphone}
                    clickchangepass={clickchangepass}
                />
            )}
            {change && (
                <Changepassword
                    time={time}
                    clickforgot={clicksignin}
                    password={password}
                    setpassword={setpassword}
                    clicksend={clicksend}
                    clicksuccess={clicksuccess}
                    newpass={newpass}
                    setnewpass={setnewpass}
                    confirm={confirm}
                    setconfirm={setconfirm}
                />
            )}
            {success && (
                <Changesuccess
                    time={time}
                    clicksignin={clicksignin}
                />
            )}
            {home && (
                <Home
                    time={time}
                    clicksearch={clicksearch}
                    clickmessage={clickmessage}
                    clicklanguage={clicklanguage}
                    handleselect={handleselect}
                    select={select}
                    sethome={sethome}
                    clicktransfer={clicktransfer}
                    clicksetting={clicksetting}
                    clicktransreport={clicktransreport}
                    clickaac={clickaac}
                    clickwithdraw={clickwithdraw}
                    clickmobileprepaid={clickmobileprepaid}
                    clickpaythebill={clickpaythebill}
                    clicksaveonline={clicksaveonline}
                    clickbeneficiary={clickbeneficiary}
                    clickcreditcard={clickcreditcard}
                />
            )}
            {search && (
                <Search
                    time={time}
                    clickhome={clickhome}
                    clickmessage={clickmessage}
                    clickbranch={clickbranch}
                    clickinterestrate={clickinterestrate}
                    clickexchangerate={clickexchangerate}
                    clicklanguage={clicklanguage}
                    clickexchange={clickexchange}
                    clicksetting={clicksetting}
                />
            )}
            {branch && (
                <Branch
                    time={time}
                    clicksearch={clicksearch}
                />
            )}
            {interestrate && (
                <InterestRate
                    time={time}
                    clicksearch={clicksearch}
                />
            )}
            {exchangerate && (
                <ExchangeRate
                    time={time}
                    clicksearch={clicksearch}
                />
            )}
            {language && (
                <Language
                    time={time}
                    clicksearch={clicksearch}
                    clicksetting={clicksetting}
                />
            )}
            {exchange && (
                <Exchange
                    time={time}
                    clicksearch={clicksearch}
                />
            )}
            {transfer && (
                <Transfer
                    carddata={carddata}
                    time={time}
                    clickhome={clickhome}
                    cardselected={cardselected}
                    setcardselected={setcardselected}
                    name={name}
                    setname={setname}
                    tobene={tobene}
                    settobene={settobene}
                    cardnumber={cardnumber}
                    setcardnumber={setcardnumber}
                    amount={amount}
                    setamount={setamount}
                    content={content}
                    setcontent={setcontent}
                    clickconfirm1={clickconfirm1}
                    clickconfirm2={clickconfirm2}
                    balance={balance}
                    setbalance={setbalance}
                    bankselected={bankselected}
                    setbankselected={setbankselected}
                />
            )}
            {confirm1 && (
                <Confirm1
                    time={time}
                    clicktransfer={clicktransfer}
                    cardselected={cardselected}
                    setcardselected={setcardselected}
                    name={name}
                    setname={setname}
                    tobene={tobene}
                    settobene={settobene}
                    cardnumber={cardnumber}
                    setcardnumber={setcardnumber}
                    amount={amount}
                    setamount={setamount}
                    content={content}
                    setcontent={setcontent}
                />
            )}
            {confirm2 && (
                <Confirm2
                    time={time}
                    clicktransfer={clicktransfer}
                    cardselected={cardselected}
                    setcardselected={setcardselected}
                    name={name}
                    setname={setname}
                    tobene={tobene}
                    settobene={settobene}
                    cardnumber={cardnumber}
                    setcardnumber={setcardnumber}
                    amount={amount}
                    setamount={setamount}
                    content={content}
                    setcontent={setcontent}
                    bankselected={bankselected}
                />
            )}
            {message && (
                <Message
                    time={time}
                    clickhome={clickhome}
                    clicksearch={clicksearch}
                    clickboa={clickboa}
                    clicksetting={clicksetting}
                />
            )}
            {boa && (
                <Bankofamerica
                    time={time}
                    clickmessage={clickmessage}
                />
            )}
            {setting && (
                <Setting
                    time={time}
                    clickhome={clickhome}
                    clicksearch={clicksearch}
                    clickmessage={clickmessage}
                    clicklanguage={clicklanguage}
                    clickai={clickai}
                    clickrepass={clickrepass}
                    clicksignin={clicksignin}
                />
            )}
            {ai && (
                <Appinformation
                    time={time}
                    clicksetting={clicksetting}
                />
            )}
            {repass && (
                <Changerecpassword
                    time={time}
                    clicksetting={clicksetting}
                    newpass={newpass}
                    setnewpass={setnewpass}
                    confirm={confirm}
                    setconfirm={setconfirm}
                    password={password}
                    setpassword={setpassword}
                />
            )}
            {transreport && (
                <Transactionreport
                    time={time}
                    clickhome={clickhome}
                />
            )}
            {aac && (
                <Accountandcard
                    time={time}
                    clickhome={clickhome}
                    clickcarddetail={clickcarddetail}
                />
            )}
            {carddetail && (
                <Carddetail
                    time={time}
                    clickaac={clickaac}
                />
            )}
            {withdraw && (
                <Withdraw
                    carddata={carddata}
                    time={time}
                    clickhome={clickhome}
                    cardselected={cardselected}
                    setcardselected={setcardselected}
                    phone={phone}
                    setphone={setphone}
                    handleselect={handleselect}
                    clickverify={clickverify}
                />
            )}
            {verify && (
                <Withdrawsuccess
                    time={time}
                    clickhome={clickhome}
                />
            )}
            {mobileprepaid && (
                <Mobileprepaid
                    carddata={carddata}
                    time={time}
                    clickhome={clickhome}
                    cardselected={cardselected}
                    setcardselected={setcardselected}
                    name={name}
                    setname={setname}
                    tobene={tobene}
                    settobene={settobene}
                    cardnumber={cardnumber}
                    setcardnumber={setcardnumber}
                    amount={amount}
                    setamount={setamount}
                    content={content}
                    setcontent={setcontent}
                    clickconfirm1={clickconfirm1}
                    clickconfirm2={clickconfirm2}
                    balance={balance}
                    setbalance={setbalance}
                    bankselected={bankselected}
                    setbankselected={setbankselected}
                    phone={phone}
                    setphone={setphone}
                    handleselect={handleselect}
                    clickmobileprepaid={clickmobileprepaid}
                />
            )}
            {paythebill && (
                <Paythebill
                    time={time}
                    clickhome={clickhome}
                    clickpaymenthistory={clickpaymenthistory}
                    clickelectricbill={clickelectricbill}
                    clickwaterbill={clickwaterbill}
                    clickmobilebill={clickmobilebill}
                    clickinternetbill={clickinternetbill}
                />
            )}
            {paymenthistory && (
                <Paymenthistory
                    time={time}
                    clickpaythebill={clickpaythebill}
                    electricbill={electricbill}
                    waterbill={waterbill}
                    mobilebill={mobilebill}
                    internetbill={internetbill}
                    clickelectricbill={clickelectricbill}
                    clickwaterbill={clickwaterbill}
                    clickmobilebill={clickmobilebill}
                    clickinternetbill={clickinternetbill}
                    clickinternetpayment={clickinternetpayment}
                    clickpayinternetbill={clickpayinternetbill}
                    clickpaymenthistory={clickpaymenthistory}
                />
            )}
            {internetpayment && (
                <Internetpayment
                    time={time}
                    clickpaymenthistory={clickpaymenthistory}
                />
            )}
            {payinternetbill && (
                <Payinternetbill
                    time={time}
                    clickpaymenthistory={clickpaymenthistory}
                />
            )}
            {saveonline && (
                <Saveonline
                    time={time}
                    clickhome={clickhome}
                />
            )}
            {beneficiary && (
                <Beneficiary
                    carddata={carddata}
                    time={time}
                    clickhome={clickhome}
                    cardselected={cardselected}
                    setcardselected={setcardselected}
                    name={name}
                    setname={setname}
                    cardnumber={cardnumber}
                    setcardnumber={setcardnumber}
                    amount={amount}
                    setamount={setamount}
                    content={content}
                    setcontent={setcontent}
                    bankselected={bankselected}
                    setbankselected={setbankselected}
                />
            )}
            {creditcard && (
                <Creditcard
                    time={time}
                    clickhome={clickhome}
                />
            )}

        </>
    );
};