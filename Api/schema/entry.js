exports.entry = {
  type: 'object',
  properties: {
    amount: { type: 'number' },
    type: { type: 'string', enum: ['expense', 'income'] },
    description: { type: 'string', isNotEmpty: true },
    date: { type: 'string', format: 'date-time' }
  },
  required: ['amount', 'type', 'description', 'date'],
  additionalProperties: false
};
