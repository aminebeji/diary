const mongoose = require('mongoose');
const softDelete = require('../helpers/softDelete');
const dbFields = require('../helpers/dbFields');

const { Schema } = mongoose;

const schema = Schema(
  {
    amount: {
      type: Number,
      required: true
    },
    type: {
      type: String,
      enum: ['expense', 'income'],
      required: true
    },
    description: {
      type: String,
      trim: true,
      required: true
    },
    date: {
      type: Date,
      default: Date.now,
      required: true
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    }
  },
  {
    timestamps: true
  }
);

schema.plugin(softDelete);
schema.plugin(dbFields, {
  fields: {
    listing: ['_id', 'amount', 'type', 'description', 'date', 'user', 'createdAt', 'updatedAt']
  }
});

module.exports = mongoose.models.Entry || mongoose.model('Entry', schema);
