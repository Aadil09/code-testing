import fs from "fs";
import User from "../models/users.js";
import localizify from "localizify";
import helper from "../app-config/helper.js";
const { t } = localizify;
import GLOBALS from "./constants.js";
import Sequelize from "sequelize";
import FIREBASE_ADMIN from "firebase-admin";
// const FIREBASE_CREDENTIALS = JSON.parse(fs.readFileSync(new URL('../pushkey/phantom-fueling-firebase-adminsdk-fbsvc-3dbba77de5.json', import.meta.url)));
import UserDeviceSchema from "../models/user-device.js";
import Notifications from "../models/notification.js";
import apn from "apn";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// const APN_KEY = path.resolve(__dirname, '../pushkey/AuthKey_WULQUAV4J8.p8');

// const appConfig = FIREBASE_ADMIN.initializeApp({
//     credential: FIREBASE_ADMIN.credential.cert(FIREBASE_CREDENTIALS),
// }, 'customer');

const Op = Sequelize.Op;
const fn = Sequelize.fn;

const NotificationHelper = {
  async updateNotification(userIds, requestData) {
    try {
      if (!userIds || userIds.length === 0) return false;

      const add = [];
      const sendPush = [];

      const users = await User.findAll({
        where: { id: userIds },
        attributes: ["id", "language"],
      });

      for (const user of users) {
        const userDevices = await UserDeviceSchema.findAll({
          where: {
            user_id: user.id,
            device_type: {
              [Op.or]: ["A", "I"],
            },
          },
          include: [
            {
              model: User,
              as: "userInfo",
              where: {
                id: user.id,
                is_active: 1,
                is_deleted: 0,
              },
              attributes: ["id", "first_name", "last_name", "role", "language"],
            },
          ],
        });

        const userLanguage = user.language || "en";
        const title =
          requestData[`${userLanguage}_title`] ||
          requestData.en_title ||
          requestData.title ||
          "";
        const body =
          requestData[`${userLanguage}_body`] ||
          requestData.en_body ||
          requestData.body ||
          "";

        for (const device of userDevices) {
          sendPush.push({
            device_token: device.device_token,
            voip_token: device.voip_token || null,
            device_type: device.device_type,
            title: title,
            body: body,
            payload: requestData,
            role: device.userInfo.role,
            notification_tag: requestData.notification_tag,
          });
        }

        if (requestData.bypass !== 1) {
          add.push({
            admin_send_notifications_id:
              requestData.admin_send_notifications_id || null,
            receiver_id: user.id,
            sender_id: requestData.sender_id || null,
            en_title: requestData.en_title || requestData.title || "",
            ar_title: requestData.ar_title || requestData.title || "",
            en_body: requestData.en_body || requestData.body || "",
            ar_body: requestData.ar_body || requestData.body || "",
            variables: requestData.variables || null,
            notification_type: requestData.notification_type || "default",
            notification_tag: requestData.notification_tag || null,
            action_id: requestData.action_id || null,
          });
        }
      }

      for (const data of sendPush) {
        // const array_notification_tag = ['incoming_call'];
        // const shouldSendVoip =
        //     data.notification_tag &&
        //     array_notification_tag.includes(data.notification_tag) &&
        //     data.device_type === 'I' &&
        //     data.voip_token && data.voip_token.trim() !== '';
        // if (shouldSendVoip) {
        //     await this.send_apn_push({
        //         title: data.title,
        //         body: data.body,
        //         voip_token: data.voip_token,
        //         payload: data.payload,
        //         role: data.role,
        //         notification_tag: data.notification_tag,
        //     });
        // } else if (
        //     (data.device_type === "A" || data.device_type === "I") &&
        //     data.device_token
        // ) {
        //     await this.send_gcm_push({
        //         title: data.title,
        //         message: data.body,
        //         body: data.body,
        //         token: data.device_token,
        //         payload: data.payload,
        //         notification_tag: data.notification_tag,
        //         role: data.role,
        //     });
        // }
      }

      // Insert notifications into DB
      return await Notifications.bulkCreate(add);
    } catch (error) {
      console.error("updateNotification Error:", error);
      return false;
    }
  },
  async send_gcm_push(request_data) {
    console.log("request_data --->", request_data);
    const firebaseApp = appConfig;

    const message = {
      token: request_data.token,

      // Android high priority
      android: {
        priority: "high",
      },

      // iOS APNs config
      apns: {
        headers: {
          "apns-priority": "10",
        },
        payload: {
          aps: {
            sound: "default",
            "content-available": 1,
          },
        },
      },
    };

    // Prepare final data payload (FCM requires strings)
    const dataPayload = {};

    if (request_data.payload) {
      for (const [key, value] of Object.entries(request_data.payload)) {
        if (value === undefined || value === null) {
          dataPayload[key] = "";
        } else if (typeof value === "object") {
          try {
            dataPayload[key] = JSON.stringify(value);
          } catch {
            dataPayload[key] = "";
          }
        } else {
          dataPayload[key] = String(value);
        }
      }
    }

    /* ✅ REMOVE UNWANTED LANGUAGE KEYS */
    const removeKeys = [
      "en_title",
      "en_body",
      "ar_title",
      "ar_body",
    ];

    removeKeys.forEach((key) => delete dataPayload[key]);

    // Always include base push fields
    console.log("dataPayload --->", dataPayload);
    message.data = {
      ...dataPayload,
      title: String(request_data.title || ""),
      body: String(request_data.body || request_data.message || ""),
      message: String(request_data.body || request_data.message || ""),
      notification_tag: String(request_data.notification_tag || ""),
    };

    console.log("message ======>", message);

    delete message.data.users;

    console.log("📨 Final FCM Message:", JSON.stringify(message, null, 2));

    try {
      const response = await firebaseApp.messaging().send(message);
      console.log("✅ FCM sent:", response);
      return true;
    } catch (error) {
      console.error("❌ FCM Error:", error);
      return false;
    }
  },

  /**
   * Send APNs VoIP Push Notification
   * @param {Object} options
   */
  async send_apn_push({
    voip_token,
    title,
    role = "3",
    body,
    payload = {},
    production = false,
  }) {
    const provider = new apn.Provider({
      token: {
        key: APN_KEY,
        keyId: GLOBALS.Key_ID,
        teamId: GLOBALS.Team_ID,
      },
      production,
    });

    const notification = new apn.Notification();
    const topic =
      role == "3"
        ? GLOBALS.CUSTOMER_APN_BUNDLE_ID + ".voip"
        : GLOBALS.DRIVER_APN_BUNDLE_ID + ".voip";

    notification.topic = topic;
    notification.pushType = "voip";
    notification.expiry = Math.floor(Date.now() / 1000) + 3600;
    notification.payload = {
      aps: {
        alert: {
          title,
          body,
        },
        "content-available": 1,
        sound: "default",
        "mutable-content": 1,
      },
      ...payload,
    };

    try {
      const result = await provider.send(notification, voip_token);
      console.log("APNs Response:", result);
      console.log(`[APNs ${role}] Push Sent:`, result.sent.length);
      console.log(`[APNs ${role}] Failed:`, result.failed);
      provider.shutdown();
      return true;
    } catch (err) {
      console.error("APNs Error:", err);
      provider.shutdown();
      return false;
    }
  },
};
export default NotificationHelper;
