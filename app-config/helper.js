import middleware from "../middleware/headerValidator.js";
import CODES from "../app-config/status_code.js";
import _ from "lodash";
const helper = {
  async convertToJson(arr) {
    const type = await this.checkType(arr);
    if (type == "Array") {
      return arr.map((data) => data.toJSON());
    } else {
      return arr.toJSON();
    }
  },
  async checkType(value) {
    if (Array.isArray(value)) {
      return "Array";
    } else if (value && typeof value === "object") {
      return "Object";
    } else {
      return "Neither Object nor Array";
    }
  },

  async pagingParams(params) {
    const { page, limit } = params;
    return {
      offset: Number(page) < 1 ? 0 : (Number(page) - 1) * Number(limit),
      limit: Number(limit),
    };
  },

  async paginate(resultset, params) {
    const { rows = [], count = 0 } = resultset;

    if (!params || !params.page || !params.limit) {
      return {
        paging: {
          total: count,
          page_no: 1,
          page_length: rows.length,
          total_page: 1,
          page_limit: count,
        },
        data: rows,
      };
    }

    const page = Number(params.page) < 1 ? 1 : Number(params.page);
    const limit = Number(params.limit) || 10;

    return {
      paging: {
        total: count,
        page_no: page,
        page_length: rows.length,
        total_page: Math.ceil(count / limit),
        page_limit: limit,
      },
      data: rows,
    };
  },

  async returnApiOrRaw(is_come = 0, res, data, successMessage) {
    return is_come == 1
      ? data
      : middleware.sendApiResponse(res, CODES.SUCCESS, successMessage, data);
  },

  async returnApiOrRawFailed(is_come = 0, res, failedMessage) {
    return is_come == 1
      ? []
      : middleware.sendApiResponse(res, CODES.NOT_FOUND, failedMessage, null);
  },

  async getAllDatesBetween(startDate, endDate) {
    const dateArray = [];
    let currentDate = new Date(startDate);

    while (currentDate <= new Date(endDate)) {
      dateArray.push(currentDate.toISOString().slice(0, 10));
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return dateArray;
  },

  async isTimeOverlap(start1, end1, start2, end2) {
    return (
      new Date(start1) < new Date(end2) && new Date(start2) < new Date(end1)
    );
  },

  async timesOverlap(startTime1, endTime1, startTime2, endTime2) {
    // Convert the times into Date objects for easier comparison
    const start1 = new Date(`1970-01-01T${startTime1}:00`);
    const end1 = new Date(`1970-01-01T${endTime1}:00`);
    const start2 = new Date(`1970-01-01T${startTime2}:00`);
    const end2 = new Date(`1970-01-01T${endTime2}:00`);

    // Check if the two time periods overlap
    return start1 < end2 && end1 > start2;
  },

  async generateTimeSlots(startTime, endTime, slotDuration) {
    const slots = [];
    let start = new Date(`1970-01-01T${startTime}`);
    const end = new Date(`1970-01-01T${endTime}`);

    while (start < end) {
      const formattedStart = start.toTimeString().slice(0, 5);

      let nextSlot = new Date(start.getTime() + slotDuration * 60000);
      const formattedEnd = nextSlot.toTimeString().slice(0, 5);

      if (nextSlot > end) break;

      slots.push({ start: formattedStart, end: formattedEnd });
      start = nextSlot;
    }

    return slots;
  },

  async getDayName(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { weekday: "long" });
  },

  async getLangField(fieldName = "name", lang = "en") {
    const headerLang = await middleware.getHeaderLanguage();
    return headerLang === "ar" ? `ar_${fieldName}` : fieldName;
  },

  async LangchangeFiled(fieldName = "name", lang = "en") {
    return lang === "ar" ? `ar_${fieldName}` : fieldName;
  },

  async transformLocalizedItem(item, lang, fieldMap = {}) {
    const result = {};

    for (const key in fieldMap) {
      const value = fieldMap[key];

      if (Array.isArray(value)) {
        const [path, customKey] = value;

        const localizedNameField = lang === "ar" ? "ar_name" : "name";

        result[customKey] =
          path?.[localizedNameField] || path?.["name"] || null;
      } else {
        result[key] =
          lang === "ar" && item[`ar_${value}`]
            ? item[`ar_${value}`]
            : item[value] || null;
      }
    }

    return result;
  },

  async getTotalDays(startDateTime, endDateTime) {
    const start = new Date(startDateTime);
    const end = new Date(endDateTime);
    const timeDiff = end.getTime() - start.getTime();
    const dayCount = Math.ceil(timeDiff / (1000 * 60 * 60 * 24)) + 1;
    return dayCount;
  },

  async adminSettingValue(value) {
    const adminsetting = await Settingschema.findOne({
      where: {
        attribute_name: value,
        is_active: 1,
        is_deleted: 0,
      },
      raw: true,
      nest: true,
    });

    return adminsetting;
  },

  async genrateRandomOtp() {
    return Math.floor(1000 + Math.random() * 9000);
  },

  async sortingParams(params) {
    return _.split(params, ",").map((item) => _.split(item, ":"));
  },

  async generateRandomString(length) {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    const charactersLength = characters.length;

    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }

    return result;
  },

  async formatNumberString(count) {
    if (count >= 1_000_000_000) {
      return (count / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "T";
    } else if (count >= 1_000_000) {
      return (count / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
    } else if (count >= 1_000) {
      return (count / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
    } else {
      return count.toString();
    }
  },
};

export default helper;
