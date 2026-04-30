import dotenv from "dotenv";

process.env.NODE_ENV = process.env.NODE_ENV || "development";

// Check current environment & fetch configurations as per that
if (process.env.NODE_ENV === "development") {
  dotenv.config({ path: ".env.development" });
} else if (process.env.NODE_ENV === "staging") {
  dotenv.config({ path: ".env.staging" });
} else if (process.env.NODE_ENV === "production") {
  dotenv.config({ path: ".env.development" });
}

const GLOBALS = {
  APP_NAME: process.env.APP_NAME,
  API_KEY: process.env.API_KEY,
  API_KEY_ENCRYPTED: process.env.API_KEY_ENCRYPTED,
  BASE_URL: process.env.BASE_URL,
  PORT_BASE_URL: process.env.PORT_BASE_URL,
  PORT: process.env.PORT,
  KEY: process.env.API_ENC_KEY,
  IV: process.env.API_ENC_IV,
  ANGULAR_BASE_URL: process.env.ANGULAR_BASE_URL,
  DRIVER_APN_BUNDLE_ID: "com.phantomfueling.driver",
  CUSTOMER_APN_BUNDLE_ID: "com.phantomfueling.customer",
  Team_ID: "WPT647TQ9Z",
  Key_ID: "WULQUAV4J8",
  EMAIL_ID: process.env.EMAIL_ID,
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD,
  PER_PAGE: "10",
  PROJECT_SETUP: process.env.PROJECT_SETUP,
  BASE_DOMAIN_URL: process.env.BASE_DOMAIN_URL,
  BASE_URL_WITHOUT_API: process.env.BASE_URL_WITHOUT_API,
  MAX_LIVES: 5,
  REGENERATION_TIME_SECONDS: 60,
};

// module.exports = GLOBALS;
export default GLOBALS;