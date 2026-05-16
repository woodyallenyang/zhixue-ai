"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, BookOpen, TrendingUp, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 p-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#262626]">你好，同学！</h1>
          <p className="text-sm text-[#8C8C8C]">今天也要加油学习哦</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4A90D9] text-white text-lg font-bold">
          李
        </div>
      </header>

      <Link href="/chat">
        <Card className="cursor-pointer border-0 bg-[#4A90D9] text-white shadow-lg transition-transform hover:scale-[1.02]">
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold">问AI老师</h2>
              <p className="text-sm opacity-90">有问题随时问，苏格拉底式引导</p>
            </div>
            <ArrowRight className="h-6 w-6" />
          </CardContent>
        </Card>
      </Link>

      <div className="grid grid-cols-2 gap-3">
        <Card className="border-0 shadow-sm">
          <CardContent className="flex flex-col items-center gap-2 p-4">
            <Clock className="h-8 w-8 text-[#4A90D9]" />
            <div className="text-center">
              <div className="text-xl font-bold text-[#262626]">45分钟</div>
              <div className="text-xs text-[#8C8C8C]">今日学习</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex flex-col items-center gap-2 p-4">
            <MessageCircle className="h-8 w-8 text-[#52C41A]" />
            <div className="text-center">
              <div className="text-xl font-bold text-[#262626]">12</div>
              <div className="text-xs text-[#8C8C8C]">今日提问</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">今日任务</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4A90D9]/10">
              <BookOpen className="h-4 w-4 text-[#4A90D9]" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium">复习错题本 - 一元二次方程</div>
              <div className="text-xs text-[#8C8C8C]">还有3道错题待复习</div>
            </div>
            <Button size="sm" className="bg-[#4A90D9] hover:bg-[#3a7bc8]">去做</Button>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#52C41A]/10">
              <TrendingUp className="h-4 w-4 text-[#52C41A]" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium">完成课后练习 - 函数图像</div>
              <div className="text-xs text-[#8C8C8C]">预计10分钟</div>
            </div>
            <Button size="sm" variant="outline">去做</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
