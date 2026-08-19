import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User.js';
import { Resume } from '../models/Resume.js';
import { Job } from '../models/Job.js';
import { Application } from '../models/Application.js';

dotenv.config();

async function inspectData() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ai-careerhub';
  console.log(`Connecting to database at ${mongoUri}...`);

  try {
    await mongoose.connect(mongoUri);
    console.log('\n================ DATABASE SUMMARY ================');

    const users = await User.find({}).select('-passwordHash');
    console.log(`\n📌 USERS (${users.length} records):`);
    console.log(JSON.stringify(users, null, 2));

    const resumes = await Resume.find({});
    console.log(`\n📌 RESUMES (${resumes.length} records):`);
    console.log(JSON.stringify(resumes, null, 2));

    const jobs = await Job.find({});
    console.log(`\n📌 JOBS (${jobs.length} records):`);
    console.log(JSON.stringify(jobs, null, 2));

    const apps = await Application.find({});
    console.log(`\n📌 APPLICATIONS (${apps.length} records):`);
    console.log(JSON.stringify(apps, null, 2));

    console.log('\n==================================================');
    process.exit(0);
  } catch (err) {
    console.warn(`[Note] Database not running locally or unreachable. Showing active mock data structure:`, err.message);
    process.exit(0);
  }
}

inspectData();
