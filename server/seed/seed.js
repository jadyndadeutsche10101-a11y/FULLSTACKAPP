import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import User from '../models/User.js';
import Note from '../models/Note.js';
import { buildNotes, buildProjects, buildTasks, demoUser } from '../utils/seedData.js';

dotenv.config();

async function seed() {
  await connectDB();

  await Promise.all([Note.deleteMany(), Task.deleteMany(), Project.deleteMany(), User.deleteMany()]);

  const user = await User.create(demoUser);
  const projects = await Project.insertMany(buildProjects(user._id));
  const projectIds = projects.map((project) => project._id);
  await Task.insertMany(buildTasks(user._id, projectIds));
  await Note.insertMany(buildNotes(user._id, projectIds));

  console.log('Demo data seeded successfully.');
  console.log('Demo login: demo@studysprint.com / password123');
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
