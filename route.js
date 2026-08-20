import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Project from "@/models/Project";
import { sampleProjects } from "@/lib/seedData";

export async function GET() {
  const db = await connectDB();

  if (!db) {
    // No database configured — serve built-in sample data.
    return NextResponse.json({ source: "static", projects: sampleProjects });
  }

  let projects = await Project.find().sort({ createdAt: -1 }).lean();

  // First run: seed the database with sample projects so the site
  // isn't empty the moment a MONGODB_URI is added.
  if (projects.length === 0) {
    await Project.insertMany(sampleProjects);
    projects = await Project.find().sort({ createdAt: -1 }).lean();
  }

  return NextResponse.json({ source: "database", projects });
}

export async function POST(request) {
  const db = await connectDB();
  if (!db) {
    return NextResponse.json(
      { error: "Database not configured on this deployment." },
      { status: 503 }
    );
  }

  const body = await request.json();
  const { title, description, tags, link, github, image } = body;

  if (!title || !description) {
    return NextResponse.json(
      { error: "title and description are required." },
      { status: 400 }
    );
  }

  const project = await Project.create({
    title,
    description,
    tags: tags || [],
    link: link || "",
    github: github || "",
    image: image || "",
  });

  return NextResponse.json({ project }, { status: 201 });
}
