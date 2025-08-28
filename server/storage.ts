import { 
  type User, 
  type InsertUser,
  type BlogPost,
  type InsertBlogPost,
  type ContactSubmission,
  type InsertContactSubmission,
  type CrimeStats,
  type InsertCrimeStats,
  type Partner,
  type InsertPartner
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Blog Posts
  getBlogPosts(limit?: number): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: string, post: Partial<InsertBlogPost>): Promise<BlogPost | undefined>;
  deleteBlogPost(id: string): Promise<boolean>;

  // Contact Submissions
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;

  // Crime Stats
  getCrimeStats(): Promise<CrimeStats | undefined>;
  updateCrimeStats(stats: InsertCrimeStats): Promise<CrimeStats>;

  // Partners
  getPartners(): Promise<Partner[]>;
  createPartner(partner: InsertPartner): Promise<Partner>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private blogPosts: Map<string, BlogPost>;
  private contactSubmissions: Map<string, ContactSubmission>;
  private crimeStats: CrimeStats | undefined;
  private partners: Map<string, Partner>;

  constructor() {
    this.users = new Map();
    this.blogPosts = new Map();
    this.contactSubmissions = new Map();
    this.partners = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize sample blog posts
    const samplePosts: BlogPost[] = [
      {
        id: randomUUID(),
        title: "The Future of Digital Evidence Management",
        excerpt: "How modern law enforcement agencies are leveraging AI and cloud technologies to streamline evidence collection and case management.",
        content: "Full article content here...",
        category: "Technology",
        author: "Dr. Sarah Mitchell",
        publishedAt: new Date("2024-12-15"),
        createdAt: new Date("2024-12-15"),
        updatedAt: new Date("2024-12-15"),
        featured: true,
      },
      {
        id: randomUUID(),
        title: "Protecting Children in the Digital Age",
        excerpt: "Essential strategies for parents and educators to safeguard children from online predators and digital threats.",
        content: "Full article content here...",
        category: "Safety",
        author: "Chief Mark Thompson",
        publishedAt: new Date("2024-12-12"),
        createdAt: new Date("2024-12-12"),
        updatedAt: new Date("2024-12-12"),
        featured: false,
      },
      {
        id: randomUUID(),
        title: "Data-Driven Crime Prevention Strategies",
        excerpt: "How predictive analytics and machine learning are revolutionizing proactive crime prevention and resource allocation.",
        content: "Full article content here...",
        category: "Analytics",
        author: "Dr. Jennifer Chen",
        publishedAt: new Date("2024-12-10"),
        createdAt: new Date("2024-12-10"),
        updatedAt: new Date("2024-12-10"),
        featured: false,
      },
    ];

    samplePosts.forEach(post => this.blogPosts.set(post.id, post));

    // Initialize crime stats
    this.crimeStats = {
      id: randomUUID(),
      activeThreats: 247,
      activeWarrants: 1832,
      sexOffenders: 15679,
      searchesToday: 89432,
      updatedAt: new Date(),
    };

    // Initialize sample partners
    const samplePartners: Partner[] = [
      { id: randomUUID(), name: "Metro Police Department", type: "police", state: "CA", county: "Los Angeles", active: true },
      { id: randomUUID(), name: "Sheriff's Office", type: "sheriff", state: "TX", county: "Harris", active: true },
      { id: randomUUID(), name: "FBI Field Office", type: "federal", state: "NY", county: "New York", active: true },
      { id: randomUUID(), name: "Drug Task Force", type: "taskforce", state: "FL", county: "Miami-Dade", active: true },
    ];

    samplePartners.forEach(partner => this.partners.set(partner.id, partner));
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Blog Posts
  async getBlogPosts(limit?: number): Promise<BlogPost[]> {
    const posts = Array.from(this.blogPosts.values())
      .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
    return limit ? posts.slice(0, limit) : posts;
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const now = new Date();
    const post: BlogPost = {
      ...insertPost,
      id,
      createdAt: now,
      updatedAt: now,
      featured: insertPost.featured ?? false,
    };
    this.blogPosts.set(id, post);
    return post;
  }

  async updateBlogPost(id: string, updateData: Partial<InsertBlogPost>): Promise<BlogPost | undefined> {
    const existing = this.blogPosts.get(id);
    if (!existing) return undefined;

    const updated: BlogPost = {
      ...existing,
      ...updateData,
      updatedAt: new Date(),
    };
    this.blogPosts.set(id, updated);
    return updated;
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    return this.blogPosts.delete(id);
  }

  // Contact Submissions
  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = {
      ...insertSubmission,
      id,
      submittedAt: new Date(),
      phone: insertSubmission.phone ?? null,
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values())
      .sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime());
  }

  // Crime Stats
  async getCrimeStats(): Promise<CrimeStats | undefined> {
    return this.crimeStats;
  }

  async updateCrimeStats(newStats: InsertCrimeStats): Promise<CrimeStats> {
    const id = this.crimeStats?.id || randomUUID();
    this.crimeStats = {
      ...newStats,
      id,
      updatedAt: new Date(),
    };
    return this.crimeStats;
  }

  // Partners
  async getPartners(): Promise<Partner[]> {
    return Array.from(this.partners.values()).filter(p => p.active);
  }

  async createPartner(insertPartner: InsertPartner): Promise<Partner> {
    const id = randomUUID();
    const partner: Partner = { 
      ...insertPartner, 
      id,
      county: insertPartner.county ?? null,
      active: insertPartner.active ?? true,
    };
    this.partners.set(id, partner);
    return partner;
  }
}

export const storage = new MemStorage();
