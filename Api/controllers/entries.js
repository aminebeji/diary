const Entry = require('../models/entry');
const { SendData, ServerError, NotFound } = require('../helpers/response');
const getter = require('../helpers/getter');

exports.get = async (req, res, next) => {
  try {
    const { user } = res.locals;
    const query = { user: user.id };

    const data = await getter(Entry, query, req, res);
    return next(SendData(data));
  } catch (err) {
    return next(ServerError(err));
  }
};

exports.create = async ({ body }, { locals: { user } }, next) => {
  try {
    const entry = new Entry({
      ...body,
      user: user.id
    });
    await entry.save();
    return next(SendData(entry.response('listing')));
  } catch (err) {
    return next(ServerError(err));
  }
};

exports.update = async ({ params: { id }, body }, { locals: { user } }, next) => {
  try {
    const entry = await Entry.findOne({ _id: id, user: user.id });
    if (!entry) return next(NotFound());

    Object.assign(entry, body);
    await entry.save();

    return next(SendData(entry.response('listing')));
  } catch (err) {
    return next(ServerError(err));
  }
};

exports.delete = async ({ params: { id } }, { locals: { user } }, next) => {
  try {
    const entry = await Entry.findOne({ _id: id, user: user.id });
    if (!entry) return next(NotFound());

    await entry.softDelete();

    return next(SendData({ message: 'Entry deleted successfully' }));
  } catch (err) {
    return next(ServerError(err));
  }
};
