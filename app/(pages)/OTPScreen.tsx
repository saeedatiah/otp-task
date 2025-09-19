import { RootStackParamList } from "@/types/ParamList";
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { getFunctions, httpsCallable } from "firebase/functions";
import React, { useEffect, useRef, useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { firebaseApp } from "../../shared/firebase"; // ملف إعداد Firebase

type Props = NativeStackScreenProps<RootStackParamList, 'OTPScreen'>;

// توليد كود عشوائي من 4 أرقام
const generateOTP = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};



const OTPScreen = ({ route, navigation }: any) => {
      const { email } = route.params;

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(120); // ثانيتين × 60 = 120 ثانية
  const [generatedOTP, setGeneratedOTP] = useState("");

  const inputsRef = useRef<(TextInput | null)[]>([]);

  // تفعيل التايمر
  useEffect(() => {
    let interval: any = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  // توليد OTP عند أول تحميل الصفحة
  useEffect(() => {
const newOtp = generateOTP();
  setGeneratedOTP(newOtp);
  sendOTPEmail(newOtp, email);  }, []);

const sendOTPEmail = async (code: string, email: string) => {
  const functions = getFunctions(firebaseApp);
  const sendOTP = httpsCallable(functions, "sendOTP");

  try {
    const result = await sendOTP({ email, code });
// @ts-ignore
    if (result.data.success) {
      Alert.alert("تم إرسال الكود", "تحقق من بريدك الإلكتروني");
    } else {
      Alert.alert("خطأ", "لم يتم إرسال الكود");
      // @ts-ignore
      console.error(result.data.error);
    }
  } catch (err) {
    console.error(err);
    Alert.alert("خطأ", "حدث خطأ أثناء إرسال الكود");
  }
};

  const handleChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    if (index === otp.length - 1 && value) {
      const enteredOTP = newOtp.join("");
      if (enteredOTP === generatedOTP) {
                navigation.navigate("SignUp")      } else {
        Alert.alert("❌ خطأ", "الكود غير صحيح");
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    const newOtp = generateOTP();
    setGeneratedOTP(newOtp);
    setTimer(120);
    sendOTPEmail(newOtp,email);
    setOtp(["", "", "", ""]);
    inputsRef.current[0]?.focus();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>
        الوقت المتبقي: {Math.floor(timer / 60)}:{("0" + (timer % 60)).slice(-2)}
      </Text>
      <View style={styles.otpContainer}>
        {otp.map((digit, idx) => (
          <TextInput
            key={idx}
            ref={(el) => {
              inputsRef.current[idx] = el; // ✅ فقط احفظ المرجع، لا تُرجع شيء
            }}
            value={digit}
            onChangeText={(text) => handleChange(text, idx)}
            onKeyPress={(e) => handleKeyPress(e, idx)}
            maxLength={1}
            keyboardType="numeric"
            style={styles.input}
          />
        ))}
      </View>
      <Button title="إعادة إرسال الكود" onPress={handleResend} />
    </View>
  );
};

export default OTPScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  otpContainer: { flexDirection: "row", gap: 10, marginTop: 20 },
  input: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    textAlign: "center",
    fontSize: 20,
  },
  timer: { fontSize: 18, fontWeight: "bold" },
});
