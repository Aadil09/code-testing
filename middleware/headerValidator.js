import localizify from "localizify";
import Validator from "Validator";
import GLOBALS from "../app-config/constants.js";
import CODES from "../app-config/status_code.js";
import userDeviceinfo from "../models/user-device.js";
import en from "../languages/en.js";
import ar from "../languages/ar.js";
import ko from "../languages/ko.js";
import es from "../languages/es.js";
import fr from "../languages/fr.js";
import ru from "../languages/ru.js";
import tr from "../languages/tr.js";
import zh from "../languages/zh.js";
import User from "../models/users.js";

const { default: local } = localizify;
const { t } = localizify;
let is_lang;

local
  .add("en", en)
  .add("ar", ar)
  .add("ko", ko)
  .add("es", es)
  .add("fr", fr)
  .add("ru", ru)
  .add("tr", tr)
  .add("zh", zh);

const bypassMethod = ["login"];

const bypassApiKey = [];

const bypassOptionalToken = [];

const validateHeaderApiKey = async (req, res, next) => {
  try {
    const pathData = req.path.split("/");
    if (bypassApiKey.indexOf(pathData[4]) === -1) {
      const apiKey = req.headers["api-key"] || "";
      const API_KEY = GLOBALS.API_KEY;

      if (apiKey) {
        if (apiKey === API_KEY) {
          return next();
        } else {
          return sendResponse(req, res, CODES.UNAUTHORIZED, CODES.UNAUTHORIZED,
            { keyword: t("rest_keywords_invalid_api_key"), components: {} }, null);
        }
      } else {
        return sendResponse(req, res, CODES.UNAUTHORIZED, CODES.UNAUTHORIZED,
          { keyword: t("rest_keywords_apikey_not_found"), components: {} }, null);
      }
    } else {
      return next();
    }
  } catch (error) {
    console.error(error.message);
    return sendResponse(req, res, CODES.UNAUTHORIZED, CODES.UNAUTHORIZED,
      { keyword: t("rest_keywords_invalid_api_key"), components: {} }, null);
  }
};

const validateHeaderToken = async (req, res, next) => {
  try {
    const token = req.headers.token || "";
    const pathData = req.path.split("/");
    const methodName = pathData[4];

    if (bypassMethod.includes(methodName)) return next();

    if (!token) {
      return sendResponse(req, res, CODES.UNAUTHORIZED, CODES.UNAUTHORIZED,
        { keyword: t("rest_keywords_token_not_found"), components: {} }, null);
    }

    const userDetails = await userDeviceinfo.findOne({
      attributes: ["user_id", "token"],
      where: { token },
      include: [{
        model: User,
        as: "userInfo",
        required: true,
        where: { is_deleted: 0, is_active: 1 },
      }],
    });

    if (userDetails) {
      req.user_id = userDetails.user_id;
      req.token = token;
      return next();
    } else {
      return sendResponse(req, res, CODES.UNAUTHORIZED, CODES.UNAUTHORIZED,
        { keyword: t("rest_keywords_tokeninvalid"), components: {} }, null);
    }
  } catch (error) {
    console.error("Error in validateHeaderToken:", error);
    return sendResponse(req, res, CODES.UNAUTHORIZED, CODES.UNAUTHORIZED,
      { keyword: t("rest_keywords_tokeninvalid"), components: {} }, null);
  }
};

const checkValidationRules = (request, rules) => {
  try {
    const v = Validator.make(request, rules);
    const validator = { status: true };
    if (v.fails()) {
      const ValidatorErrors = v.getErrors();
      validator.status = false;
      for (const key in ValidatorErrors) {
        validator.error = ValidatorErrors[key][0];
        break;
      }
    }
    return validator;
  } catch (error) {
    console.log(error.message);
  }
  return false;
};

const sendResponse = async (req, res, statuscode, responsecode, responsemessage, response_data) => {
  local.setLocale(req.lang || "en");
  const translated_message = t(responsemessage.keyword, responsemessage.components || {});
  const body = { code: responsecode, message: translated_message };
  if (response_data != null) body.data = response_data;
  res.status(statuscode).json(body);
};

const sendApiResponse = async (res, resCode, msgKey, resData) => {
  const responsejson = { code: resCode, message: msgKey };
  if (resData != null) responsejson.data = resData;
  res.status(CODES.SUCCESS).json(responsejson);
};

const extractHeaderLanguage = (req, res, next) => {
  const headerLang = req.headers["accept-language"] || "en";
  req.lang = headerLang;
  is_lang = headerLang;
  local.setLocale(headerLang);
  next();
};

const getHeaderLanguage = () => is_lang;

export default {
  validateHeaderApiKey,
  validateHeaderToken,
  checkValidationRules,
  sendResponse,
  sendApiResponse,
  extractHeaderLanguage,
  getHeaderLanguage,
};
