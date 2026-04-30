import models from '../../../../app-config/models.js';
const { CODES, common, UserDevice, User, helper, middleware, localizify, moment } = models;
const { t } = localizify;

const authModule = {

    async login(request, res) {
        const { email, mobile_number, country_code, password } = request;
        try {
            if (!password || (!email && (!mobile_number || !country_code))) {
                return middleware.sendApiResponse(res, CODES.VALIDATION_ERROR, t('rest_keywords_validation_error'),
                    { required: ['email OR (mobile_number and country_code)', 'password'] });
            }

            const whereClause = { password, is_deleted: 0 };
            console.log('whereClause', whereClause);
            if (email) whereClause.email = email;
            else { whereClause.mobile_number = mobile_number; whereClause.country_code = country_code; }

            const userData = await User.findOne({
                where: whereClause,
                attributes: ['id', 'first_name', 'last_name', 'email', 'country_code', 'mobile_number', 'profile_image', 'is_active']
            });

            if (!userData) return middleware.sendApiResponse(res, CODES.ERROR, t('rest_keywords_user_invalid_credentials'), null);
            if (userData.is_active === 0) return middleware.sendApiResponse(res, CODES.ERROR, t('rest_keywords_account_blocked'), null);

            const token = await common.generateRandomToken(64);

            await Promise.all([
                UserDevice.upsert({
                    token, user_id: userData.id,
                    device_type: request.device_type || null,
                    device_token: request.device_token || null,
                    device_name: request.device_id || null,
                    ip: request.ip || null,
                    uuid: request.uuid || null,
                    app_version: request.app_version || null,
                    os_version: request.os_version || null,
                }),
                User.update({ is_online: 1 }, { where: { id: userData.id } })
            ]);

            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_login_success'), {
                id: userData.id,
                first_name: userData.first_name,
                last_name: userData.last_name,
                email: userData.email,
                country_code: userData.country_code,
                mobile_number: userData.mobile_number,
                profile_image: userData.profile_image ? `${process.env.AWS_S3_URL}user_profile_images/${userData.profile_image}` : null,
                token,
            });
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },

    async userDetails(userId, res) {
        try {
            if (!userId) return middleware.sendApiResponse(res, CODES.VALIDATION_ERROR, t('rest_user_not_found'), null);

            const user = await User.findOne({
                where: { id: userId, is_deleted: 0, is_active: 1 },
                attributes: ['id', 'first_name', 'last_name', 'email', 'country_code', 'mobile_number', 'profile_image', 'timezone', 'createdAt'],
            });

            if (!user) return middleware.sendApiResponse(res, CODES.NOT_FOUND, t('rest_user_not_found'), null);

            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_userdetails_success'), {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                country_code: user.country_code,
                mobile_number: user.mobile_number,
                profile_image: user.profile_image ? `${process.env.AWS_S3_URL}user_profile_images/${user.profile_image}` : null,
                timezone: user.timezone,
                createdAt: user.createdAt,
            });
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },

    async logout(request, res) {
        try {
            const userId = request.user_id;
            await Promise.all([
                User.update({ is_online: 0 }, { where: { id: userId } }),
                UserDevice.update({ token: '' }, { where: { user_id: userId } })
            ]);
            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_userlogout_success'), null);
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },

};

export default authModule;
