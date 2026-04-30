import Sequelize from "sequelize";
import moment from "moment";
import randtoken from "rand-token";
import User from "../models/users.js";
import GLOBALS from "./constants.js";
import nodeMailer from "nodemailer";
const Op = Sequelize.Op;
const fn = Sequelize.fn;

const common = {

  async checkUniqueEmail(req) {
    try {
      const user = await User.findOne({
        attributes: ["id", "email"],
        where: { email: req.email, is_deleted: 0 },
      });
      return user;
    } catch (error) {
      return error;
    }
  },

  async checkUniqueUsername(req) {
    try {
      const user = await User.findOne({
        attributes: ["id"],
        where: { user_name: req.user_name },
      });

      return user;
    } catch (error) {
      return error;
    }
  },

  async checkPhoneUnique(req) {
    try {
      const user = await User.findOne({
        attributes: ["id", "mobile_number"],
        where: {
          mobile_number: req.mobile_number,
          country_code: req.country_code,
          is_deleted: 0,
        },
      });

      return user;
    } catch (error) {
      return error;
    }
  },

  async checkSocialUnique(req) {
    try {
      const user = await User.findOne({
        attributes: ["id", "social_id", "signup_type"],
        where: {
          social_id: req.social_id,
          signup_type: req.signup_type,
          is_deleted: 0,
        },
      });

      return user;
    } catch (error) {
      return error;
    }
  },

  async checkUniqueField(model, field, value, excludeId = null) {
    try {
      const whereClause = { [field]: value, is_deleted: 0 };
      if (excludeId) {
        whereClause.id = { [Op.ne]: excludeId };
      }

      const record = await model.findOne({ where: whereClause });
      return record;
    } catch (error) {
      return error;
    }
  },

  async checkUniquePhone(mobile_number, country_code, excludeId = null) {
    try {
      const whereClause = { mobile_number, country_code, is_deleted: 0 };
      if (excludeId) {
        whereClause.id = { [Op.ne]: excludeId };
      }

      const user = await User.findOne({ where: whereClause });
      return user;
    } catch (error) {
      return error;
    }
  },

  async updateUserTimezone(userId, timezone) {
    if (timezone && timezone !== "UTC") {
      await User.update({ timezone }, { where: { id: userId } });
    }
  },

  async generateRandomToken(length) {
    return randtoken.generate(length, "0123456789abcdefghijklnmopqrstuvwxyz");
  },

  async isEmail(input) {
    const regEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regPhoneNumber = /^[0-9]{10,15}$/;

    if (regEmail.test(input)) {
      return true;
    } else if (regPhoneNumber.test(input)) {
      return false;
    } else {
      return null;
    }
  },

  async generateRandomPassword(length) {
    const charset =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let password = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      password += charset[randomIndex];
    }
    return password;
  },

  async sendTemplateEmail(subject, to_email, message) {
    try {
      const transporter = nodeMailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
          user: GLOBALS.EMAIL_ID,
          pass: GLOBALS.EMAIL_PASSWORD,
        },
      });

      const mailOptions = {
        from: GLOBALS.EMAIL_ID,
        to: to_email,
        subject: subject,
        html: message,
      };

      const info = await transporter.sendMail(mailOptions);
      console.log("Email sent Success:", info.response);
      return 1;
    } catch (error) {
      console.log("Error sending email:", error);
      return 0;
    }
  },

  async validateIdExists(Model, id) {
    try {
      const record = await Model.findOne({
        where: { id, is_active: 1, is_deleted: 0 },
      });
      return !!record;
    } catch (error) {
      return false;
    }
  },

  async getUserLearningLanguageId(userId) {
    try {
      const user = await User.findOne({
        where: { id: userId, is_deleted: 0, is_active: 1 },
        attributes: ["learning_language_id"],
      });
      return user?.learning_language_id || 1;
    } catch (error) {
      return 1;
    }
  },


};

export default common;
