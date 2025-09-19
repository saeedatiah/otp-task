import * as cors from "cors";
import * as functions from "firebase-functions";
import * as nodemailer from "nodemailer";

// إعداد CORS
const corsHandler = cors({ origin: true });

// إعداد SMTP (مثال Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: 'saeedatiah17@gmail.com',
    pass: 'orur jfam irtf myvq', // يفضل استخدام env variables
  },
});

// استخدام onRequest مع CORS
export const sendOTP = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    if (req.method !== "POST") {
      return res.status(405).send("Method Not Allowed");
    }

    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).send({ success: false, error: "Email and code are required" });
    }

    const mailOptions = {
      from: "saeedatiah17@gmail.com",
      to: email,
      subject: "رمز التحقق OTP",
      text: `رمز التحقق الخاص بك هو: ${code}`,
    };

    try {
      await transporter.sendMail(mailOptions);
      return res.status(200).send({ success: true });
    } catch (error) {
      console.error(error);
      return res.status(500).send({ success: false, error });
    }
  });
});
