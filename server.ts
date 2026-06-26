/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { Course, UserProfile, UserProgress, DiscussionMessage } from "./src/types";
import { INITIAL_COURSES, ROADMAPS } from "./src/data";

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "database.json");

app.use(express.json());

// Ensure Database File Exists
interface DatabaseSchema {
  users: Array<UserProfile & { passwordHash: string }>;
  courses: Course[];
  discussions: DiscussionMessage[];
}

function initDatabase() {
  if (!fs.existsSync(DB_FILE)) {
    // Generate initial password hashes
    const studentSalt = crypto.randomBytes(16).toString("hex");
    const studentHash = crypto.pbkdf2Sync("student123", studentSalt, 1000, 64, "sha512").toString("hex") + ":" + studentSalt;

    const adminSalt = crypto.randomBytes(16).toString("hex");
    const adminHash = crypto.pbkdf2Sync("admin123", adminSalt, 1000, 64, "sha512").toString("hex") + ":" + adminSalt;

    const initialDb: DatabaseSchema = {
      users: [
        {
          id: "u-student",
          name: "Rishitha Rayapati",
          email: "rishitharayapati40@gmail.com",
          isAdmin: false,
          passwordHash: studentHash,
          progress: {
            completedTopics: {
              "dsa": ["dsa-1", "dsa-2"],
              "web-dev": ["web-1"]
            },
            savedCourses: ["c1", "c4"],
            streakCount: 3,
            lastActiveDate: new Date().toISOString().split("T")[0],
            recentlyVisited: ["c1", "c2"],
            activityLogs: [
              {
                id: "log-init-1",
                action: "Saved Course",
                details: "Added 'Google Data Analytics Professional Certificate' to bookmarks",
                timestamp: new Date(Date.now() - 3600000 * 4).toISOString()
              },
              {
                id: "log-init-2",
                action: "Completed Topic",
                details: "Marked as complete: 'Asymptotic Notation (Big-O)' under Data Structures & Algorithms Roadmap",
                timestamp: new Date(Date.now() - 3600000 * 24).toISOString()
              },
              {
                id: "log-init-3",
                action: "Completed Topic",
                details: "Marked as complete: 'HTML/CSS Basics' under Web Development Roadmap",
                timestamp: new Date(Date.now() - 3600000 * 48).toISOString()
              },
              {
                id: "log-init-4",
                action: "Account Registration",
                details: "Account registered successfully for Rishitha Rayapati.",
                timestamp: new Date(Date.now() - 3600000 * 72).toISOString()
              }
            ]
          }
        },
        {
          id: "u-admin",
          name: "CertifyHub Admin",
          email: "admin@certifyhub.com",
          isAdmin: true,
          passwordHash: adminHash,
          progress: {
            completedTopics: {},
            savedCourses: [],
            streakCount: 1,
            lastActiveDate: new Date().toISOString().split("T")[0],
            recentlyVisited: [],
            activityLogs: []
          }
        }
      ],
      courses: INITIAL_COURSES,
      discussions: [
        {
          id: "disc-1",
          courseId: "c1",
          userName: "Amit Patel",
          userEmail: "student@certifyhub.com",
          message: "Excellent, highly comprehensive overview of Pandas and basic data clean-ups. Highly recommended!",
          createdAt: new Date(Date.now() - 48 * 3600000).toISOString()
        },
        {
          id: "disc-2",
          courseId: "c1",
          userName: "Jane Miller",
          userEmail: "student2@certifyhub.com",
          message: "Is it completely free? Yes, you can audit the course and learn everything without the paid certificate!",
          createdAt: new Date(Date.now() - 24 * 3600000).toISOString()
        }
      ]
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), "utf8");
    console.log("Database seeded successfully.");
  }
}

initDatabase();

// Database Helper Functions
function readDb(): DatabaseSchema {
  try {
    const data = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading database file, reinitializing", error);
    fs.unlinkSync(DB_FILE);
    initDatabase();
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  }
}

