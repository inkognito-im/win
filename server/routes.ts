import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

// Wildberries search response types
interface WBProduct {
  id: number;
  name: string;
  brand?: string;
  priceU: number; // Price in kopeks (rubles * 100)
  salePriceU?: number; // Sale price in kopeks
  rating?: number;
  feedbacks?: number;
}

interface WBSearchResponse {
  data: {
    products: WBProduct[];
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Search products on Wildberries
  app.get("/api/search", async (req, res) => {
    try {
      const { query } = req.query;

      if (!query || typeof query !== "string") {
        return res.status(400).json({ error: "Query parameter is required" });
      }

      console.log(`Searching Wildberries for: ${query}`);

      // Make request to Wildberries API
      const wbResponse = await fetch(
        `https://search.wb.ru/exactmatch/ru/common/v4/search?appType=1&curr=rub&dest=-1257786&query=${encodeURIComponent(query)}&resultset=catalog&sort=priceup&spp=30&suppressSpellcheck=false`,
        {
          headers: {
            "Accept": "application/json",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
          }
        }
      );

      if (!wbResponse.ok) {
        console.error("Wildberries API error:", wbResponse.status);
        return res.status(500).json({ error: "Failed to fetch from Wildberries" });
      }

      const wbData: WBSearchResponse = await wbResponse.json();
      const products = wbData.data?.products || [];

      // Transform and limit to top 10 products sorted by price
      const transformedProducts = products
        .slice(0, 10)
        .map((product) => {
          // Use sale price if available, otherwise use regular price
          const priceInKopeks = product.salePriceU ?? product.priceU;
          const price = Math.floor(priceInKopeks / 100); // Convert kopeks to rubles
          
          const imageId = product.id;
          const vol = Math.floor(imageId / 100000);
          const part = Math.floor(imageId / 1000);
          
          // Wildberries image URL pattern
          const imageUrl = `https://basket-${String(vol).padStart(2, '0')}.wbbasket.ru/vol${vol}/part${part}/${imageId}/images/c516x688/1.webp`;
          
          return {
            id: product.id,
            name: product.name || "Без названия",
            description: product.brand ? `Бренд: ${product.brand}` : "Описание недоступно",
            price,
            imageUrl,
            productUrl: `https://www.wildberries.ru/catalog/${product.id}/detail.aspx`,
            rating: product.rating || undefined
          };
        });

      console.log(`Found ${transformedProducts.length} products`);
      res.json(transformedProducts);

    } catch (error) {
      console.error("Error searching Wildberries:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
