import userModule from '../module/userModule.js';
import middleware from '../../../../middleware/headerValidator.js';
import validationRules from '../validation_rules.js';
import CODES from '../../../../app-config/status_code.js';

const userController = {

    async login(request, res) {
        request = request.body;
        const valid = middleware.checkValidationRules(request, validationRules.login);
        if (valid.status) return userModule.login(request, res);
        return middleware.sendApiResponse(res, CODES.VALIDATION_ERROR, valid.error, null);
    },

    async userDetails(request, res) {
        return userModule.userDetails(request.user_id, res);
    },

    async logout(request, res) {
        return userModule.logout(request, res);
    },

};

export default userController;
