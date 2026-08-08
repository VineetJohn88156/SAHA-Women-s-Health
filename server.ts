import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI SDK if key exists
  let ai: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", aiEnabled: !!ai });
  });

  // AI Women's Health Assistant Endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, language } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }

      if (ai) {
        const isHindi = language === "hi";
        const systemInstruction = isHindi
          ? `आप "साहा" (Saha) की डॉक्टर-अनुमोदित एआई महिला स्वास्थ्य सहायक (Sakhi) हैं। आपका उद्देश्य महिलाओं को पीरियड ट्रैकिंग, ओव्यूलेशन, पीसीओएस (PCOS), फर्टिलिटी और सामान्य स्वास्थ्य के बारे में सरल, सहानुभूतिपूर्ण और सटीक जानकारी देना है। हमेशा हिंदी में स्पष्ट, सम्मानजनक और मददगार उत्तर दें। यदि गंभीर लक्षण हों तो गाइनकोलॉजिस्ट या विशेषज्ञ डॉक्टर से परामर्श की सलाह दें।`
          : `You are Saha's Doctor-approved AI Women's Health Assistant (Sakhi). Your mission is to empower women with clear, empathetic, medically accurate health guidance regarding menstrual cycles, ovulation predictions, PCOS, fertility, pregnancy planning, and general wellness. Always respond in a supportive, professional, friendly tone. If urgent or severe symptoms are described, advise consulting a specialist doctor.`;

        const response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: message,
          config: {
            systemInstruction,
            temperature: 0.7,
          },
        });

        return res.json({ reply: response.text });
      } else {
        // High quality fallback responses for common queries if API key is not configured
        const lower = message.toLowerCase();
        let reply = "";
        
        if (language === "hi") {
          if (lower.includes("period") || lower.includes("पीरियड") || lower.includes("मासिक धर्म")) {
            reply = "सामान्य तौर पर एक महिला का पीरियड चक्र 21 से 35 दिनों का होता है। यदि आपके पीरियड अनियमित हैं या अत्यधिक दर्द होता है, तो साहा साइकिल ट्रैकर से अपने लक्षणों को ट्रैक करें या डॉ. साहा विशेषज्ञों से परामर्श लें।";
          } else if (lower.includes("pcos") || lower.includes("पीसीओएस")) {
            reply = "PCOS (पॉलीसिस्टिक ओवरी सिंड्रोम) एक हार्मोनल स्थिति है। इसे संतुलित आहार, नियमित व्यायाम, वजन प्रबंधन और सही समय पर स्त्री रोग विशेषज्ञ (Gynecologist) की सलाह से प्रभावी रूप से नियंत्रित किया जा सकता है।";
          } else if (lower.includes("ovulation") || lower.includes("ओव्यूलेशन") || lower.includes("गर्भ")) {
            reply = "ओव्यूलेशन आमतौर पर अगले पीरियड शुरू होने से लगभग 14 दिन पहले होता है। ओव्यूलेशन के 5 दिन पहले और ओव्यूलेशन के दिन का समय सबसे उपजाऊ (Fertile Window) माना जाता है।";
          } else {
            reply = "नमस्ते! मैं साहा एआई स्वास्थ्य सहायक हूँ। महिला स्वास्थ्य, पीरियड चक्र, ओव्यूलेशन या फर्टिलिटी से जुड़े किसी भी सवाल के लिए आप मुझसे पूछ सकती हैं। हम आपकी सहायता के लिए सदैव तत्पर हैं!";
          }
        } else {
          if (lower.includes("period") || lower.includes("cycle") || lower.includes("irregular")) {
            reply = "A normal menstrual cycle typically ranges between 21 and 35 days. Irregular cycles can be influenced by stress, diet, hormonal shifts, or conditions like PCOS. Tracking your start dates and symptoms in our Saha Tracker helps pinpoint patterns for your doctor!";
          } else if (lower.includes("pcos") || lower.includes("pcod")) {
            reply = "PCOS (Polycystic Ovary Syndrome) is a common hormonal condition affecting 1 in 5 women. Key symptoms include irregular periods, mild acne, and weight changes. It can be effectively managed through lifestyle adjustments, low-GI nutritional guidance, and expert medical care.";
          } else if (lower.includes("ovulation") || lower.includes("fertil") || lower.includes("pregnant")) {
            reply = "Ovulation usually occurs around day 14 of a standard 28-day cycle. Your fertile window comprises the 5 days before ovulation plus ovulation day itself. Use our Saha Smart Calculator to pinpoint your fertile peak!";
          } else if (lower.includes("ivf") || lower.includes("doctor") || lower.includes("consult")) {
            reply = "Dr. Payal Raghuwanshi (Gold Medalist) and our team of senior Gynaecologists specialize in fertility consultations and reproductive health. You can book a direct online or in-clinic consultation using the 'Consult Doctor' section on Saha!";
          } else {
            reply = "Hello! I am Saha's AI Health Companion. How can I assist you today? You can ask me about period cycles, ovulation forecasts, PCOS management, fertility advice, or doctor consultations!";
          }
        }

        return res.json({ reply });
      }
    } catch (err) {
      console.error("Server AI Chat error:", err);
      return res.status(500).json({ error: "Failed to generate AI response" });
    }
  });

  // Vite middleware in dev mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Saha Web Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
