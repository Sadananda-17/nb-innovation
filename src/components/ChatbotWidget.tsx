"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  MessageSquare,
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Loader2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What services do you offer?",
  "How does FSSAI labelling work?",
  "What testing equipment do you use?",
  "How can I book a free consultation?",
];

export function ChatbotWidget() {
  const { locale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | undefined>(undefined);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [listening, setListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState("");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: "assistant", content: t.chatbot.welcome }]);
  }, [t.chatbot.welcome]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const w = window as unknown as {
      SpeechRecognition?: unknown;
      webkitSpeechRecognition?: unknown;
    };
    setVoiceSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));

    if ("speechSynthesis" in window) {
      const loadVoices = () => {
        setVoices(window.speechSynthesis.getVoices());
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const speakText = (text: string) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const targetLang = locale === "hi" ? "hi" : locale === "kn" ? "kn" : "en";
      const availableVoices =
        voices.length > 0 ? voices : window.speechSynthesis.getVoices();
      const matchedVoice = availableVoices.find((v) =>
        v.lang.toLowerCase().startsWith(targetLang)
      );

      if ((targetLang === "hi" || targetLang === "kn") && !matchedVoice) {
        setVoiceNotice(
          locale === "kn"
            ? "ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಪ್ಯಾಕ್ ಸ್ಥಾಪಿಸಲಾಗಿಲ್ಲ; ಪಠ್ಯ ಉತ್ತರವನ್ನು ಮೇಲೆ ತೋರಿಸಲಾಗಿದೆ."
            : "आपके डिवाइस पर हिन्दी वॉइस पैक उपलब्ध नहीं है; उत्तर ऊपर टेक्स्ट में दिखाया गया है।"
        );
        return;
      }

      setVoiceNotice("");
      const utterance = new SpeechSynthesisUtterance(text.replace(/\*\*/g, ""));
      if (matchedVoice) {
        utterance.voice = matchedVoice;
        utterance.lang = matchedVoice.lang;
      } else {
        utterance.lang = "en-IN";
      }
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore speech synthesis errors
    }
  };

  const sendMessage = async (textToSend?: string) => {
    const content = (textToSend ?? input).trim();
    if (!content || loading) return;

    setInput("");
    setVoiceNotice("");
    setMessages((prev) => [...prev, { role: "user", content }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          sessionId,
          language: locale,
        }),
      });
      const data = await res.json();
      if (res.ok && data.reply) {
        if (data.sessionId) setSessionId(data.sessionId);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        speakText(data.reply);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              data.error ||
              "I could not process that right now. Please reach our team at +91 8762784848.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Network issue. Please try again or contact nandanbandal123@gmail.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    setVoiceNotice("");
    if (!voiceSupported) {
      setVoiceNotice(t.chatbot.voiceUnsupported);
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
    };

    const SpeechRecognition = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = locale === "hi" ? "hi-IN" : locale === "kn" ? "kn-IN" : "en-IN";
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        sendMessage(transcript);
      }
    };
    recognition.onerror = () => {
      setListening(false);
      setVoiceNotice("Microphone permission denied or unavailable.");
    };
    recognition.onend = () => {
      setListening(false);
    };

    setListening(true);
    recognition.start();
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs shadow-2xl shadow-emerald-500/25 transition-transform hover:scale-105"
          aria-label="Open Food Technology AI Assistant"
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">{t.chatbot.title}</span>
          <MessageSquare className="w-4 h-4 sm:hidden" />
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] sm:w-96 h-[520px] max-h-[82vh] flex flex-col rounded-2xl border border-zinc-800 bg-[#0F1216] shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-[#14181E] border-b border-zinc-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white">{t.chatbot.title}</h3>
                <p className="text-[10px] text-zinc-400">{t.chatbot.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setVoiceEnabled((v) => !v);
                  if (voiceEnabled && typeof window !== "undefined" && "speechSynthesis" in window) {
                    window.speechSynthesis.cancel();
                  }
                }}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
                title={voiceEnabled ? "Mute voice replies" : "Enable voice replies"}
              >
                {voiceEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
                aria-label="Close assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.role === "user"
                      ? "bg-emerald-500 text-zinc-950 font-medium rounded-br-sm"
                      : "bg-zinc-800/90 text-zinc-200 border border-zinc-700/60 rounded-bl-sm"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-zinc-800/80 border border-zinc-700/60 rounded-2xl px-3.5 py-2 text-xs text-zinc-400 flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}

            {messages.length <= 1 && (
              <div className="pt-2 flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="text-[11px] px-2.5 py-1.5 rounded-lg border border-zinc-700/80 bg-zinc-900/80 text-zinc-300 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors text-left"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {voiceNotice && (
            <div className="px-4 py-1.5 bg-amber-500/10 border-t border-amber-500/20 text-[11px] text-amber-300">
              {voiceNotice}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 border-t border-zinc-800 bg-[#14181E] flex items-center gap-2"
          >
            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`p-2 rounded-xl border transition-colors ${
                listening
                  ? "bg-rose-500/20 border-rose-500 text-rose-400 animate-pulse"
                  : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:text-emerald-400"
              }`}
              title={listening ? t.chatbot.voiceStop : t.chatbot.voiceStart}
              aria-label="Voice input"
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chatbot.placeholder}
              className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-zinc-950 transition-colors"
              aria-label={t.chatbot.send}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
