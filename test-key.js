const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testKey() {
  const apiKey = process.env.GEMINI_API_KEY;
  console.log('Testing key length:', apiKey ? apiKey.length : 0);
  
  if (!apiKey || apiKey.startsWith('your_')) {
    console.log('Invalid key found in env.');
    return;
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await response.json();
    console.log('Available models:', data.models.map(m => m.name).join(', '));
  } catch (e) {
    console.log('Failed to list models:', e.message);
  }
}

testKey();
