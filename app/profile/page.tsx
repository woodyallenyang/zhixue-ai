"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  User,
  Settings,
  BarChart3,
  HelpCircle,
  ChevronRight,
  LogOut,
  Moon,
} from "lucide-react";

const menuItems = [
  { icon: BarChart3, label: "学习统计", desc: "查看学习进度和数据分析" },
  { icon: Settings, label: "设置", desc: "通知、隐私、通用设置" },
  { icon: HelpCircle, label: "帮助与反馈", desc: "使用指南和意见反馈" },
];

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 p-4"
    >
      {/* 用户信息 */}
      <Card className="border-0 shadow-sm"
      >
        <CardContent className="flex items-center gap-4 p-5"
        >
          <Avatar className="h-16 w-16 border-2 border-[#4A90D9]"
          >
            <AvatarFallback className="bg-[#4A90D9] text-white text-xl"
            >
              李
            </AvatarFallback>
          </Avatar>
          <div className="flex-1"
          >
            <h2 className="text-lg font-bold text-[#262626]"
            >李明</h2>
            <p className="text-sm text-[#8C8C8C]"
            >初二 · 数学提高班</p>
          </div>
          <Button variant="ghost" size="icon"
          >
            <User className="h-5 w-5 text-[#8C8C8C]" />
          </Button>
        </CardContent>
      </Card>

      {/* 学习数据概览 */}
      <Card className="border-0 shadow-sm"
      >
        <CardHeader className="pb-2"
        >
          <CardTitle className="text-base"
          >本周学习</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-4 pb-5"
        >
          <div className="text-center"
          >
            <div className="text-2xl font-bold text-[#4A90D9]"
            >5.2h</div>
            <div className="text-xs text-[#8C8C8C]"
            >学习时长</div>
          </div>
          <div className="text-center"
          >
            <div className="text-2xl font-bold text-[#52C41A]"
            >48</div>
            <div className="text-xs text-[#8C8C8C]"
            >提问次数</div>
          </div>
          <div className="text-center"
          >
            <div className="text-2xl font-bold text-[#FAAD14]"
            >12</div>
            <div className="text-xs text-[#8C8C8C]"
            >掌握知识点</div>
          </div>
        </CardContent>
      </Card>

      {/* 菜单列表 */}
      <Card className="border-0 shadow-sm"
      >
        <CardContent className="divide-y divide-[#E8E8E8] p-0"
        >
          {menuItems.map((item) => (
            <button
              key={item.label}
              className="flex w-full items-center gap-3 px-5 py-4 transition-colors hover:bg-[#F5F7FA]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4A90D9]/10"
              >
                <item.icon className="h-5 w-5 text-[#4A90D9]" />
              </div>
              <div className="flex-1 text-left"
              >
                <div className="text-sm font-medium text-[#262626]"
                >{item.label}</div>
                <div className="text-xs text-[#8C8C8C]"
                >{item.desc}</div>
              </div>
              <ChevronRight className="h-5 w-5 text-[#8C8C8C]" />
            </button>
          ))}
        </CardContent>
      </Card>

      {/* 退出登录 */}
      <Button
        variant="outline"
        className="w-full border-[#E8E8E8] text-[#8C8C8C] hover:bg-[#F5F7FA] hover:text-[#262626]"
      >
        <LogOut className="mr-2 h-4 w-4" />
        退出登录
      </Button>

      <p className="text-center text-xs text-[#8C8C8C]"
      >智学AI辅导 v1.0</p>
    </div>
  );
}
