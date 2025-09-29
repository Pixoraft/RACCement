import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { fullName, phone, email, service, details } = req.body;
      
      // Basic validation
      if (!fullName || !phone || !email || !service) {
        return res.status(400).json({ 
          message: "Please provide all required fields: fullName, phone, email, and service" 
        });
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ 
          message: "Please provide a valid email address" 
        });
      }
      
      // Phone validation (basic)
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
      if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
        return res.status(400).json({ 
          message: "Please provide a valid phone number" 
        });
      }
      
      // In a real application, you would:
      // 1. Save the contact request to database
      // 2. Send email notifications
      // 3. Log the request for follow-up
      
      // For now, we'll just log it and return success
      console.log("Contact form submission:", { fullName, phone, email, service, details });
      
      res.json({ 
        message: "Quote request submitted successfully! We'll contact you within 24 hours.",
        id: Date.now().toString() // Mock ID
      });
      
    } catch (error) {
      console.error("Error processing contact form:", error);
      res.status(500).json({ 
        message: "Internal server error. Please try again later." 
      });
    }
  });

  // Company information endpoint
  app.get("/api/company-info", async (req, res) => {
    try {
      const companyInfo = {
        name: "RAC - Rajiv Aggarwal & Co.",
        established: 1989,
        experience: "35+ years",
        certifications: ["ISO 9001:2015", "ISO 14001:2015"],
        technology: "German Technology",
        contact: {
          phones: ["+91 9888599511", "+91 9988492000"],
          email: "racconcreteproducts@gmail.com",
          address: {
            village: "Vill. Baupur, Adda Mandiala",
            road: "Jal-Hsr Road",
            city: "Hosharpur-144105"
          }
        },
        services: [
          "Concrete Blocks",
          "Concrete Bricks", 
          "Pavers",
          "Bitumen Roads",
          "Kerb Stones & Drains",
          "Precast Boundary Walls"
        ],
        machinery: [
          {
            name: "Apollo Zenith ZN600",
            type: "German Technology Concrete Block Machine",
            automation: "100%"
          },
          {
            name: "Concrete Batching Mixing Plant",
            manufacturer: "Apollo"
          },
          {
            name: "Cement Silo",
            capacity: "100 ton"
          },
          {
            name: "Hot Mix Plant",
            types: ["Drum Type", "Batch Type"]
          },
          {
            name: "Atlas ABP-160",
            type: "Batch Plant"
          }
        ]
      };
      
      res.json(companyInfo);
    } catch (error) {
      console.error("Error fetching company info:", error);
      res.status(500).json({ 
        message: "Error fetching company information" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
