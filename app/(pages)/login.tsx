import Button1 from "@/components/ui/Button1";
import CustomText from "@/components/ui/CustomText";
import FormScrollWrapper from "@/components/ui/FormScrollWrapper";
import PasswordBoxFormik from "@/components/ui/PasswordBoxFormik";
import TextBox from "@/components/ui/TextBoxFormik";
import { firebaseAuth, signInWithEmailAndPassword } from "@/shared/firebase";
import { colors } from "@/theme/colors";
import { st } from "@/theme/style";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Formik } from "formik";
import React from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import * as Yup from "yup";
import { RootStackParamList } from "../../types/ParamList";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Login = () => {

  const validationSchema = Yup.object({
    name: Yup.string().required("الاسم المستخدم"),
    password: Yup.string()
      .min(6, "كلمة المرور قصيرة")
      .required("كلمة المرور مطلوبة"),
  });
  const navigation = useNavigation<NavigationProp>();
   

  return (
    <Formik
      initialValues={{
        name: "",
        password: "",
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
            console.log("onSubmit")

        signInWithEmailAndPassword(firebaseAuth, values.name, values.password)
      .then((result: any) => {
        navigation.navigate("Home");

      })
      .catch((error: any) => {
        console.log("❌ خطأ:", error.message);

        switch (error.code) {
          case "auth/user-not-found":
            console.log("خطأ", "المستخدم غير موجود");
            break;
          case "auth/wrong-password":
            console.log("خطأ", "كلمة المرور غير صحيحة");
            break;
          case "auth/invalid-email":
            console.log("خطأ", "البريد الإلكتروني غير صالح");
            break;
          default:
            console.log("خطأ", error.message);
        }
      });
      }}
    >
      {({ handleSubmit, isSubmitting }) => (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={{ flex: 1 }}>
            {/* <RoundedTopBox title="تسجيل الدخول" /> */}

            {/* Scrollable Inputs */}
            <View style={[st.spacing.px(20), st.screenWithSubs(180)]}>
              <FormScrollWrapper>
                <View style={st.spacing.mb(30)}></View>
                <TextBox label="الايميل" name="name" placeholder="05987"   icon={<Ionicons name="person" size={20} color={colors.primary[500]} />}
 />

                <PasswordBoxFormik
                  label="كلمة المرور"
                  name="password"
                  placeholder="أدخل كلمة المرور"
                  icon={<Ionicons name="lock-closed" size={20} color={colors.primary[500]}/>}
                />

                <Button1
                  title="دخول"
                  submit
                  loading={isSubmitting}
                />
                <CustomText style={styles.text}>
                  ماعندك حساب{" "}
                  <CustomText
                    style={styles.link}
                    onPress={() => navigation.navigate("SignUp")}
                  >
                    سجل
                  </CustomText>
                </CustomText>
              </FormScrollWrapper>
            </View>
          </View>
        </KeyboardAvoidingView>
      )}
    </Formik>
  );
};

export default Login;
const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    color: "#333",
    textAlign: "left",
  },
  link: {
    color: "#EA5C0B",
    textDecorationLine: "underline",
    fontWeight: "700",
  },
});
