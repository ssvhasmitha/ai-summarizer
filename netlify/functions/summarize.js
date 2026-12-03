
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  try {
    const { text, length } = JSON.parse(event.body);

    if (!text || text.length > 30000) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Enter text (maximum 30,000 characters)." })
      };
    }

    const prompt = `Summarize the following text in a ${length || "medium"} format. Include the important information and key points:\n\n${text}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "AI request failed");
    }

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        summary: data.candidates?.[0]?.content?.parts
          ?.map(part => part.text || "").join("\n") || "No summary generated"
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};
