const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateRoadmap = async (educationLevel, skillName, goal = "", duration = "") => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
    You are an advanced AI Curriculum Architect. Generate a structured learning path for:
    Education Level: ${educationLevel}
    Skill To Learn: ${skillName}
    Learning Goal: ${goal}
    Duration Preference: ${duration}

    REQUIRED OUTPUT FORMAT (STRICT JSON):
    {
      "skill": "${skillName}",
      "education_level": "${educationLevel}",
      "total_estimated_duration": "e.g. 40 hours",
      "levels": {
        "beginner": [
          {
            "module_title": "Module Name",
            "topics": [
              {
                "topic_id": "unique_id_1",
                "title": "Topic Title",
                "short_description": "Short desc",
                "estimated_hours": "2",
                "status": "locked"
              }
            ]
          }
        ],
        "intermediate": [],
        "advanced": []
      }
    }

    Rules:
    - Return ONLY valid JSON.
    - Categorize into beginner, intermediate, and advanced levels.
    - Each topic must be logically structured.
    - Each topic must have a status of "locked".
    - Avoid generic content.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean potential markdown code blocks
    const cleanJson = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate roadmap");
  }
};

module.exports = { generateRoadmap };
