import authModule from '../module/authModule.js';
import middleware from '../../../../middleware/headerValidator.js';
import validationRules from '../validation_rules.js';
import CODES from '../../../../app-config/status_code.js';

const authController = {

    async login(request, res) {
        request = request.body;
        const valid = middleware.checkValidationRules(request, validationRules.login);
        if (valid.status) return authModule.login(request, res);
        return middleware.sendApiResponse(res, CODES.VALIDATION_ERROR, valid.error, null);
    },

    async userDetails(request, res) {
        return authModule.userDetails(request.user_id, res);
    },

    async logout(request, res) {
        console.log('logout controller');
        return authModule.logout(request, res);
    },

};

export default authController;
