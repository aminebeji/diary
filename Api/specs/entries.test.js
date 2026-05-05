const supertest = require('supertest');

const app = require('../app');
const db = require('../db/connect-test');
const User = require('../models/user');
const Entry = require('../models/entry');
const { genereteAuthToken } = require('../helpers/auth');

const agent = supertest.agent(app);

let user;
let userToken;

beforeAll(async () => await db.connect());
beforeEach(async () => {
  await db.clear();

  const UserCreation = async () => {
    user = await new User({
      email: 'user@test.com',
      password: 'testtest',
      name: 'Test',
      lastname: 'User',
      lang: 'EN',
      active: true
    }).save();

    userToken = genereteAuthToken(user).token;
  };

  return UserCreation();
});
afterEach(() => jest.clearAllMocks());
afterAll(async () => await db.close());

describe('Entries CRUD', () => {
  describe('POST /entries', () => {
    test('Create new entry', () =>
      agent
        .post('/entries')
        .set('Cookie', `accessToken=${userToken}`)
        .send({ amount: 100, type: 'income', description: 'Salary', date: new Date().toISOString() })
        .expect(200)
        .then(res => {
          expect(res.body).toEqual(
            expect.objectContaining({
              amount: 100,
              type: 'income',
              description: 'Salary',
              user: user.id
            })
          );
        }));

    test('Create new entry without amount should fail validation', () =>
      agent
        .post('/entries')
        .set('Cookie', `accessToken=${userToken}`)
        .send({ type: 'income', description: 'Salary', date: new Date().toISOString() })
        .expect(400)
        .then(res => {
          expect(res.body.error).toBe(201); // Missing parameter
        }));
  });

  describe('GET /entries', () => {
    test('Get all entries for user', async () => {
      await new Entry({
        amount: 50,
        type: 'expense',
        description: 'Food',
        date: new Date(),
        user: user.id
      }).save();

      return agent
        .get('/entries')
        .set('Cookie', `accessToken=${userToken}`)
        .expect(200)
        .then(res => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].amount).toBe(50);
        });
    });
  });

  describe('PATCH /entries/:id', () => {
    test('Update entry', async () => {
      const entry = await new Entry({
        amount: 50,
        type: 'expense',
        description: 'Food',
        date: new Date(),
        user: user.id
      }).save();

      return agent
        .patch(`/entries/${entry.id}`)
        .set('Cookie', `accessToken=${userToken}`)
        .send({ amount: 60, type: 'expense', description: 'Groceries', date: new Date().toISOString() })
        .expect(200)
        .then(res => {
          expect(res.body.amount).toBe(60);
          expect(res.body.description).toBe('Groceries');
        });
    });
  });

  describe('DELETE /entries/:id', () => {
    test('Delete entry', async () => {
      const entry = await new Entry({
        amount: 50,
        type: 'expense',
        description: 'Food',
        date: new Date(),
        user: user.id
      }).save();

      await agent
        .delete(`/entries/${entry.id}`)
        .set('Cookie', `accessToken=${userToken}`)
        .expect(200)
        .then(res => {
          expect(res.body.message).toBe('Entry deleted successfully');
        });

      return agent
        .get('/entries')
        .set('Cookie', `accessToken=${userToken}`)
        .expect(200)
        .then(res => {
          expect(res.body).toHaveLength(0); // soft deleted entry shouldn't be returned by getter
        });
    });
  });
});
