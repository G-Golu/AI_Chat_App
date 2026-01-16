import axios from "axios";

const API_URL = "http://localhost:5000/chat";

export const getAIResponse = async (message) => {
  try {
    const response = await axios.post(API_URL, {
      message: message
    });

    return response.data.reply;
  } catch (error) {
    console.error("AI Error:", error);
    throw new Error("Failed to get AI response");
  }
};
