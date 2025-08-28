import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertBlogPostSchema, 
  insertContactSubmissionSchema,
  insertCrimeStatsSchema 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Blog Posts API
  app.get("/api/blog", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const posts = await storage.getBlogPosts(limit);
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog/:id", async (req, res) => {
    try {
      const post = await storage.getBlogPost(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch blog post" });
    }
  });

  app.post("/api/blog", async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(validatedData);
      res.status(201).json(post);
    } catch (error) {
      res.status(400).json({ message: "Invalid blog post data" });
    }
  });

  app.put("/api/blog/:id", async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.partial().parse(req.body);
      const post = await storage.updateBlogPost(req.params.id, validatedData);
      if (!post) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(400).json({ message: "Invalid blog post data" });
    }
  });

  app.delete("/api/blog/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteBlogPost(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete blog post" });
    }
  });

  // Contact Form API
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      // TODO: Send notification email to sales team
      // TODO: Integrate with CRM system
      
      res.status(201).json({ 
        message: "Contact form submitted successfully",
        id: submission.id 
      });
    } catch (error) {
      res.status(400).json({ message: "Invalid contact form data" });
    }
  });

  app.get("/api/contact", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contact submissions" });
    }
  });

  // Crime Stats API
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getCrimeStats();
      if (!stats) {
        return res.status(404).json({ message: "Crime stats not found" });
      }
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch crime stats" });
    }
  });

  app.put("/api/stats", async (req, res) => {
    try {
      const validatedData = insertCrimeStatsSchema.parse(req.body);
      const stats = await storage.updateCrimeStats(validatedData);
      res.json(stats);
    } catch (error) {
      res.status(400).json({ message: "Invalid crime stats data" });
    }
  });

  // Partners API
  app.get("/api/partners", async (req, res) => {
    try {
      const partners = await storage.getPartners();
      res.json(partners);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch partners" });
    }
  });

  // Partner Statistics
  app.get("/api/partner-stats", async (req, res) => {
    try {
      const partners = await storage.getPartners();
      
      const stats = {
        states: new Set(partners.map(p => p.state)).size,
        counties: new Set(partners.map(p => p.county)).size,
        agencies: {
          police: partners.filter(p => p.type === 'police').length,
          sheriff: partners.filter(p => p.type === 'sheriff').length,
          federal: partners.filter(p => p.type === 'federal').length,
          taskforce: partners.filter(p => p.type === 'taskforce').length,
        }
      };
      
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch partner stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
