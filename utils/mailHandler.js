const nodemailer = require("nodemailer");

const SMTP_HOST = process.env.SMTP_HOST || "sandbox.smtp.mailtrap.io";
const SMTP_PORT = Number(process.env.SMTP_PORT || 25);
const SMTP_SECURE = process.env.SMTP_SECURE === 'true';
const SMTP_USER = process.env.SMTP_USER || "";
const SMTP_PASS = process.env.SMTP_PASS || "";
const SMTP_FROM = process.env.SMTP_FROM || "admin@haha.com";

const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_SECURE,
    auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
    },
});

async function deliverMail(mailOptions) {
    const info = await transporter.sendMail({
        from: SMTP_FROM,
        ...mailOptions
    });

    console.log("Message sent:", info.messageId);
    return info;
}

module.exports = {
    sendMail: async (to, url) => {
        return await deliverMail({
            to: to,
            subject: "RESET PASSWORD REQUEST",
            text: "click vao day de doi pass",
            html: `click vao <a href="${url}">day</a> de doi pass`,
        });
    },
    sendNewUserPasswordMail: async (to, username, password) => {
        return await deliverMail({
            to: to,
            subject: "THONG TIN TAI KHOAN MOI",
            text: `Tai khoan ${username} da duoc tao. Mat khau tam thoi: ${password}`,
            html: `Tai khoan <b>${username}</b> da duoc tao.<br/>Mat khau tam thoi: <b>${password}</b><br/>Hay dang nhap va doi mat khau sau khi nhan duoc email.`,
        });
    }
}
