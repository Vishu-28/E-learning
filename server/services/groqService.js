const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const generateTopicContent = async (skillName, topicTitle, educationLevel) => {
  const prompt = `
    You are an AI Tutor. Generate detailed learning modules and a quiz for:
    Skill: ${skillName}
    Topic: ${topicTitle}
    Education Level: ${educationLevel}

    REQUIRED OUTPUT FORMAT (STRICT JSON):
    {
      "topic_title": "${topicTitle}",
      "learning_modules": [
        {
          "module_title": "Deep Dive Module 1",
          "content": "Detailed explanation here...",
          "examples": ["Example 1", "Example 2"],
          "exercise": "Practical exercise description"
        }
      ],
      "quiz": {
        "questions": [
          {
            "question": "Question text?",
            "options": ["Exact option text 1", "Exact option text 2", "Exact option text 3", "Exact option text 4"],
            "correct_answer": "Exact option text 1"
          }
        ]
      }
    }

    Rules:
    - Generate EXACTLY 3 structured learning modules for this topic.
    - Generate EXACTLY 10 MCQ quiz questions.
    - The "correct_answer" MUST be the EXACT STRING matching one of the items in the "options" array.
    - Content must be industry relevant and clearly explained.
    - Quiz difficulty should match education level.
    - Return ONLY valid JSON.
  `;

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" }
    });

    return JSON.parse(chatCompletion.choices[0].message.content);
  } catch (error) {
    console.error("Groq API Error:", error);
    throw new Error("Failed to generate topic content");
  }
};

module.exports = { generateTopicContent };
