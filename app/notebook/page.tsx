"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, RotateCcw, Filter, Clock } from "lucide-react";

const mockErrors = [
  {
    id: "1",
    subject: "数学",
    topic: "一元二次方程",
    question: "解方程：x² - 5x + 6 = 0",
    wrongAnswer: "x = 2",
    correctAnswer: "x = 2 或 x = 3",
    errorCount: 3,
    lastErrorAt: "2026-05-15",
    status: "未掌握",
    reviewDue: true,
  },
  {
    id: "2",
    subject: "数学",
    topic: "函数图像",
    question: "画出 y = sin(x) 在 [0, 2π] 上的图像",
    wrongAnswer: "画成了 y = cos(x)",
    correctAnswer: "正弦曲线，起点(0,0)，最高点(π/2,1)",
    errorCount: 2,
    lastErrorAt: "2026-05-14",
    status: "初步掌握",
    reviewDue: true,
  },
  {
    id: "3",
    subject: "物理",
    topic: "牛顿第二定律",
    question: "一个质量为2kg的物体，受到10N的力，求加速度",
    wrongAnswer: "a = 20 m/s²",
    correctAnswer: "a = F/m = 10/2 = 5 m/s²",
    errorCount: 1,
    lastErrorAt: "2026-05-10",
    status: "已掌握",
    reviewDue: false,
  },
];

const statusColor: Record<string, string> = {
  未掌握: "bg-[#F5222D]/10 text-[#F5222D]",
  初步掌握: "bg-[#FAAD14]/10 text-[#FAAD14]",
  已掌握: "bg-[#52C41A]/10 text-[#52C41A]",
};

export default function NotebookPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 p-4"
    >
      <header className="flex items-center justify-between"
      >
        <h1 className="text-2xl font-bold text-[#262626]">错题本</h1>
        <Button variant="outline" size="sm" className="gap-1"
        >
          <Filter className="h-4 w-4" />
          筛选
        </Button>
      </header>

      <div className="grid grid-cols-3 gap-3"
      >
        <Card className="border-0 bg-[#F5222D]/5 shadow-sm"
        >
          <CardContent className="flex flex-col items-center gap-1 p-3"
          >
            <div className="text-2xl font-bold text-[#F5222D]">3</div>
            <div className="text-xs text-[#8C8C8C]">未掌握</div>
          </CardContent>
        </Card>
        <Card className="border-0 bg-[#FAAD14]/5 shadow-sm"
        >
          <CardContent className="flex flex-col items-center gap-1 p-3"
          >
            <div className="text-2xl font-bold text-[#FAAD14]">2</div>
            <div className="text-xs text-[#8C8C8C]">初步掌握</div>
          </CardContent>
        </Card>
        <Card className="border-0 bg-[#52C41A]/5 shadow-sm"
        >
          <CardContent className="flex flex-col items-center gap-1 p-3"
          >
            <div className="text-2xl font-bold text-[#52C41A]">8</div>
            <div className="text-xs text-[#8C8C8C]">已掌握</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-3"
      >
        <h2 className="text-sm font-semibold text-[#8C8C8C]">今日待复习</h2>
        {mockErrors.map((error) => (
          <Card key={error.id} className="border-0 shadow-sm"
          >
            <CardContent className="space-y-3 p-4"
            >
              <div className="flex items-start justify-between gap-2"
              >
                <div className="flex items-center gap-2"
                >
                  <Badge variant="secondary" className="bg-[#4A90D9]/10 text-[#4A90D9]"
                  >
                    {error.subject}
                  </Badge>
                  <Badge variant="secondary" className="bg-[#F5F7FA] text-[#8C8C8C]"
                  >
                    {error.topic}
                  </Badge>
                </div>
                <Badge className={statusColor[error.status]}
                >
                  {error.status}
                </Badge>
              </div>

              <div className="space-y-1"
              >
                <p className="text-sm font-medium text-[#262626]"
                >{error.question}</p>
                <div className="flex items-center gap-2 text-xs text-[#8C8C8C]"
                >
                  <span className="text-[#F5222D]">你的答案：{error.wrongAnswer}</span>
                </div>
              </div>

              <div className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3 text-xs text-[#8C8C8C]"
                >
                  <span className="flex items-center gap-1"
                  >
                    <RotateCcw className="h-3 w-3" />
                    错{error.errorCount}次
                  </span>
                  <span className="flex items-center gap-1"
                  >
                    <Clock className="h-3 w-3" />
                    {error.lastErrorAt}
                  </span>
                </div>
                <Button size="sm" className="bg-[#4A90D9] hover:bg-[#3a7bc8]"
                >
                  <BookOpen className="mr-1 h-4 w-4" />
                  复习
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
