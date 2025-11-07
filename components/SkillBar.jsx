"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// 註冊 GSAP 的 ScrollTrigger 插件，用於滾動觸發動畫
gsap.registerPlugin(ScrollTrigger);

export default function SkillBar() {
  // 定義技能列表，包含名稱和熟練度百分比
  // 你可以新增或移除技能，程式碼會自動調整佈局
  // 範例：新增 { name: 'MongoDB', percentage: 60 }，會自動分配到右邊
  const skills = [
    { name: "HTML", percentage: 90 },
    { name: "CSS", percentage: 85 },
    { name: "JS", percentage: 85 },
    { name: "Next.js", percentage: 75 },
    { name: "React", percentage: 80 },
    { name: "Node.js", percentage: 85 },
    { name: "Windows", percentage: 75 },
    // { name: "Linux", percentage: 80 },
    // { name: "VMware", percentage: 45 },
    { name: "MongoDB", percentage: 60 },
  ];

  // 使用 useRef 儲存進度條的 DOM 元素，以便 GSAP 動畫操作
  const barsRef = useRef([]);
  // 使用 useRef 儲存 SkillBar 組件的 DOM 元素，以便 ScrollTrigger 監控
  const skillBarRef = useRef(null);

  // 使用 useEffect 設置 GSAP 動畫，當組件掛載時觸發
  useEffect(() => {
    // 確認 SkillBar 組件是否存在
    if (!skillBarRef.current) {
      console.error("SkillBar ref is not set");
      return;
    }

    // 遍歷每個進度條元素，設置動畫
    barsRef.current.forEach((bar, index) => {
      if (bar) {
        gsap.fromTo(
          bar,
          { width: "0%" }, // 起始狀態：寬度為 0%
          {
            width: `${skills[index].percentage}%`, // 目標寬度：根據技能百分比
            duration: 3, // 動畫持續時間（單位：秒），可調整為更短（如 2）或更長（如 5）
            ease: "power2.out", // 緩動效果，'power2.out' 提供平滑減速效果，可改為 'linear'（均速）或 'bounce'（彈跳）
            delay: index * 0.2, // 每個進度條的動畫延遲，逐條播放，0.2 秒間隔，可調整為 0.1 或 0.5
            scrollTrigger: {
              trigger: skillBarRef.current, // 觸發元素：SkillBar 組件
              start: "top 80%", // 動畫開始：當 SkillBar 頂部進入視窗 80% 時
              end: "top 80%", // 動畫結束：與開始位置相同，確保立即觸發
              toggleActions: "play none none none", // 動畫行為：進入視窗時播放，其他情況不處理
              once: true, // 確保動畫只播放一次，避免反覆滑動時重複觸發
              onEnter: () =>
                console.log(`Skill bar ${index} animation started`), // 調試日誌
            },
          }
        );
      }
    });
  }, []); // 空依賴陣列，確保動畫設置只在組件掛載時執行一次

  // 計算左右兩邊的技能數量，確保均分
  // 如果技能數量為奇數（例如 11 個），左邊會多一個（6 個），右邊少一個（5 個）
  const totalSkills = skills.length; // 總技能數
  const halfSkills = Math.ceil(totalSkills / 2); // 每邊的技能數（向上取整）
  const leftSkills = skills.slice(0, halfSkills); // 左邊技能
  const rightSkills = skills.slice(halfSkills); // 右邊技能

  return (
    // 外層容器，設置最大寬度並居中
    // max-w-6xl 控制整體寬度（比之前的 max-w-5xl 稍寬，以容納兩列），可調整為 max-w-5xl 或 max-w-7xl
    // px-6 和 py-12 控制內邊距，可調整為 px-4 或 py-8 來縮減間距
    <div ref={skillBarRef} className="mx-auto max-w-6xl px-6 py-12">
      {/* 標題，居中顯示 */}
      {/* text-2xl 和 md:text-3xl 控制字體大小，可調整為 text-xl 或 text-4xl */}
      <h2 className="mb-8 text-center text-2xl font-bold text-[var(--foreground)] md:text-3xl">
        My Skills
      </h2>

      {/* 使用 flex 佈局，將技能分成左右兩列，並確保整體居中 */}
      {/* md:flex-row 在桌面端顯示為兩列，sm:flex-col 在小螢幕上切換為單列 */}
      {/* justify-center 確保兩列整體居中 */}
      {/* md:gap-12 控制兩列之間的間距，可調整為 md:gap-8 或 md:gap-16 */}
      <div className="flex flex-col gap-8 md:flex-row md:gap-12 justify-center">
        {/* 左邊技能列 */}
        {/* w-[600px] 設置固定寬度，確保左右兩列寬度一致 */}
        {/* space-y-6 控制每個技能之間的垂直間距，可調整為 space-y-4 或 space-y-8 */}
        <div className="w-full md:w-[600px] space-y-6">
          {leftSkills.map((skill, index) => (
            <div key={skill.name} className="flex items-center gap-4">
              {/* 技能名稱，固定寬度並右對齊 */}
              {/* w-24 設置固定寬度，確保名稱長短不影響進度條位置 */}
              {/* overflow-hidden 和 text-ellipsis 處理長文字，超出部分顯示為省略號 */}
              <div className="w-24 text-right text-sm font-semibold text-[var(--foreground)] md:text-base overflow-hidden text-ellipsis whitespace-nowrap">
                {skill.name}
              </div>
              {/* 進度條容器，使用固定寬度 w-[500px]，確保所有進度條長度一致 */}
              {/* h-10 控制高度，可調整為 h-8 或 h-12 */}
              {/* bg-white/10 為半透明白色背景，可改為 bg-gray-700 或其他顏色 */}
              <div className="relative flex h-10 w-[500px] items-center justify-start rounded-full bg-white/10 p-1">
                {/* 進度條填充，使用 GSAP 動畫控制寬度 */}
                {/* h-[30px] 控制高度，可調整為 h-[20px] 或 h-[40px] */}
                {/* bg-white 為白色填充，可改為 bg-blue-500 或其他顏色 */}
                {/* shadow-[0_10px_40px_-10px_#fff] 為陰影效果，可調整為 shadow-md 或移除 */}
                <div
                  ref={(el) => (barsRef.current[index] = el)}
                  className="h-[30px] rounded-full bg-blue-300 shadow-[0_10px_40px_-10px_#fff]"
                />
              </div>
              {/* 百分比，固定寬度並左對齊 */}
              {/* w-12 設置固定寬度，可調整為 w-10 或 w-16 */}
            </div>
          ))}
        </div>

        {/* 右邊技能列 */}
        {/* w-[600px] 設置固定寬度，確保左右兩列寬度一致 */}
        <div className="w-full md:w-[600px] space-y-6">
          {rightSkills.map((skill, index) => (
            <div key={skill.name} className="flex items-center gap-4">
              <div className="w-24 text-right text-sm font-semibold text-[var(--foreground)] md:text-base overflow-hidden text-ellipsis whitespace-nowrap">
                {skill.name}
              </div>
              <div className="relative flex h-10 w-[500px] items-center justify-start rounded-full bg-white/10 p-1">
                <div
                  ref={(el) =>
                    (barsRef.current[index + leftSkills.length] = el)
                  }
                  className="h-[30px] rounded-full bg-blue-300 shadow-[0_10px_40px_-10px_#fff]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
