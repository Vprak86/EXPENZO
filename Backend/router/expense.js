const { createTransaction, handleGetTransaction } = require('../controller/expense');

const router = require('express').Router();


router.post('/transaction',createTransaction);

router.get('/transaction',handleGetTransaction);


module.exports = router;