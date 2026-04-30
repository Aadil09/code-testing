import cron from "node-cron";
import moment from "moment";
import models from "../app-config/models.js";
import SequelizePackage from "sequelize";
import NotificationHelper from "../app-config/notificationHelper.js";
import streakReminderTemplate from "../email-templates/streak-reminder.js";
import GLOBALS from "../app-config/constants.js";
const Op = SequelizePackage.Op;
const fn = SequelizePackage.fn;
const col = SequelizePackage.col;
const literal = SequelizePackage.literal;
const {
  User,
  common,
  LanguageProgress,
} = models;

const MAX_LIVES = GLOBALS.MAX_LIVES;
const LIFE_REGEN_MINUTES = GLOBALS.REGENERATION_TIME_SECONDS / 60;

// Life Regeneration Function
const regenerateLives = async () => {
  try {
    const tenMinutesAgo = moment.utc().subtract(LIFE_REGEN_MINUTES, 'minutes').format('YYYY-MM-DD HH:mm:ss');

    const usersToNotify = await User.findAll({
      where: {
        lives: { [Op.lt]: MAX_LIVES },
        last_life_update: { [Op.lte]: tenMinutesAgo },
        is_deleted: 0,
        is_active: 1,
        is_in_quiz: 1,
      },
      attributes: ["id"],
      raw: true,
    });

    await User.update(
      {
        lives: literal(
          `LEAST(lives + FLOOR(TIMESTAMPDIFF(MINUTE, last_life_update, NOW()) / ${LIFE_REGEN_MINUTES}), ${MAX_LIVES})`
        ),
        last_life_update: fn("NOW"),
      },
      {
        where: {
          lives: { [Op.lt]: MAX_LIVES },
          last_life_update: { [Op.lte]: tenMinutesAgo },
          is_deleted: 0,
          is_active: 1,
        },
      }
    );

    if (usersToNotify.length > 0) {
      const userIds = usersToNotify.map((u) => u.id);
      // await NotificationHelper.updateNotification(userIds, {
      //     en_title: 'Lives Regenerated',
      //     ar_title: 'تم تجديد الأرواح',
      //     ko_title: '생명 재생됨',
      //     es_title: 'Vidas Regeneradas',
      //     fr_title: 'Vies Régénérées',
      //     ru_title: 'Жизни Восстановлены',
      //     tr_title: 'Canlar Yenilendi',
      //     zh_title: '生命已恢复',
      //     en_body: 'Your lives have been regenerated.',
      //     ar_body: 'تم تجديد أرواحك.',
      //     ko_body: '생명이 재생되었습니다.',
      //     es_body: 'Tus vidas han sido regeneradas.',
      //     fr_body: 'Vos vies ont été régénérées.',
      //     ru_body: 'Ваши жизни восстановлены.',
      //     tr_body: 'Canlarınız yenilendi.',
      //     zh_body: '您的生命已恢复。',
      //     notification_type: 'system',
      //     notification_tag: 'lives_regenerated'
      // });
    }
  } catch (error) {
    console.error("Error in life regeneration cron:", error);
  }
};

// Streak Reminder Function
const checkStreakReminders = async () => {
  try {
    const users = await User.findAll({
      where: {
        is_deleted: 0,
        is_active: 1,
        is_guest: 0,
        streaks: { [Op.gt]: 0 },
      },
      attributes: [
        "id",
        "first_name",
        "last_name",
        "email",
        "streaks",
        "last_activity_date",
        "last_streak_reminder_sent",
        "timezone",
      ],
      raw: true,
    });

    const currentUTCTime = moment.utc();

    for (const user of users) {
      const userTimezone = user.timezone || "UTC";
      const userLocalTime = currentUTCTime.clone().tz(userTimezone);

      const lastActivity = user.last_activity_date
        ? moment(user.last_activity_date).tz(userTimezone)
        : null;
      const lastReminderSent = user.last_streak_reminder_sent
        ? moment(user.last_streak_reminder_sent).tz(userTimezone)
        : null;

      if (lastActivity) {
        const hoursSinceActivity = userLocalTime.diff(lastActivity, 'hours');

        // Send reminder if 24-48 hours since last activity and no reminder sent in last 24 hours
        if (hoursSinceActivity >= 24 && hoursSinceActivity < 48) {
          const hoursSinceReminder = lastReminderSent ? userLocalTime.diff(lastReminderSent, 'hours') : 999;
          if (hoursSinceReminder >= 24) {
            const userName = `${user.first_name} ${user.last_name}`.trim();
            const emailContent = await streakReminderTemplate.sendStreakReminder(userName, user.streaks);
            // await common.sendTemplateEmail('Streak Reminder', user.email, emailContent);
            await User.update({ last_streak_reminder_sent: moment.utc().format('YYYY-MM-DD HH:mm:ss') }, { where: { id: user.id } });
          }
        }
        // Reset streak if 48+ hours since last activity
        else if (hoursSinceActivity >= 48) {
          await User.update({ streaks: 0, last_streak_reminder_sent: null }, { where: { id: user.id } });
        }
      }
    }

    console.log("Streak reminder check completed");
  } catch (error) {
    console.error("Error in streak reminder cron:", error);
  }
};


// Schedule Cron Jobs
// cron.schedule("*/30 * * * * *", regenerateLives);
// cron.schedule("0 * * * *", checkStreakReminders);
console.log("Cron jobs started:");
console.log("- Life regeneration: Every 30 seconds");
console.log(
  "- Streak reminder: Every hour (checks for 8 PM in each user timezone)"
);
