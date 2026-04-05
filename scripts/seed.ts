/**
 * Seed Script — Creates demo data for Career247 LMS
 *
 * Run with: npx tsx scripts/seed.ts
 *
 * Creates:
 * - 1 demo organization ("Acme Corporation")
 * - 1 super admin user
 * - 1 org admin user
 * - 1 manager user
 * - 1 instructor user
 * - 2 participant users
 * - 1 sample program with modules, lessons, and content
 * - 1 sample assessment with questions
 */

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import path from "path";

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

async function seed() {
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    console.error("❌ MONGODB_URI is not set in .env.local");
    process.exit(1);
  }

  console.log("🔌 Connecting to MongoDB...");
  await mongoose.connect(MONGODB_URI);
  console.log("✅ Connected to MongoDB");

  // Import models after connection
  const { default: Organization } = await import("../src/models/Organization");
  const { default: User } = await import("../src/models/User");
  const { default: Program } = await import("../src/models/Program");
  const { default: Module } = await import("../src/models/Module");
  const { default: Lesson } = await import("../src/models/Lesson");
  const { default: ContentBlock } = await import("../src/models/ContentBlock");
  const { default: QuestionBank } = await import("../src/models/QuestionBank");
  const { default: Question } = await import("../src/models/Question");
  const { default: Assessment } = await import("../src/models/Assessment");
  const { default: Cohort } = await import("../src/models/Cohort");

  // Clear existing data
  console.log("🧹 Clearing existing data...");
  await Promise.all([
    Organization.deleteMany({}),
    User.deleteMany({}),
    Program.deleteMany({}),
    Module.deleteMany({}),
    Lesson.deleteMany({}),
    ContentBlock.deleteMany({}),
    QuestionBank.deleteMany({}),
    Question.deleteMany({}),
    Assessment.deleteMany({}),
    Cohort.deleteMany({}),
  ]);

  // Hash password (shared for all demo users)
  const passwordHash = await bcrypt.hash("password123", 12);

  // 1. Create Organization
  console.log("🏢 Creating organization...");
  const org = await Organization.create({
    name: "Acme Corporation",
    slug: "acme",
    plan: "enterprise",
    maxUsers: 500,
    isActive: true,
    branding: {
      primaryColor: "#2563EB",
      secondaryColor: "#7C3AED",
      accentColor: "#F59E0B",
      fontFamily: "Inter",
    },
    guardrails: {
      blockedTopics: ["salary", "competitor products", "politics"],
      maxMessagesPerDay: 100,
      requireCurriculumContext: true,
    },
  });

  // 2. Create Users
  console.log("👥 Creating users...");
  const superAdmin = await User.create({
    orgId: org._id,
    email: "superadmin@career247.ai",
    passwordHash,
    firstName: "Super",
    lastName: "Admin",
    role: "super_admin",
    department: "Platform",
    designation: "System Administrator",
    status: "active",
  });

  const orgAdmin = await User.create({
    orgId: org._id,
    email: "admin@acme.com",
    passwordHash,
    firstName: "Sarah",
    lastName: "Johnson",
    role: "org_admin",
    department: "Learning & Development",
    designation: "L&D Head",
    status: "active",
  });

  const manager = await User.create({
    orgId: org._id,
    email: "manager@acme.com",
    passwordHash,
    firstName: "Michael",
    lastName: "Chen",
    role: "manager",
    department: "Operations",
    designation: "Operations Manager",
    status: "active",
  });

  const instructor = await User.create({
    orgId: org._id,
    email: "instructor@acme.com",
    passwordHash,
    firstName: "Priya",
    lastName: "Sharma",
    role: "instructor",
    department: "Training",
    designation: "Senior Trainer",
    status: "active",
  });

  const participant1 = await User.create({
    orgId: org._id,
    email: "john@acme.com",
    passwordHash,
    firstName: "John",
    lastName: "Doe",
    role: "participant",
    department: "Operations",
    designation: "Shop Floor Supervisor",
    managerId: manager._id,
    status: "active",
  });

  const participant2 = await User.create({
    orgId: org._id,
    email: "jane@acme.com",
    passwordHash,
    firstName: "Jane",
    lastName: "Smith",
    role: "participant",
    department: "Quality",
    designation: "Quality Engineer",
    managerId: manager._id,
    status: "active",
  });

  // 3. Create Sample Program
  console.log("📚 Creating sample program...");
  const program = await Program.create({
    orgId: org._id,
    title: "Workplace Safety & Operations Excellence",
    description:
      "Comprehensive training program covering workplace safety protocols, operational best practices, and quality management for manufacturing teams.",
    status: "published",
    sortOrder: 0,
    createdBy: instructor._id,
  });

  // 4. Create Modules
  const module1 = await Module.create({
    orgId: org._id,
    programId: program._id,
    title: "Introduction to Workplace Safety",
    description: "Learn the fundamentals of workplace safety and hazard identification.",
    sortOrder: 0,
  });

  const module2 = await Module.create({
    orgId: org._id,
    programId: program._id,
    title: "Emergency Procedures & First Aid",
    description: "Master emergency response protocols and basic first aid techniques.",
    sortOrder: 1,
  });

  const module3 = await Module.create({
    orgId: org._id,
    programId: program._id,
    title: "Quality Management Systems",
    description: "Understand quality management principles and continuous improvement.",
    sortOrder: 2,
  });

  // 5. Create Lessons for Module 1
  const lesson1_1 = await Lesson.create({
    orgId: org._id,
    moduleId: module1._id,
    title: "Why Safety Matters",
    description: "Understanding the importance of workplace safety in manufacturing.",
    type: "text",
    durationMin: 15,
    sortOrder: 0,
  });

  const lesson1_2 = await Lesson.create({
    orgId: org._id,
    moduleId: module1._id,
    title: "Identifying Common Hazards",
    description: "Learn to spot and report common workplace hazards.",
    type: "mixed",
    durationMin: 20,
    sortOrder: 1,
  });

  const lesson2_1 = await Lesson.create({
    orgId: org._id,
    moduleId: module2._id,
    title: "Emergency Evacuation Procedures",
    description: "Step-by-step guide to emergency evacuations.",
    type: "text",
    durationMin: 15,
    sortOrder: 0,
  });

  // 6. Create Content Blocks
  await ContentBlock.create([
    {
      lessonId: lesson1_1._id,
      type: "rich_text",
      content: {
        html: "<h2>Why Workplace Safety Matters</h2><p>Workplace safety is not just a legal requirement — it's a fundamental responsibility that protects our most valuable asset: our people.</p><h3>Key Statistics</h3><ul><li>Over 2.3 million workers are involved in workplace accidents annually worldwide</li><li>Proper training can reduce incidents by up to 60%</li><li>Every $1 invested in safety training returns $4-6 in reduced incident costs</li></ul><h3>Our Commitment</h3><p>At Acme Corporation, we believe that every employee has the right to go home safe at the end of each day. This training program will equip you with the knowledge and skills to make that happen.</p>",
      },
      sortOrder: 0,
    },
    {
      lessonId: lesson1_2._id,
      type: "rich_text",
      content: {
        html: "<h2>Common Workplace Hazards</h2><p>Being able to identify hazards is the first step in preventing accidents. Let's explore the most common types of hazards in manufacturing environments.</p><h3>1. Physical Hazards</h3><p>These include moving machinery, electrical equipment, noise, and temperature extremes. Always wear appropriate PPE when working near these hazards.</p><h3>2. Chemical Hazards</h3><p>Exposure to harmful chemicals through inhalation, skin contact, or ingestion. Always check Safety Data Sheets (SDS) before handling any chemical.</p><h3>3. Ergonomic Hazards</h3><p>Repetitive motions, improper lifting techniques, and poor workstation setup. Take regular breaks and follow proper lifting procedures.</p>",
      },
      sortOrder: 0,
    },
    {
      lessonId: lesson2_1._id,
      type: "rich_text",
      content: {
        html: "<h2>Emergency Evacuation Procedures</h2><p>In case of an emergency, follow these steps:</p><ol><li><strong>Stay Calm</strong> — Do not panic. Alert those around you.</li><li><strong>Activate Alarm</strong> — Pull the nearest fire alarm if not already activated.</li><li><strong>Evacuate</strong> — Follow the marked evacuation routes to the nearest exit.</li><li><strong>Assemble</strong> — Go to your designated assembly point.</li><li><strong>Report</strong> — Check in with your floor warden and report any missing persons.</li></ol><p><strong>Remember:</strong> Never use elevators during an emergency evacuation. Always use stairways.</p>",
      },
      sortOrder: 0,
    },
  ]);

  // 7. Create Question Bank & Questions
  console.log("❓ Creating questions...");
  const questionBank = await QuestionBank.create({
    orgId: org._id,
    name: "Workplace Safety Quiz Bank",
    description: "Questions covering all modules of the safety training program.",
  });

  const questions = await Question.create([
    {
      orgId: org._id,
      questionBankId: questionBank._id,
      type: "mcq_single",
      text: "What should you do FIRST if you discover a fire in the workplace?",
      options: [
        { id: "a", text: "Try to extinguish it yourself", isCorrect: false },
        { id: "b", text: "Activate the fire alarm", isCorrect: true },
        { id: "c", text: "Call your manager", isCorrect: false },
        { id: "d", text: "Continue working", isCorrect: false },
      ],
      explanation: "The first action should always be to activate the fire alarm to alert everyone in the building. Then evacuate following established procedures.",
      points: 1,
      difficulty: "easy",
      tags: ["fire-safety", "emergency"],
    },
    {
      orgId: org._id,
      questionBankId: questionBank._id,
      type: "mcq_single",
      text: "Which document provides detailed information about chemical hazards?",
      options: [
        { id: "a", text: "Employee Handbook", isCorrect: false },
        { id: "b", text: "Safety Data Sheet (SDS)", isCorrect: true },
        { id: "c", text: "Work Order", isCorrect: false },
        { id: "d", text: "Quality Manual", isCorrect: false },
      ],
      explanation: "Safety Data Sheets (SDS) contain comprehensive information about chemical hazards, safe handling procedures, and emergency measures.",
      points: 1,
      difficulty: "easy",
      tags: ["chemical-safety", "documentation"],
    },
    {
      orgId: org._id,
      questionBankId: questionBank._id,
      type: "mcq_single",
      text: "What is the estimated ROI for every $1 invested in safety training?",
      options: [
        { id: "a", text: "$1-2 return", isCorrect: false },
        { id: "b", text: "$2-3 return", isCorrect: false },
        { id: "c", text: "$4-6 return", isCorrect: true },
        { id: "d", text: "$10+ return", isCorrect: false },
      ],
      explanation: "Studies show that every $1 invested in safety training returns $4-6 in reduced incident costs, including medical expenses, lost productivity, and insurance premiums.",
      points: 1,
      difficulty: "medium",
      tags: ["safety-roi", "business-case"],
    },
    {
      orgId: org._id,
      questionBankId: questionBank._id,
      type: "mcq_multiple",
      text: "Which of the following are types of workplace hazards? (Select all that apply)",
      options: [
        { id: "a", text: "Physical hazards", isCorrect: true },
        { id: "b", text: "Chemical hazards", isCorrect: true },
        { id: "c", text: "Financial hazards", isCorrect: false },
        { id: "d", text: "Ergonomic hazards", isCorrect: true },
      ],
      explanation: "Physical, chemical, and ergonomic hazards are all common types of workplace hazards. Financial hazards are not a category of workplace safety hazards.",
      points: 2,
      difficulty: "easy",
      tags: ["hazard-types"],
    },
    {
      orgId: org._id,
      questionBankId: questionBank._id,
      type: "mcq_single",
      text: "During an emergency evacuation, you should:",
      options: [
        { id: "a", text: "Use the elevator for faster exit", isCorrect: false },
        { id: "b", text: "Collect all personal belongings first", isCorrect: false },
        { id: "c", text: "Use stairways and follow marked evacuation routes", isCorrect: true },
        { id: "d", text: "Wait at your desk for instructions", isCorrect: false },
      ],
      explanation: "Always use stairways during evacuation — never elevators. Follow marked evacuation routes to the nearest exit and proceed to your designated assembly point.",
      points: 1,
      difficulty: "easy",
      tags: ["evacuation", "emergency"],
    },
  ]);

  // 8. Create Assessment
  console.log("📝 Creating assessment...");
  await Assessment.create({
    orgId: org._id,
    programId: program._id,
    title: "Workplace Safety Fundamentals Quiz",
    description: "Test your knowledge of workplace safety fundamentals covered in Modules 1 and 2.",
    type: "quiz",
    questionIds: questions.map((q) => q._id),
    timeLimitMin: 15,
    passingScore: 70,
    maxAttempts: 3,
    shuffleQuestions: true,
    showResults: true,
    status: "published",
    createdBy: instructor._id,
  });

  // 9. Create Cohort
  console.log("👨‍🎓 Creating cohort...");
  await Cohort.create({
    orgId: org._id,
    name: "Acme Q2 2026 Safety Training - Batch 1",
    description: "First batch of safety training for Q2 2026",
    programIds: [program._id],
    startDate: new Date("2026-04-07"),
    endDate: new Date("2026-06-30"),
    isActive: true,
  });

  console.log("\n✅ Seed completed successfully!\n");
  console.log("📋 Demo Accounts (all passwords: password123):");
  console.log("━".repeat(55));
  console.log(`  Super Admin:  superadmin@career247.ai`);
  console.log(`  Org Admin:    admin@acme.com`);
  console.log(`  Manager:      manager@acme.com`);
  console.log(`  Instructor:   instructor@acme.com`);
  console.log(`  Participant:  john@acme.com`);
  console.log(`  Participant:  jane@acme.com`);
  console.log("━".repeat(55));
  console.log(`\n  Organization: Acme Corporation (slug: "acme")`);
  console.log(`  Program: Workplace Safety & Operations Excellence`);
  console.log(`  Modules: 3 | Lessons: 3 | Questions: 5 | Assessment: 1\n`);

  await mongoose.disconnect();
  console.log("🔌 Disconnected from MongoDB");
}

seed().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});
