import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Signin({ clickhome, clicksignup, clickforgot, text, settext, password, setpassword }) {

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
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.container}>
        <View style={styles.signin}>
          <View style={styles.signin1}>
            <Text style={{ color: "white", fontSize: 15, }}>
              {time}
            </Text>
            <View style={{ gap: 2, flexDirection: "row" }}>
              <Image
                source={require("../assets/mobilesignalwhite.png")}
                style={{ width: 17, height: 11 }}
              />
              <Image
                source={require("../assets/wifiwhite.png")}
                style={{ width: 15, height: 11 }}
              />
              <Image
                source={require("../assets/batterywhite.png")}
                style={{ width: 24, height: 11 }}
              />
            </View>
          </View>

          <View style={styles.signin2}>
            <Image
              source={require("../assets/backwhite.png")}
              style={{ width: 30, height: 30 }}
            />
            <Text style={{ fontWeight: "bold", fontSize: 20, color: "white" }}>
              Sign in
            </Text>
          </View>

          <View style={styles.signin3}>
            <Text style={{ color: "#3629B7", fontWeight: "bold", fontSize: 24 }}>
              Welcome Back
            </Text>
            <Text style={{ fontSize: 12, fontWeight: "bold" }}>
              Hello there, sign in to continue
            </Text>

            <View style={{ justifyContent: "center", alignItems: "center" }}>
              <Image
                source={require("../assets/lock.png")}
                style={{ width: 213, height: 165, marginTop: 20, marginBottom: 20 }}
              />
              <TextInput
                style={{
                  alignSelf: "flex-start",
                  padding: 10,
                  border: "#CBCBCB 1px solid",
                  borderRadius: 15,
                  width: "100%",
                  fontSize: 14,
                  marginBottom: 15,
                }}
                placeholder="Text input"
                placeholderTextColor="#CACACA"
                value={text}
                onChangeText={settext}
              />
              <TextInput
                style={{
                  alignSelf: "flex-start",
                  padding: 10,
                  border: "#CBCBCB 1px solid",
                  borderRadius: 15,
                  width: "100%",
                  fontSize: 14,
                }}
                placeholder="Password"
                placeholderTextColor="#CACACA"
                value={password}
                onChangeText={setpassword}
                secureTextEntry={true}
              />

              <Pressable onPress={clickforgot} style={{ alignSelf: "flex-end" }}>
                {({ pressed }) => (
                  <Text
                    style={{
                      color: pressed ? "#3629B7" : "#CBCBCB",
                      marginTop: 10,
                      cursor: "pointer"
                    }}
                  >
                    forgot your password?
                  </Text>
                )}
              </Pressable>


              <Pressable 
              disabled={text && password ? false : true}
              onPress={clickhome}
                style={{
                  backgroundColor: text && password ? "#3629B7" : "#F2F1F9",
                  borderRadius: 15,
                  marginTop: 25,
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
                  Sign in
                </Text>
              </Pressable>

              <Image
                source={require("../assets/fingerprint.png")}
                style={{ width: 64, height: 64, marginTop: 20, marginBottom: 10 }}
              />

              <View style={{ flexDirection: "row", gap: 5 }}>
                <Text style={{ fontSize: 12, }}>
                  Don't have an account?
                </Text>

                <Pressable onPress={clicksignup}>
                  {({ pressed }) => (
                    <Text
                      style={{
                        color: pressed ? "#F2F1F9" : "#3629B7",
                        fontSize: 12,
                        fontWeight: "bold",
                        textDecorationLine: "underline",
                      }}
                    >
                      Sign up
                    </Text>
                  )}
                </Pressable>
              </View>


            </View>
            <View style={{
              backgroundColor: "#CACACA",
              width: 134,
              height: 5,
              position: "absolute",
              bottom: 5,
              left: "35%"
            }}
            ></View>
          </View>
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
    backgroundColor: '#3629B7',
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
    flex: 1,
    backgroundColor: "white",
    marginTop: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },


});
