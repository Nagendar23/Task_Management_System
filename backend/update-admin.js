import mongoose from 'mongoose';
import User from './src/models/userModel.js';

async function main() {
  try {
    await mongoose.connect('mongodb://localhost:27017/taskmanagement');
    console.log('Connected to MongoDB');
    
    const result = await User.updateOne(
      { email: 'admin@example.com' },
      { role: 'admin' }
    );
    
    console.log('User updated:', result);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();
