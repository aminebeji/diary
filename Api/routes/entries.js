const express = require('express');
const controller = require('../controllers/entries');
const { isAuth } = require('../middlewares/isAuth');
const { validator } = require('../middlewares/validator');

const router = express.Router();

router
  .route('/')
  .get(isAuth, controller.get)
  .post(validator({ body: 'entry' }), isAuth, controller.create);

router
  .route('/:id')
  .patch(validator({ body: 'entry', params: 'id' }), isAuth, controller.update)
  .delete(validator({ params: 'id' }), isAuth, controller.delete);

module.exports = router;
