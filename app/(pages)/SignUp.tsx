import Button1 from "@/components/ui/Button1";
import FormScrollWrapper from "@/components/ui/FormScrollWrapper";
import PasswordBoxFormik from "@/components/ui/PasswordBoxFormik";
import RoundedTopBox from "@/components/ui/RoundedTopBox";
import TextBox from "@/components/ui/TextBoxFormik";
import {
  createUserWithEmailAndPassword,
  firebaseAuth
} from "@/shared/firebase";
import { st } from "@/theme/style";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Formik } from "formik";

import { RootStackParamList } from "@/types/ParamList";
import React from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import * as Yup from "yup";
import { User } from "../../types";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const SignUp = () => {
  const validationSchema = Yup.object({
    email: Yup.string().email("بريد غير صالح").required("البريد مطلوب"),
    password: Yup.string()
      .min(6, "كلمة المرور قصيرة")
      .required("كلمة المرور مطلوبة"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "كلمتا المرور غير متطابقتين")
      .required("تأكيد كلمة المرور مطلوب"),
  });
  const navigation = useNavigation<NavigationProp>();
  

  const signUpHandler = (values:User) => {
    createUserWithEmailAndPassword(firebaseAuth, values.email, values.password)
     
      .then((docRef: any) => {
        console.log(
          "📄 تم حفظ بيانات المستخدم في Firestore بالمعرف:",
          docRef.id
        );
        // يمكنك الانتقال مثلًا إلى الشاشة التالية:
         navigation.navigate('OTPScreen', { email: values.email });
      })
      .catch((error: any) => {
        let message = "حدث خطأ غير متوقع";
        const code = error.code || error.message;

        switch (code) {
          case "auth/email-already-in-use":
          case "EMAIL_EXISTS":
            message = "البريد الإلكتروني مسجّل مسبقًا.";
            break;

          case "auth/invalid-email":
          case "INVALID_EMAIL":
            message = "صيغة البريد الإلكتروني غير صحيحة.";
            break;

          case "auth/weak-password":
          case "WEAK_PASSWORD":
            message = "كلمة المرور ضعيفة. يجب أن تكون 6 أحرف على الأقل.";
            break;

          default:
            message = error.message;
        }

        console.log("❌ خطأ في التسجيل", message);
      });
  };

  const initialUser:User={
        email: "",
        password: "",
        confirmPassword: "",
  }
  return (
    <Formik
      initialValues={initialUser}
      validationSchema={validationSchema}
     onSubmit={(values) => {
    signUpHandler(values);
  }}
    >
      {({ handleSubmit }) => (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={{ flex: 1 }}>
            <RoundedTopBox title="تسجيل" />

            {/* Scrollable Inputs */}
            <View style={[st.spacing.px(20), st.screenWithSubs(180)]}>
              <FormScrollWrapper>
                <View style={st.spacing.mb(30)}></View>
               
                <TextBox
                  label="البريد الالكتروني"
                  name="email"
                  placeholder="aa@gmail.com"
                />

              


                <PasswordBoxFormik
                  label="كلمة المرور"
                  name="password"
                  placeholder="أدخل كلمة المرور"
                />

                <PasswordBoxFormik
                  label="تأكيد كلمة المرور"
                  name="confirmPassword"
                  placeholder="تأكيد كلمة المرور"
                />

<Button1 title="تسجيل" submit={true} />
              </FormScrollWrapper>
            </View>

            {/* ثابت أسفل الشاشة */}
            {/* <View style={[st.spacing.mx(20), st.spacing.mb(10)]}>
              <Button1 title="تسجيل" onPress={signUpHandler} />
            </View> */}
          </View>
        </KeyboardAvoidingView>
      )}
    </Formik>
  );
};

export default SignUp;
