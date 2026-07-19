import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({ path: ".env.development" });

import UserCollection from "../models/User/UserCollection";
import ArticleCollection from "../models/Article/ArticleCollection";
import ThreadCollection from "../models/Thread/ThreadCollection";

interface User {
  email: string;
  password: string;
  name: string;
  gender: string;
  address?: string;
  website?: string;
  avatarUrl?: string;
}

interface Article {
  author: string;
  title: string;
  content: string;
  summary: string;
  likes: string[];
  commentsCount: number;
  lastCommentedAt: string;
  lastCommentedBy: string;
}

interface Thread {
  author: string;
  title: string;
  content: string;
  likes: string[];
  commentsCount: number;
  lastCommentedAt: string;
  lastCommentedBy: string;
  removedEternally: boolean;
}

const mockUsers: Omit<User, "_id">[] = [
  {
    email: "admin@example.com",
    password: "admin123",
    name: "Admin User",
    gender: "male",
    address: "123 Admin Street",
    website: "https://example.com",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
  },
  {
    email: "user1@example.com",
    password: "admin123",
    name: "John Doe",
    gender: "male",
    address: "456 Main Street",
    website: "https://johndoe.com",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
  },
  {
    email: "user2@example.com",
    password: "admin123",
    name: "Jane Smith",
    gender: "female",
    address: "789 Oak Avenue",
    website: "https://janesmith.com",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
  },
  {
    email: "user3@example.com",
    password: "admin123",
    name: "Bob Johnson",
    gender: "male",
    address: "321 Pine Road",
    website: "https://bobjohnson.com",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
  },
];

const mockArticles = [
  {
    title: "Getting Started with React",
    content: "<p>React is a popular JavaScript library for building user interfaces. Learn the basics and get started!</p>",
    summary: "Introduction to React and its core concepts.",
  },
  {
    title: "Node.js Best Practices",
    content: "<p>Learn the best practices for building scalable Node.js applications. This includes code organization, error handling, and performance optimization.</p>",
    summary: "Essential best practices for Node.js development.",
  },
  {
    title: "TypeScript Fundamentals",
    content: "<p>TypeScript adds optional static typing to JavaScript. Discover how TypeScript can improve your development workflow.</p>",
    summary: "Fundamental concepts of TypeScript.",
  },
  {
    title: "MongoDB Query Optimization",
    content: "<p>Optimize your MongoDB queries for better performance. Learn about indexing, aggregation, and query patterns.</p>",
    summary: "Tips and tricks for MongoDB query optimization.",
  },
  {
    title: "Database Design Principles",
    content: "<p>Good database design is crucial for application performance. Learn the key principles of database design.</p>",
    summary: "Fundamental principles of database design.",
  },
];

const mockThreads = [
  {
    title: "What's your favorite IDE?",
    content: "Let's discuss the best IDEs for web development. Share your thoughts!",
  },
  {
    title: "Tips for Remote Work",
    content: "Working remotely can be challenging. What tips do you have for staying productive?",
  },
  {
    title: "Best Practices for Git Workflow",
    content: "How do you manage your Git workflow? Share your branching strategies.",
  },
  {
    title: "Learning Resources for JavaScript",
    content: "What are the best resources for learning JavaScript in 2024?",
  },
  {
    title: "React vs Vue vs Angular",
    content: "Which framework do you prefer and why? Let's have a friendly discussion.",
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/typescript-mern-starter");
    console.log("Connected to MongoDB");

    await UserCollection.deleteMany({});
    await ArticleCollection.deleteMany({});
    await ThreadCollection.deleteMany({});
    console.log("Cleared existing data");

    const users = await Promise.all(mockUsers.map(async (userData) => {
      const user = new UserCollection(userData);
      return user.save();
    }));
    console.log(`Created ${users.length} users`);

    const articles: any[] = mockArticles.map((article, index) => ({
      ...article,
      author: users[index % users.length]._id.toString(),
      likes: [],
      commentsCount: Math.floor(Math.random() * 10),
      lastCommentedAt: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
      lastCommentedBy: users[(index + 1) % users.length]._id.toString(),
    }));
    await ArticleCollection.insertMany(articles);
    console.log(`Created ${articles.length} articles`);

    const threads: any[] = mockThreads.map((thread, index) => ({
      ...thread,
      author: users[index % users.length]._id.toString(),
      likes: [],
      commentsCount: Math.floor(Math.random() * 15),
      lastCommentedAt: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
      lastCommentedBy: users[(index + 1) % users.length]._id.toString(),
      removedEternally: false,
    }));
    await ThreadCollection.insertMany(threads);
    console.log(`Created ${threads.length} threads`);

    console.log("Seed data created successfully");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
}

seed();
