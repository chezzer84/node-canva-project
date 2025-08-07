const axios = require("axios");

async function getQuote() {
  try {
    const response = await axios.get("https://zenquotes.io/api/today");
    const data = response.data[0];
    console.log(`"${data.q}" — ${data.a}`);
  } catch (err) {
    console.error("Error fetching quote:", err.message);
  }
}

getQuote();
