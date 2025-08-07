const axios = require("axios");
const SHECODES_API_KEY = "5t5a295fb1483fe5b29973001ac3oefd";

async function getQuote() {
  try {
    const response = await axios.get("https://zenquotes.io/api/today");
    const data = response.data[0];
    const fullQuote = `${data.q} — ${data.a}`;
    console.log(`"${data.q}" — ${data.a}`);
    return fullQuote;
  } catch (err) {
    console.error("Error fetching quote:", err.message);
    return null;
  }
}

async function getKeywordFromQuote(quote) {
  const prompt = `Here is a motivational quote:\n"${quote}"\n\nWhat is a single word that best captures the theme or mood of this quote? Respond with one word only.`;
  const context = "Extract a theme or mood in one word";

  const encodedPrompt = encodeURIComponent(prompt);
  const encodedContext = encodeURIComponent(context);
  const url = `https://api.shecodes.io/ai/v1/generate?prompt=${encodedPrompt}&context=${encodedContext}&key=${SHECODES_API_KEY}`;

  try {
    const response = await axios.get(url);
    const keyword = response.data.answer.trim();
    console.log("💡 AI keyword:", keyword);
    return keyword;
  } catch (error) {
    console.error(
      "❌ Error from SheCodes AI:",
      error.response?.data || error.message
    );
    return null;
  }
}

// 🔄 Link the two steps
async function runQuoteToKeyword() {
  const quote = await getQuote();
  if (quote) {
    await getKeywordFromQuote(quote);
  }
}

runQuoteToKeyword();
