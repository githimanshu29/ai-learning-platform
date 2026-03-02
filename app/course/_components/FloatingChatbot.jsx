"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Maximize2, Minimize2, Send, Bot, User, Move, Loader2 } from "lucide-react";
import axios from "axios";

export default function FloatingChatbot({ topicContext, courseId, userEmail, onClose }) {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Hi! I'm your AI learning assistant. I see you're reading about "**${topicContext || "this topic"}**". Do you have any questions or doubts?`,
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const messagesEndRef = useRef(null);

  // Fetch existing chat history when the chatbot opens for this topic
  useEffect(() => {
    if (!courseId || !topicContext || !userEmail) return;

    const fetchHistory = async () => {
      try {
        const res = await axios.get(`/api/chat?courseId=${courseId}&topic=${encodeURIComponent(topicContext)}&userEmail=${encodeURIComponent(userEmail)}`);
        // We ensure we only overwrite if there's actual history from the DB
        if (res.data.success && res.data.messages && res.data.messages.length > 0) {
          setMessages(res.data.messages);
        }
      } catch (error) {
        console.error("Failed to fetch chat history", error);
      }
    };
    fetchHistory();
  }, [courseId, topicContext, userEmail]);

  // Dragging logic
  const [position, setPosition] = useState({ x: -20, y: -20 }); // default bottom-right offset
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const windowRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Adjust window drag relative to viewport
  const handleMouseDown = (e) => {
    if (e.target.closest("button") || e.target.closest("input")) return; // Don't drag if clicking buttons/inputs
    setIsDragging(true);
    const rect = windowRef.current.getBoundingClientRect();

    // Calculate distance from mouse to bottom-right corner (since we use absolute bottom/right positioning)
    const windowRight = window.innerWidth - rect.right;
    const windowBottom = window.innerHeight - rect.bottom;

    setDragOffset({
      x: e.clientX + windowRight,
      y: e.clientY + windowBottom,
    });
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;

      // We calculate new position relative to bottom right
      let newRight = dragOffset.x - e.clientX;
      let newBottom = dragOffset.y - e.clientY;

      // Optional clamping so it doesn't go completely off-screen
      const margin = 20;
      const rect = windowRef.current.getBoundingClientRect();
      const maxRight = window.innerWidth - margin - 50;
      const maxBottom = window.innerHeight - margin - 50;

      newRight = Math.max(-rect.width + 100, Math.min(newRight, maxRight));
      newBottom = Math.max(-rect.height + 100, Math.min(newBottom, maxBottom));

      setPosition({ x: -newRight, y: -newBottom }); // Negative because we map this to bottom / right CSS properties
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      document.body.style.userSelect = 'none'; // Prevent text selection while dragging
    } else {
      document.body.style.userSelect = '';
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      document.body.style.userSelect = '';
    };
  }, [isDragging, dragOffset]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const currentMsg = inputVal;

    // Add user message optimistically
    const newMessages = [...messages, { role: "user", content: currentMsg }];
    setMessages(newMessages);
    setInputVal("");
    setIsLoading(true);

    try {
      const res = await axios.post('/api/chat', {
        courseId,
        topic: topicContext,
        userEmail,
        message: currentMsg
      });

      if (res.data.success) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: res.data.aiResponse }
        ]);
      } else {
        throw new Error(res.data.error || "Unknown error");
      }
    } catch (error) {
      console.error("Failed to send message", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I am having trouble connecting to my backend right now. Please try again later." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      ref={windowRef}
      className={`fixed z-50 flex flex-col overflow-hidden transition-all duration-300 shadow-[0_15px_50px_rgba(0,0,0,0.5)] border border-white/10 backdrop-blur-xl bg-[#09090b]/95 ${isMinimized ? "w-72 h-14 rounded-2xl" : "w-[360px] h-[500px] max-h-[85vh] sm:w-[400px] rounded-2xl"
        }`}
      style={{
        bottom: `${Math.abs(position.y)}px`,
        right: `${Math.abs(position.x)}px`,
        // Switch to transition generic so drag is instantaneous, but minimize keeps rounding animation
        transition: isDragging ? "none" : "width 0.3s, height 0.3s, border-radius 0.3s"
      }}
    >
      {/* Header (Draggable) */}
      <div
        className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5 cursor-grab active:cursor-grabbing hover:bg-white/10 transition-colors"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-lg">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide">AI Companion</h3>
            {!isMinimized && <p className="text-[10px] text-indigo-300 font-medium">Resolving your doubts</p>}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1.5 text-white/50 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={onClose}
            className="p-1.5 text-white/50 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chat Area */}
      {!isMinimized && (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth custom-scrollbar">
            <div className="text-center text-xs text-white/30 font-medium uppercase tracking-widest my-4">
              Topic: {topicContext || "General"}
            </div>

            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-end gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div
                  className={`flex items-center justify-center w-6 h-6 rounded-full flex-shrink-0 ${msg.role === "user"
                    ? "bg-slate-700"
                    : "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                    }`}
                >
                  {msg.role === "user" ? <User className="w-4 h-4 text-white/80" /> : <Bot className="w-4 h-4" />}
                </div>
                <div
                  className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === "user"
                    ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-br-sm shadow-md"
                    : "bg-white/5 border border-white/10 text-white/90 rounded-bl-sm"
                    }`}
                  dangerouslySetInnerHTML={{
                    __html: msg.content.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"), // very basic bold markdown matching
                  }}
                />
              </div>
            ))}

            {isLoading && (
              <div className="flex items-end gap-2 flex-row">
                <div className="flex items-center justify-center w-6 h-6 rounded-full flex-shrink-0 bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="px-4 py-3 rounded-2xl text-sm leading-relaxed bg-white/5 border border-white/10 text-white/90 rounded-bl-sm flex gap-1 items-center">
                  <div className="w-2 h-2 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-[#09090b] border-t border-white/5">
            <form
              onSubmit={handleSendMessage}
              className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl p-1.5 focus-within:border-indigo-500/50 focus-within:ring-1 focus-within:ring-indigo-500/50 transition-all"
            >
              <input
                type="text"
                placeholder="Ask your doubt..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                disabled={isLoading}
                className="flex-1 bg-transparent border-none outline-none px-3 py-2 text-sm text-white placeholder:text-white/30 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!inputVal.trim() || isLoading}
                className="p-2.5 bg-indigo-500 hover:bg-indigo-400 disabled:bg-indigo-500/30 disabled:text-white/30 text-white rounded-lg transition-colors flex items-center justify-center"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
