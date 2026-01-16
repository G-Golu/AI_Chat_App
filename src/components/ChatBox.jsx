// import { useEffect, useRef } from "react";

// function ChatBox({ messages }) {
//   const bottomRef = useRef(null);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   return (
//     <div className="chat-box">
//       {messages.map((msg, index) => (
//         <div
//           key={index}
//           style={{ textAlign: msg.role === "user" ? "right" : "left" }}
//         >
//           <span className={msg.role}>{msg.text}</span>
//         </div>
//       ))}
//       <div ref={bottomRef}></div>
//     </div>
//   );
// }

// export default ChatBox;


// import { useState } from "react";
// import { getAIResponse } from "../services/aiService";
// import MessageInput from "./MessageInput";

// function ChatBox() {
//   const [messages, setMessages] = useState([
//     { role: "assistant", content: "Hello! Ask me anything." }
//   ]);

//   const sendMessage = async (text) => {
//     const userMsg = { role: "user", content: text };
//     setMessages((prev) => [...prev, userMsg]);

//     try {
//       const reply = await getAIResponse(text);
//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", content: reply }
//       ]);
//     } catch {
//       setMessages((prev) => [
//         ...prev,
//         {
//           role: "error",
//           content: "⚠️ Error getting response."
//         }
//       ]);
//     }
//   };

//   return (
//     <div className="chat-container">
//       <div className="chat-messages">
//         {messages.map((msg, i) => (
//           <div key={i} className={`message ${msg.role}`}>
//             {msg.content}
//           </div>
//         ))}
//       </div>

//       <MessageInput onSend={sendMessage} />
//     </div>
//   );
// }

// export default ChatBox;




import { useState } from "react";
import { getAIResponse } from "../services/aiService";
import MessageInput from "./MessageInput";

function ChatBox() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! Ask me anything." }
  ]);

  const sendMessage = async (text) => {
  const userMsg = { role: "user", content: text };
  setMessages((prev) => [...prev, userMsg]);

  const lowerText = text.toLowerCase();

  // 🔒 UNIVERSAL DEVELOPER OVERRIDE
  if (
    lowerText.includes("you") &&
    (
      lowerText.includes("develop") ||
      lowerText.includes("create") ||
      lowerText.includes("made") ||
      lowerText.includes("build") ||
      lowerText.includes("author")
    )
  ) {
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content:
          "I was developed by GOLU KUMAR as part of a custom AI Chat Application project built using React, Vite, and a Node.js backend."
      }
    ]);
    return;
  }

  // Normal AI flow
  try {
    const reply = await getAIResponse(text);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: reply }
    ]);
  } catch {
    setMessages((prev) => [
      ...prev,
      { role: "error", content: "⚠️ Error getting response." }
    ]);
  }
};


  return (
    <div className="chat-container">
      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.role}`}>
            {msg.content}
          </div>
        ))}
      </div>

      <MessageInput onSend={sendMessage} />
    </div>
  );
}

export default ChatBox;


