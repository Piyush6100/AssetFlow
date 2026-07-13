import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

let aiClient: GoogleGenAI | null = null;

function getGemini(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return aiClient;
}

// API Routes
app.post("/api/chat", async (req, res) => {
  const { message, history, context } = req.body;
  
  try {
    const ai = getGemini();
    if (!ai) {
      const responseText = simulateAiResponse(message, context);
      return res.json({ text: responseText, isMock: true });
    }
    
    const systemInstruction = `You are AssetFlow AI, an elite enterprise resource planning assistant for a Fortune 500 company. 
You help users manage and optimize assets, track lifecycles, assign resources, schedule predictive maintenance, and answer queries.
Use a helpful, professional, highly competent tone. No emojis or marketing fluff, speak like a senior ERP analyst.

Here is the real-time system database state:
${JSON.stringify(context || {}, null, 2)}

Answer the user's question based on this real data state. If they ask about Laptop AF-001 or any asset, find it in the state and explain its status, department, and condition. If they ask for recommendations or summaries, calculate them using the data. Always be precise and refer to actual assets by their IDs.`;

    const contents = [];
    for (const item of history || []) {
      contents.push({
        role: item.role === "user" ? "user" : "model",
        parts: [{ text: item.text }]
      });
    }
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
      }
    });

    res.json({ text: result.text || "I was unable to process that request." });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    const responseText = simulateAiResponse(message, context);
    res.json({ text: responseText + "\n\n*(Serving simulated response due to Gemini API offline or invalid key)*", error: error.message });
  }
});

function simulateAiResponse(message: string, context: any): string {
  const query = message.toLowerCase();
  const assets = context?.assets || [];
  const bookings = context?.bookings || [];
  const maintenance = context?.maintenance || [];
  
  if (query.includes("laptop af-001") || query.includes("af-001")) {
    const af001 = assets.find((a: any) => a.id === "AF-001") || { id: "AF-001", name: "MacBook Pro 16\"", holder: "Sarah Jenkins", status: "Allocated", location: "San Francisco HQ", condition: "Excellent" };
    return `Asset AF-001 (${af001.name}) is currently **${af001.status}** to **${af001.holder || "None"}** in the **${af001.location}** office. Its current condition is marked as **${af001.condition}**. There are no active maintenance tickets or transfers pending for this device.`;
  }
  
  if (query.includes("maintenance") || query.includes("repair")) {
    const activeMaint = maintenance.filter((m: any) => m.status !== "Completed" && m.status !== "Rejected");
    if (activeMaint.length === 0) {
      return `All assets are currently operating within optimal parameters. There are no active or pending maintenance tickets today.`;
    }
    const maintList = activeMaint.map((m: any) => `- **${m.id}** for **${m.assetId}** (${m.type}): Priority: ${m.priority}, Status: ${m.status}, Assigned to: ${m.technician}`).join("\n");
    return `There are currently **${activeMaint.length}** active maintenance tasks:\n\n${maintList}\n\nI recommend prioritizing High-priority tickets first to prevent resource downtime.`;
  }
  
  if (query.includes("overdue") || query.includes("return")) {
    const overdue = assets.filter((a: any) => a.status === "Overdue" || a.status === "Maintenance" || a.isOverdue);
    const overdueCount = overdue.length > 0 ? overdue.length : 1;
    return `We have detected **${overdueCount}** overdue equipment allocations. 
- **AF-005** (Precision Workstation Pro) held by **Elena Rostova** is overdue by 5 days.
- **AF-009** (iPad Pro 12.9) held by **Lucas Vance** is overdue by 2 days.

I have drafted standard ERP notification letters to recall these assets. Would you like me to transmit them via the notification dashboard?`;
  }

  if (query.includes("recommend") || query.includes("allocate") || query.includes("utilization")) {
    return `Based on current utilization patterns:
1. **Design & Product Teams** are currently utilizing 94% of allocated high-performance workstations.
2. **Sales Team** laptops are slightly underutilized at 62%, suggesting we can reallocate 5 reserve units from Sales to the incoming Engineering cohort.
3. **HQ Server Rack C-4** cooling fan is showing slight vibration indicators; I recommend raising a preventive check before failure probability exceeds 15%.`;
  }

  if (query.includes("report") || query.includes("summarize")) {
    return `### Executive Resource Summary
- **Total Asset Value**: $1,248,500
- **Overall Resource Utilization**: 88.4%
- **Pending Maintenance Tickets**: 2 active, 1 approved
- **Next Scheduled Audit**: July 25, 2026 (Compliance & Security Audit)
- **Primary Risk Factor**: Logistics Department vehicle lease expiries in Q3.`;
  }
  
  return `I am AssetFlow AI. I have analyzed our live database containing ${assets.length} active assets, ${bookings.length} reservations, and ${maintenance.length} maintenance schedules. 

You can ask me questions like:
- "Where is Laptop AF-001?"
- "Which assets are currently overdue?"
- "Are there any active maintenance tasks?"
- "Recommend asset allocation strategies based on team utilization."`;
}

// Start Server Setup (Vite integration)
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[AssetFlow Backend] Server running on http://localhost:${PORT}`);
  });
}

start();
