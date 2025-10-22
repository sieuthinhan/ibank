import { useState } from 'react';
import Bankofamerica from "../components/message/1bankofamerica";
import Branch from "../components/search/1branch";
import InterestRate from "../components/search/2interestrate";
import ExchangeRate from "../components/search/3exchangerate";
import Exchange from "../components/search/4exchange";
import Language from "../components/setting/1language";
import Confirm1 from "../components/transfer/1confirm1";
import Confirm2 from "../components/transfer/1confirm2";
import Message from "./10message";
import Setting from "./11setting";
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
    const [setting, setsetting] = useState(false)

    const clicksignin = () => {
        setsignin(true)
        setsignup(false)
        setforgot(false)
        setsend(false)
        setchange(false)
        setsuccess(false)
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
    }

    return (
        <>
            {signin && (
                <Signin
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
                    clicksignin={clicksignin}
                    clicksend={clicksend}
                    phone={phone}
                    setphone={setphone}
                />
            )}
            {send && (
                <Sendcode
                    clickforgot={clickforgot}
                    phone={phone}
                    setphone={setphone}
                    clickchangepass={clickchangepass}
                />
            )}
            {change && (
                <Changepassword
                    clickforgot={clicksignin}
                    password={password}
                    setpassword={setpassword}
                    clicksend={clicksend}
                    clicksuccess={clicksuccess}
                />
            )}
            {success && (
                <Changesuccess
                    clicksignin={clicksignin}
                />
            )}
            {home && (
                <Home
                    clicksearch={clicksearch}
                    clickmessage={clickmessage}
                    clicklanguage={clicklanguage}
                    handleselect={handleselect}
                    select={select}
                    sethome={sethome}
                    clicktransfer={clicktransfer}
                    clicksetting={clicksetting}
                />
            )}
            {search && (
                <Search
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
                    clicksearch={clicksearch}
                />
            )}
            {interestrate && (
                <InterestRate
                    clicksearch={clicksearch}
                />
            )}
            {exchangerate && (
                <ExchangeRate
                    clicksearch={clicksearch}
                />
            )}
            {language && (
                <Language
                    clicksearch={clicksearch}
                    clicksetting={clicksetting}
                />
            )}
            {exchange && (
                <Exchange
                    clicksearch={clicksearch}
                />
            )}
            {transfer && (
                <Transfer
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
                    clickhome={clickhome}
                    clicksearch={clicksearch}
                    clickboa={clickboa}
                    clicksetting={clicksetting}
                />
            )}
            {boa && (
                <Bankofamerica
                    clickmessage={clickmessage}
                />
            )}
            {setting && (
                <Setting
                    clickhome={clickhome}
                    clicksearch={clicksearch}
                    clickmessage={clickmessage}
                    clicklanguage={clicklanguage}
                />
            )}

        </>
    );
};