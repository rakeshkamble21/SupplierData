import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSupplierSchema, type Supplier } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all suppliers
  app.get("/api/suppliers", async (req, res) => {
    try {
      const { search, status } = req.query;
      let suppliers: Supplier[];

      if (search && typeof search === 'string') {
        suppliers = await storage.searchSuppliers(search);
      } else if (status && typeof status === 'string' && status !== '') {
        suppliers = await storage.filterSuppliersByStatus(status);
      } else {
        suppliers = await storage.getSuppliers();
      }

      res.json(suppliers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch suppliers" });
    }
  });

  // Get single supplier
  app.get("/api/suppliers/:id", async (req, res) => {
    try {
      const supplier = await storage.getSupplier(req.params.id);
      if (!supplier) {
        return res.status(404).json({ message: "Supplier not found" });
      }
      res.json(supplier);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch supplier" });
    }
  });

  // Create supplier
  app.post("/api/suppliers", async (req, res) => {
    try {
      const validatedData = insertSupplierSchema.parse(req.body);
      
      // Check if email already exists
      const existingSuppliers = await storage.getSuppliers();
      const emailExists = existingSuppliers.some(s => s.email === validatedData.email);
      
      if (emailExists) {
        return res.status(400).json({ message: "A supplier with this email already exists" });
      }

      const supplier = await storage.createSupplier(validatedData);
      res.status(201).json(supplier);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create supplier" });
    }
  });

  // Update supplier
  app.put("/api/suppliers/:id", async (req, res) => {
    try {
      const updateSchema = insertSupplierSchema.partial();
      const validatedData = updateSchema.parse(req.body);
      
      // Check if email already exists (excluding current supplier)
      if (validatedData.email) {
        const existingSuppliers = await storage.getSuppliers();
        const emailExists = existingSuppliers.some(s => s.email === validatedData.email && s.id !== req.params.id);
        
        if (emailExists) {
          return res.status(400).json({ message: "A supplier with this email already exists" });
        }
      }

      const supplier = await storage.updateSupplier(req.params.id, validatedData);
      if (!supplier) {
        return res.status(404).json({ message: "Supplier not found" });
      }
      res.json(supplier);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update supplier" });
    }
  });

  // Delete supplier
  app.delete("/api/suppliers/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSupplier(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Supplier not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete supplier" });
    }
  });

  // Download CSV report
  app.get("/api/suppliers/download/csv", async (req, res) => {
    try {
      const suppliers = await storage.getSuppliers();
      
      // Create CSV content
      const headers = ['ID', 'Name', 'Email', 'Phone', 'Address', 'Status', 'Created At', 'Updated At'];
      const csvRows = [
        headers.join(','),
        ...suppliers.map(supplier => [
          supplier.id,
          `"${supplier.name}"`,
          supplier.email,
          `"${supplier.phone}"`,
          `"${supplier.address.replace(/\n/g, ' ')}"`,
          supplier.status,
          supplier.createdAt.toISOString(),
          supplier.updatedAt.toISOString()
        ].join(','))
      ];
      
      const csvContent = csvRows.join('\n');
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', `attachment; filename="suppliers-${new Date().toISOString().split('T')[0]}.csv"`);
      res.send(csvContent);
    } catch (error) {
      res.status(500).json({ message: "Failed to generate CSV report" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
