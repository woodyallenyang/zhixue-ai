"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Send, Camera, Loader2, ThumbsUp, ThumbsDown, X } from "lucide-react";
import SubjectSelector from "@/components/chat/SubjectSelector";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  image?: string;
  feedback?: "useful" | "useless" | null;
}

const subjects = ["数学", "语文", "英语", "物理", "化学", "生物"];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "你好！我是你的AI辅导老师。今天想学什么？可以直接问我问题，也可以拍照上传题目哦~",
      feedback: null,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [subject, setSubject] = useState("数学");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const input = fileInputRef.current;
    if (!input) return;

    // 微信内置浏览器必须用原生 onchange 属性，addEventListener 会失效
    (input as any).onchange = (e: Event) => {
      const target = e.target as HTMLInputElement;
      const file = target.files?.[0] || null;
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        alert("图片不能超过5MB");
        return;
      }

      const previewUrl = URL.createObjectURL(file);
      setSelectedImage(previewUrl);
      setSelectedFile(file);

      // 清空 input，允许再次选择同一文件
      target.value = "";
    };
  }, []);

  const handleRemoveImage = () => {
    if (selectedImage) URL.revokeObjectURL(selectedImage);
    setSelectedImage(null);
    setSelectedFile(null);
  };

  const readFileAsBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSend = async () => {
    const hasText = input.trim().length > 0;
    const hasImage = !!selectedImage && !!selectedFile;

    if ((!hasText && !hasImage) || loading) return;

    // 如果有文件，先读取为 base64
    let imageBase64: string | undefined;
    if (selectedFile) {
      try {
        imageBase64 = await readFileAsBase64(selectedFile);
      } catch {
        alert("图片读取失败，请重试");
        return;
      }
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: hasText ? input.trim() : "请解答这道题目",
      image: imageBase64,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    if (selectedImage) URL.revokeObjectURL(selectedImage);
    setSelectedImage(null);
    setSelectedFile(null);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage.content,
          image: userMessage.image,
          subject,
          history: messages
            .filter((m) => m.id !== "welcome")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.reply || "抱歉，我暂时无法回答，请稍后再试。",
        feedback: null,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "网络出了点问题，请检查网络后重试。",
          feedback: null,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFeedback = (msgId: string, feedback: "useful" | "useless") => {
    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, feedback } : m))
    );
  };

  return (
    <div className="flex h-[calc(100dvh-80px)] flex-col">
      {/* 顶部学科选择器 */}
      <div className="border-b border-[#E8E8E8] bg-white px-4 py-2">
        <SubjectSelector
          subjects={subjects}
          activeSubject={subject}
          onSelect={setSubject}
        />
      </div>

      {/* 消息列表 */}
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <Avatar
              className={`h-9 w-9 shrink-0 border-2 ${
                msg.role === "user"
                  ? "border-[#52C41A]"
                  : "border-[#4A90D9]"
              }`}
            >
              <AvatarFallback
                className={
                  msg.role === "user"
                    ? "bg-[#52C41A] text-white text-sm"
                    : "bg-[#4A90D9] text-white text-sm"
                }
              >
                {msg.role === "user" ? "我" : "AI"}
              </AvatarFallback>
            </Avatar>

            <div className="flex max-w-[80%] flex-col gap-1">
              <Card
                className={`border-0 px-4 py-3 shadow-sm ${
                  msg.role === "user"
                    ? "bg-[#4A90D9] text-white"
                    : "bg-white text-[#262626]"
                }`}
              >
                {msg.image && (
                  <img
                    src={msg.image}
                    alt="上传的题目"
                    className="mb-2 max-h-48 w-auto rounded-lg object-contain"
                  />
                )}
                <p className="whitespace-pre-wrap text-[15px] leading-relaxed">
                  {msg.content}
                </p>
              </Card>

              {msg.role === "assistant" && msg.id !== "welcome" && (
                <div className="flex items-center gap-2 px-1">
                  <button
                    onClick={() => handleFeedback(msg.id, "useful")}
                    className={`rounded-full p-1 transition-colors ${
                      msg.feedback === "useful"
                        ? "bg-[#52C41A]/10 text-[#52C41A]"
                        : "text-[#8C8C8C] hover:bg-[#F5F7FA]"
                    }`}
                  >
                    <ThumbsUp className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleFeedback(msg.id, "useless")}
                    className={`rounded-full p-1 transition-colors ${
                      msg.feedback === "useless"
                        ? "bg-[#F5222D]/10 text-[#F5222D]"
                        : "text-[#8C8C8C] hover:bg-[#F5F7FA]"
                    }`}
                  >
                    <ThumbsDown className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <Avatar className="h-9 w-9 shrink-0 border-2 border-[#4A90D9]">
              <AvatarFallback className="bg-[#4A90D9] text-white text-sm">
                AI
              </AvatarFallback>
            </Avatar>
            <Card className="border-0 bg-white px-4 py-3 shadow-sm">
              <div className="flex items-center gap-2 text-[#8C8C8C]">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm">AI老师正在识别题目并思考...</span>
              </div>
            </Card>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 底部输入区 */}
      <div className="border-t border-[#E8E8E8] bg-white px-4 py-3">
        {/* 图片预览 */}
        {selectedImage && (
          <div className="mx-auto mb-2 flex max-w-2xl items-start gap-2">
            <div className="relative inline-block">
              <img
                src={selectedImage}
                alt="预览"
                className="h-20 w-auto rounded-lg border border-[#E8E8E8] object-contain"
              />
              <button
                onClick={handleRemoveImage}
                className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#F5222D] text-white shadow-sm"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}

        <div className="mx-auto flex max-w-2xl items-end gap-2">
          <div className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E8E8E8] bg-white transition-colors active:bg-[#F5F7FA]">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-[0.01]"
            />
            <Camera className="pointer-events-none h-5 w-5 text-[#8C8C8C]" />
          </div>

          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={`问${subject}老师...`}
            className="min-h-0 flex-1 resize-none rounded-2xl border-[#E8E8E8] bg-[#F5F7FA] px-4 py-3 text-[15px] focus-visible:ring-[#4A90D9]"
            rows={1}
            style={{ height: "auto", maxHeight: "120px" }}
          />

          <Button
            onClick={handleSend}
            disabled={(!input.trim() && !selectedImage) || loading}
            size="icon"
            className="h-11 w-11 shrink-0 rounded-full bg-[#4A90D9] hover:bg-[#3a7bc8] disabled:opacity-50"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