function writeDb(db: DatabaseSchema) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}

function addActivityLog(user: any, action: string, details: string) {
  if (!user.progress) {
    user.progress = { completedTopics: {}, savedCourses: [], streakCount: 1, lastActiveDate: new Date().toISOString().split("T")[0], recentlyVisited: [] };
  }
  if (!user.progress.activityLogs) {
    user.progress.activityLogs = [];
  }
  user.progress.activityLogs.unshift({
    id: "log-" + crypto.randomBytes(8).toString("hex"),
    action,
    details,
    timestamp: new Date().toISOString()
  });
  user.progress.activityLogs = user.progress.activityLogs.slice(0, 100);
}

// Authentication Middleware & Helpers
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return `${hash}:${salt}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [hash, salt] = stored.split(":");
  const testHash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return hash === testHash;
}

// Simple Base64 token generation as a lightweight JWT alternative
function generateToken(user: UserProfile): string {
  const payload = JSON.stringify({ id: user.id, email: user.email, isAdmin: user.isAdmin, exp: Date.now() + 86400000 });
  return Buffer.from(payload).toString("base64");
}

function authenticate(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No authorization token provided" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = JSON.parse(Buffer.from(token, "base64").toString("utf8"));
    if (decoded.exp < Date.now()) {
      return res.status(401).json({ error: "Session expired. Please log in again." });
    }
    (req as any).user = decoded;
    next();
  } catch (e) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

// ==================== AUTH ENDPOINTS ====================

app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email, and password are required" });
  }

  const db = readDb();
  if (db.users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({ error: "An account with this email already exists" });
  }

  const passwordHash = hashPassword(password);
  const newUser: UserProfile & { passwordHash: string } = {
    id: "u-" + crypto.randomBytes(8).toString("hex"),
    name,
    email: email.toLowerCase(),
    isAdmin: false,
    passwordHash,
    progress: {
      completedTopics: {},
      savedCourses: [],
      streakCount: 1,
      lastActiveDate: new Date().toISOString().split("T")[0],
      recentlyVisited: [],
      activityLogs: []
    }
  };

  addActivityLog(newUser, "Account Registration", "Account registered successfully for " + name);
  db.users.push(newUser);
  writeDb(db);

  const { passwordHash: _, ...profile } = newUser;
  const token = generateToken(profile);
  res.status(201).json({ token, profile });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const db = readDb();
  const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  // Update streak if active on a new day
  const todayStr = new Date().toISOString().split("T")[0];
  if (user.progress.lastActiveDate !== todayStr) {
    const lastActive = new Date(user.progress.lastActiveDate);
    const today = new Date(todayStr);
    const diffTime = Math.abs(today.getTime() - lastActive.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      user.progress.streakCount += 1;
    } else if (diffDays > 1) {
      user.progress.streakCount = 1;
    }
    user.progress.lastActiveDate = todayStr;
    writeDb(db);
  }

  const { passwordHash: _, ...profile } = user;
  const token = generateToken(profile);
  addActivityLog(user, "User Logged In", "Logged into the student platform");
  writeDb(db);
  res.json({ token, profile });
});

app.get("/api/auth/profile", authenticate, (req, res) => {
  const userId = (req as any).user.id;
  const db = readDb();
  const user = db.users.find((u) => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: "User profile not found" });
  }
  const { passwordHash: _, ...profile } = user;
  res.json({ profile });
});

app.put("/api/auth/profile", authenticate, (req, res) => {
  const userId = (req as any).user.id;
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  const db = readDb();
  const user = db.users.find((u) => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: "User profile not found" });
  }

  // Check unique email
  if (user.email.toLowerCase() !== email.toLowerCase()) {
    const exists = db.users.some((u) => u.email.toLowerCase() === email.toLowerCase() && u.id !== userId);
    if (exists) {
      return res.status(400).json({ error: "Email is already taken by another user" });
    }
  }

  user.name = name;
  user.email = email.toLowerCase();
  addActivityLog(user, "Profile Updated", "Updated profile settings (Name: " + name + ", Email: " + email + ")");
  writeDb(db);

  const { passwordHash: _, ...profile } = user;
  res.json({ profile });
});

app.post("/api/auth/forgot-password", (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Email address is required" });
  }
  const db = readDb();
  const exists = db.users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    res.json({ message: "Password reset instructions have been sent to your email. (Simulated)" });
  } else {
    res.status(404).json({ error: "No account found with this email address" });
  }
});

// ==================== COURSE ENDPOINTS ====================

app.get("/api/courses", (req, res) => {
  const db = readDb();
  res.json(db.courses);
});

// Create Course (Admin only)
app.post("/api/courses", authenticate, (req, res) => {
  const user = (req as any).user;
  if (!user.isAdmin) {
    return res.status(403).json({ error: "Permission denied. Admin credentials required." });
  }

  const courseData: Omit<Course, "id" | "createdAt" | "updatedAt"> = req.body;
  if (!courseData.title || !courseData.platform || !courseData.officialCourseURL) {
    return res.status(400).json({ error: "Course title, platform and official course URL are required" });
  }

  const db = readDb();
  const newCourse: Course = {
    ...courseData,
    id: "c-" + crypto.randomBytes(8).toString("hex"),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  } as Course;

  db.courses.push(newCourse);
  writeDb(db);
  res.status(201).json(newCourse);
});

// Edit Course (Admin only)
app.put("/api/courses/:id", authenticate, (req, res) => {
  const user = (req as any).user;
  if (!user.isAdmin) {
    return res.status(403).json({ error: "Permission denied. Admin credentials required." });
  }

  const { id } = req.params;
  const db = readDb();
  const courseIndex = db.courses.findIndex((c) => c.id === id);
  if (courseIndex === -1) {
    return res.status(404).json({ error: "Course not found" });
  }

  db.courses[courseIndex] = {
    ...db.courses[courseIndex],
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  writeDb(db);
  res.json(db.courses[courseIndex]);
});

// Delete Course (Admin only)
app.delete("/api/courses/:id", authenticate, (req, res) => {
  const user = (req as any).user;
  if (!user.isAdmin) {
    return res.status(403).json({ error: "Permission denied. Admin credentials required." });
  }

  const { id } = req.params;
  const db = readDb();
  const initialLen = db.courses.length;
  db.courses = db.courses.filter((c) => c.id !== id);
  if (db.courses.length === initialLen) {
    return res.status(404).json({ error: "Course not found" });
  }

  writeDb(db);
  res.json({ message: "Course deleted successfully" });
});

// Visit/Open Course Logger
app.post("/api/courses/:id/visit", authenticate, (req, res) => {
  const userId = (req as any).user.id;
  const { id } = req.params;

  const db = readDb();
  const user = db.users.find((u) => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  const visited = user.progress.recentlyVisited || [];
  // Keep unique and up to 10 entries
  const filtered = visited.filter((cid) => cid !== id);
  user.progress.recentlyVisited = [id, ...filtered].slice(0, 10);

  const course = db.courses.find((c) => c.id === id);
  if (course) {
    addActivityLog(user, "Visited Course", "Opened details for '" + course.title + "'");
  }

  writeDb(db);
  res.json({ recentlyVisited: user.progress.recentlyVisited });
});

// ==================== DISCUSSION ENDPOINTS ====================

app.get("/api/courses/:id/comments", (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const comments = db.discussions.filter((d) => d.courseId === id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json(comments);
});

app.post("/api/courses/:id/comments", authenticate, (req, res) => {
  const { id } = req.params;
  const { message } = req.body;
  const user = (req as any).user;

  if (!message) {
    return res.status(400).json({ error: "Comment message is empty" });
  }

  const db = readDb();
  const newComment: DiscussionMessage = {
    id: "disc-" + crypto.randomBytes(8).toString("hex"),
    courseId: id,
    userName: user.name,
    userEmail: user.email,
    message,
    createdAt: new Date().toISOString()
  };

  db.discussions.push(newComment);

  const dbUser = db.users.find((u) => u.id === user.id);
  if (dbUser) {
    const course = db.courses.find((c) => c.id === id);
    const courseTitle = course ? course.title : id;
    addActivityLog(dbUser, "Posted Comment", "Left a comment on '" + courseTitle + "'");
  }

  writeDb(db);
  res.status(201).json(newComment);
});

// ==================== USER PROGRESS ENDPOINTS ====================

// Toggle saved course
app.post("/api/user/save-course/:id", authenticate, (req, res) => {
  const userId = (req as any).user.id;
  const { id } = req.params;

  const db = readDb();
  const user = db.users.find((u) => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  const saved = user.progress.savedCourses || [];
  const index = saved.indexOf(id);
  const isSavedNow = index === -1;
  if (isSavedNow) {
    saved.push(id);
  } else {
    saved.splice(index, 1);
  }
  user.progress.savedCourses = saved;

  const course = db.courses.find((c) => c.id === id);
  if (course) {
    addActivityLog(user, isSavedNow ? "Saved Course" : "Unsaved Course", (isSavedNow ? "Added '" : "Removed from bookmarks: '") + course.title + "'");
  }

  writeDb(db);

  res.json({ savedCourses: user.progress.savedCourses });
});

// Toggle completion of a roadmap node (Requested Progress Tracker!)
app.post("/api/user/roadmap/:roadmapId/toggle/:nodeId", authenticate, (req, res) => {
  const userId = (req as any).user.id;
  const { roadmapId, nodeId } = req.params;

  const db = readDb();
  const user = db.users.find((u) => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  if (!user.progress.completedTopics) {
    user.progress.completedTopics = {};
  }

  const completed = user.progress.completedTopics[roadmapId] || [];
  const index = completed.indexOf(nodeId);
  const isCompletedNow = index === -1;
  if (isCompletedNow) {
    completed.push(nodeId);
  } else {
    completed.splice(index, 1);
  }

  user.progress.completedTopics[roadmapId] = completed;

  const roadmap = ROADMAPS.find((r) => r.id === roadmapId);
  const node = roadmap?.nodes.find((n) => n.id === nodeId);
  const roadmapTitle = roadmap ? roadmap.title : roadmapId;
  const nodeLabel = node ? node.label : nodeId;
  addActivityLog(user, isCompletedNow ? "Completed Topic" : "Incompleted Topic", (isCompletedNow ? "Completed '" : "Marked incomplete: '") + nodeLabel + "' under " + roadmapTitle + " Roadmap");

  writeDb(db);

  res.json({ completedTopics: user.progress.completedTopics });
});

// Increment/Log Streaks
app.post("/api/user/streak", authenticate, (req, res) => {
  const userId = (req as any).user.id;
  const db = readDb();
  const user = db.users.find((u) => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  const todayStr = new Date().toISOString().split("T")[0];
  user.progress.streakCount += 1;
  user.progress.lastActiveDate = todayStr;

  writeDb(db);
  res.json({ streakCount: user.progress.streakCount });
});

// ==================== ADMIN ANALYTICS ENDPOINT ====================

app.get("/api/admin/analytics", authenticate, (req, res) => {
  const user = (req as any).user;
  if (!user.isAdmin) {
    return res.status(403).json({ error: "Permission denied." });
  }

  const db = readDb();
  const totalUsers = db.users.length;
  const totalCourses = db.courses.length;
  const totalComments = db.discussions.length;

  // Platform Distribution
  const platforms: { [key: string]: number } = {};
  db.courses.forEach((c) => {
    platforms[c.platform] = (platforms[c.platform] || 0) + 1;
  });

  // Category Distribution
  const categories: { [key: string]: number } = {};
  db.courses.forEach((c) => {
    categories[c.category] = (categories[c.category] || 0) + 1;
  });

  // Calculate Course Saves
  let totalSaves = 0;
  db.users.forEach((u) => {
    totalSaves += (u.progress.savedCourses || []).length;
  });

  res.json({
    totalUsers,
    totalCourses,
    totalComments,
    totalSaves,
    platforms,
    categories
  });
});

// ==================== AI LEARNING ASSISTANT ROUTE ====================

app.post("/api/ai/chat", async (req, res) => {
  const { messages, context } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    // Graceful fallback for missing API key: return smart mock answers
    console.warn("GEMINI_API_KEY is not defined. Using mock tutoring engine.");
    const lastMessage = messages[messages.length - 1]?.content || "";
    let reply = "";

    if (lastMessage.toLowerCase().includes("roadmap") || lastMessage.toLowerCase().includes("suggest")) {
      reply = "Based on our student portal analysis, here is a recommended path:\n\n" +
              "1. **Foundational Web Developer Pathway**: Start with the *Responsive Web Design Certification* (freeCodeCamp, 300 Hours) to master HTML5/CSS3.\n" +
              "2. **JavaScript & Frontend Mastery**: Do Coursera\'s *Frontend Developer Capstone*.\n" +
              "3. **Learn Databases**: Take HackerRank\'s *SQL Certification*.\n\n" +
              "Would you like me to create a custom study planner for one of these?";
    } else if (lastMessage.toLowerCase().includes("quiz")) {
      reply = "Here is a quick quiz to test your SQL knowledge:\n\n" +
              "**Q1:** What does ACID stand for in databases?\n" +
              "- A) Atomicity, Consistency, Isolation, Durability\n" +
              "- B) Array, Console, Input, Division\n" +
              "- C) Access, Command, Index, Document\n\n" +
              "*Hint: It ensures transactions are processed reliably.*";
    } else if (lastMessage.toLowerCase().includes("explain") || lastMessage.toLowerCase().includes("code")) {
      reply = "Here is a quick explanation of dynamic memory allocation in C:\n\n" +
              "```c\n" +
              "int *arr = (int*) malloc(5 * sizeof(int));\n" +
              "```\n" +
              "- `malloc` allocates 5 integers on the Heap.\n" +
              "- Always check if `arr == NULL` before writing values.\n" +
              "- Remember to release the memory using `free(arr)` to avoid severe memory leaks!";
    } else {
      reply = `Thank you for asking! I am the CertifyHub AI Assistant. Let's design your perfect learning path. I can suggest courses, debug code, or compare technologies (like React vs Vue). What engineering field or technology are you looking to master today?`;
    }

    return res.json({
      content: reply,
      isMock: true,
      message: "Showing simulated AI response because Gemini API key is not configured in the secrets menu yet."
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // Construct dynamic prompt context
    let systemInstruction = "You are the CertifyHub AI Assistant, an expert programming tutor and career guidance counselor for engineering and college students. " +
                            "Help students find free courses, build learning roadmaps, generate code explanations, suggest projects, compare languages, and generate learning quizzes. " +
                            "Be motivating, precise, and format your answers with markdown, code snippets, and structured tables.";
    
    if (context) {
      systemInstruction += `\n\nStudent Context: Current Roadmaps available: DSA, C, C++, Java, Python, React, Node.js, Web Dev, DevOps, Cloud, Cybersecurity, Android, Machine Learning. Standard platforms: Coursera, freeCodeCamp, Google, Microsoft, AWS, Cisco, etc. Current query context: ${JSON.stringify(context)}`;
    }

    // Convert messages format
    const chatContents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" as const : "user" as const,
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: chatContents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({
      content: response.text || "I was unable to formulate an answer. Could you please rephrase?"
    });
  } catch (error: any) {
    console.error("Gemini API call failed:", error);
    res.status(500).json({ error: "Failed to fetch response from Gemini AI. " + error.message });
  }
});

// ==================== VITE & STATIC FILES SERVING ====================

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // SPA Routing Fallback
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
