import { useState, useEffect } from "react";
import ChatBox from "./components/ChatBox";
import MessageInput from "./components/MessageInput";
import { getAIResponse } from "./services/aiService";

function App() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("chat_messages");
    return saved
      ? JSON.parse(saved)
      : [{ role: "assistant", text: "Hello! Ask me anything." }];
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem("chat_messages", JSON.stringify(messages));
  }, [messages]);

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const updatedMessages = [...messages, { role: "user", text: message }];
    setMessages(updatedMessages);
    setMessage("");
    setLoading(true);

    try {
      const aiReply = await getAIResponse(
        updatedMessages.map(m => ({
          role: m.role,
          content: m.text
        }))
      );

      setMessages([...updatedMessages, { role: "assistant", text: aiReply }]);
    } catch {
      setMessages([
        ...updatedMessages,
        { role: "assistant", text: "⚠️ Error getting response." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <h2>AI Chat Application</h2>
      <ChatBox messages={messages} />
      {loading && <p style={{ fontSize: "13px" }}>AI is typing...</p>}
      <MessageInput
        message={message}
        setMessage={setMessage}
        sendMessage={sendMessage}
        loading={loading}
      />
    </div>
  );
}

export default App;
