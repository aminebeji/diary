const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/user');
const Company = require('./models/company');

async function seed() {
  const uri = `mongodb://${process.env.MONGO_DATABASE_USERNAME}:${process.env.MONGO_DATABASE_PASSWORD}@${process.env.MONGO_DATABASE_HOST}:27017/${process.env.MONGO_DATABASE_NAME}`;
  
  let connected = false;
  while (!connected) {
    try {
      await mongoose.connect(uri);
      connected = true;
    } catch (err) {
      console.log('Waiting for MongoDB connection...');
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  console.log('Connected to MongoDB for seeding...');
  
  await User.deleteMany({});
  await Company.deleteMany({});

  const company = new Company({
    name: 'MEBlabs',
    status: 'active'
  });
  await company.save();

  const user = new User({
    name: 'Test',
    lastname: 'User',
    email: 'test@meblabs.com',
    password: 'testtest',
    roles: ['admin'],
    company: { id: company._id, name: company.name },
    active: true
  });
  
  await user.save();

  console.log('Test user created successfully!');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
