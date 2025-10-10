const { handleSigninUser, handleLoginUser } = require('../controller/user');

const router  = require('express').Router();

router.post('/',handleSigninUser);

router.post('/login',handleLoginUser);

module.exports = router;