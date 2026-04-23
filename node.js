const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // ლოკალური ბაზის ან Cloud (MongoDB Atlas) ლინკი
    const URI = 'mongodb://localhost:27017/myDatabaseName';

    await mongoose.connect(URI);
    console.log('✅ MongoDB Connected Successfully');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    // პროცესის შეწყვეტა თუ ბაზას ვერ დავუკავშირდით
    process.exit(1);
  }
};

mongoose.connection.on('connected', () => {
  console.log('Mongoose is connected to the database');
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose is disconnected');
});

mongoose.connection.on('error', (err) => {
  console.log('Mongoose connection error: ', err);
});

const userSchema = new mongoose.Schema(
  {
    username: String,
    email: String,
  },
  {
    timestamps: true, // ავტომატურად ამატებს createdAt და updatedAt ველებს
    strict: true      // არ შეინახავს ველებს, რომლებიც სქემაში არ წერია
  }
);

// მოდელის შექმნა ('User' გახდება კოლექცია 'users' მონაცემთა ბაზაში)
const User = mongoose.model('User', userSchema);

const userSchema = new mongoose.Schema({
  name: String,
  addresses: [{ city: String, street: String }] // Subdocuments
});

const postSchema = new mongoose.Schema({
  title: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Reference
});

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'სახელი სავალდებულოა'], // Custom error message
    trim: true, // აშორებს ზედმეტ Space-ებს თავში და ბოლოში
    minlength: 3
  },
  status: {
    type: String,
    enum: ['active', 'out_of_stock', 'archived'], // მხოლოდ ამ 3-დან ერთერთი შეიძლება იყოს
    default: 'active'
  }
});

const userSchema = new mongoose.Schema({
  name: String,
  age: {
    type: Number,
    min: [18, 'ასაკი უნდა იყოს მინიმუმ 18'],
    max: 100
  }
});
const userSchema = new mongoose.Schema({
isActive: { type: Boolean, default: true },

registeredAt: {
  type: Date,
  default: Date.now 
  //ვტომატურად ჩაიწერება მიმდინარე დრო
},

category: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'Category', // რომელ მოდელს ეხება ეს ID
  required: true
},

tags: [String], // სტრინგების მასივი: ['tech', 'js', 'mongoose']
friends: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] // მომხმარებლების ID-ების მასივი

,





  });




connectDB();