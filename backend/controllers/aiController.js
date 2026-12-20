
const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const getSuggestions = async (req, res) => {
    try {
        const {
            sharedInterests = [],
            sharedEvents = [],
            recentMessages = []
        } = req.body;

        const prompt = `
You are CampusCircle's friendly conversation assistant.

Generate 3 natural and engaging conversation suggestions
for two college students.

Shared interests: ${sharedInterests.join(", ") || "Not provided"}

Shared events: ${sharedEvents.join(", ") || "Not provided"}

Recent conversation:
${recentMessages.join("\n") || "No previous messages"}

Rules:
- Sound friendly and natural.
- Avoid generic or repetitive questions.
- Keep each suggestion short.
- Do not pretend students attended events unless provided.
- Return exactly 3 suggestions as a JSON array of strings.
`;

        const completion = await groq.chat.completions.create({
            model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7
        });

        const aiResponse = completion.choices[0].message.content;

        let suggestions;

try {
    // Remove Markdown code fences
    const cleanedResponse = aiResponse
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

    // Extract JSON array
    const start = cleanedResponse.indexOf("[");
    const end = cleanedResponse.lastIndexOf("]");

    const jsonArray = cleanedResponse.substring(start, end + 1);

    suggestions = JSON.parse(jsonArray);

    // Keep only 3 valid suggestions
    suggestions = suggestions
        .filter(item => typeof item === "string")
        .slice(0, 3);

} catch (error) {
    console.log("AI parsing error:", error.message);
    suggestions = [];
}

        res.json({
            success: true,
            suggestions
        });

    } catch (error) {
        console.error("Groq API error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to generate suggestions"
        });
    }
};

module.exports = { getSuggestions };
