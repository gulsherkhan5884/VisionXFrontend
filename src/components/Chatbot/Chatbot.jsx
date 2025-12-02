import React, { useState, useEffect, useRef } from "react";
import { FaRobot, FaTimes, FaPaperPlane, FaUser } from "react-icons/fa";
import "./Chatbot.css"; // Import the CSS file

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const chatRef = useRef(null);

  // Toggle chatbot popup
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // Send message (frontend-only version with static bot response)
  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);

    setInput(""); // Clear input

    // Simple static response (replace with your own logic if needed)
    const botMessage = {
      text: "This is a static response. Backend has been removed.",
      sender: "bot",
    };
    setMessages((prev) => [...prev, botMessage]);
  };

  // Auto-scroll to latest message
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div>
      {/* Floating Help Message */}
      {!isOpen && <div className="chatbot-help">Do you need help?</div>}

      {/* Chatbot Floating Icon */}
      <div className="chatbot-icon" onClick={toggleChat}>
        <FaRobot />
      </div>

      {/* Chatbot Popup */}
      <div className={`chatbot-popup ${isOpen ? "open" : ""}`}>
        {/* Header */}
        <div className="chatbot-header">
          AI Chatbot
          <FaTimes className="chatbot-close" onClick={toggleChat} />
        </div>

        {/* Messages */}
        <div className="chatbot-messages" ref={chatRef}>
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}-message`}>
              {msg.sender === "user" ? (
                <>
                  <span className="message-text">{msg.text}</span>
                  <FaUser className="message-icon" />
                </>
              ) : (
                <>
                  <FaRobot className="message-icon" />
                  <span className="message-text">{msg.text}</span>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Input Field */}
        <div className="chatbot-input">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>
            <FaPaperPlane />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
