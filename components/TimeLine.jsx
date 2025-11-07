"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// 註冊 GSAP 的 ScrollTrigger 插件，用於滾動觸發動畫
gsap.registerPlugin(ScrollTrigger);

export default function TimeLine() {
  // 定義學歷數據（左邊）
  // 僅使用單一年份進行排序，新增 company 字段
  const education = [
    {
      date: "2025",
      time: "Feb 2025 - May 2025",
      title:
        "CLAP@JC x Generation Junior Full Stack Developer Program Cohort 13",
      company: "Hong Kong Jockey Club Charities Trust",
      description: [
        "Funded and Curated by Hong Kong Jockey Club Charities Trust",
      ],
    },
    {
      date: "2021",
      time: "Sep 2019 - Jul 2021",
      title: "Higher Diploma in Aviation, Hong Kong Institute of Vocational",
      company: "Hong Kong Institute of Vocational Education (Tuen Mun)",
      description: ["Hong Kong Institute of Vocational Education (Tuen Mun)"],
    },
  ];

  // 定義工作經驗數據（右邊）
  // 僅使用單一年份進行排序，新增 company 字段，簡化 description
  const workExperience = [
    {
      date: "2024",
      time: "February 2024 - January 2025",
      title: "Chainman",
      company: "Ming Hing Waterworks Engineering",
      description: [
        "Ensure the position and dimensions of the building are correct.",
        "Measure the elevation and contours of the terrain, create maps, and ensure smooth construction.",
        "Communicate with different departments to ensure theproject is completed on schedule.",
        "",
      ],
    },

    {
      date: "2022",
      time: "January 2022 - March 2023",
      title: "Chainman",
      company: "AECOM",
      description: [
        "Ensure the position and dimensions of the building are correct.",
        "Measure the elevation and contours of the terrain, create maps, and ensure smooth construction.",
      ],
    },
    {
      date: "2018",
      time: "June 2018 - July 2019",
      title: "Terminal Assistant",
      company: "Express International Development Limited",
      description: [
        "Managed daily oïce operations and provided.",
        "administrative support to the team.",
      ],
    },
  ];

  // 按年份分組學歷和工作經驗，按年份從最近到最舊排序
  const sortedTimeline = useMemo(() => {
    // 將學歷和工作經驗合併為一個陣列，並標記類型
    const allItems = [
      ...education.map((item) => ({ type: "education", data: item })),
      ...workExperience.map((item) => ({ type: "workExperience", data: item })),
    ];

    // 按年份分組
    const groupedByYear = allItems.reduce((acc, item) => {
      const year = parseInt(item.data.date.trim(), 10);
      if (!acc[year]) {
        acc[year] = { year, education: null, workExperience: null };
      }
      if (item.type === "education") {
        acc[year].education = item.data;
      } else if (item.type === "workExperience") {
        acc[year].workExperience = item.data;
      }
      return acc;
    }, {});

    // 按年份從最近到最舊排序
    return Object.values(groupedByYear).sort((a, b) => b.year - a.year);
  }, [education, workExperience]);

  // 每個 row 的參考，用於動畫
  const rowsRef = useRef([]);

  // section 容器參考，用於設置高度
  const sectionRef = useRef(null);

  // 使用 useEffect 設置 GSAP 動畫，當組件掛載時觸發
  useEffect(() => {
    // 確保 DOM 已完全渲染，延遲動畫設置
    const timer = setTimeout(() => {
      // 確認 section 容器是否存在
      if (!sectionRef.current) {
        console.error("Section ref is not set");
        return;
      }

      // 確認 rowsRef 是否正確填充
      console.log("Rows ref:", rowsRef.current);
      if (rowsRef.current.some((row) => !row)) {
        console.error("Some rows are not set in rowsRef");
        return;
      }

      // 為每個 row 設置動畫（淡入）
      rowsRef.current.forEach((row, index) => {
        if (!row) {
          console.error(`Row ${index} is not set`);
          return;
        }

        // 選擇 row 中的所有內容元素（左邊和右邊）
        const contents = row.querySelectorAll(".content");

        if (!contents.length) {
          console.error(`Row ${index} missing content elements`);
          return;
        }

        // 為每個 content 元素設置淡入動畫
        contents.forEach((content, contentIndex) => {
          if (!content) {
            console.error(`Content ${contentIndex} in Row ${index} is not set`);
            return;
          }

          gsap.fromTo(
            content,
            { opacity: 0 }, // 起始狀態：透明
            {
              opacity: 1, // 目標狀態：完全可見
              ease: "power2.out",
              scrollTrigger: {
                trigger: row,
                start: "top 80%", // 當 row 進入視窗 80% 時開始
                end: "top 20%", // 當 row 進入視窗 20% 時結束
                scrub: 1, // 平滑滾動效果，1 表示 1:1 比例
                onEnter: () =>
                  console.log(
                    `Row ${index} content ${contentIndex} fade started`
                  ),
              },
            }
          );
        });
      });
    }, 0);

    // 清理定時器
    return () => clearTimeout(timer);
  }, []);

  return (
    // 外層容器，設置背景色和內邊距
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen pb-50 py-12"
    >
      {/* 時間線，垂直線位於中間，手機端隱藏 */}
      <div className="absolute left-1/2 w-1 bg-gradient-to-b from-gray-700 to-gray-900 transform -translate-x-1/2 top-[140px] bottom-0 z-10 hidden md:block"></div>

      {/* 學歷和工作經驗，按年份排序，左邊全學歷，右邊全工作經驗 */}
      {/* space-y-30 控制每個 row 之間的垂直間距（約 120px） */}
      <div className="space-y-30">
        {sortedTimeline.map((item, index) => (
          <div
            key={index}
            ref={(el) => (rowsRef.current[index] = el)}
            className="relative flex flex-col md:flex-row items-center min-h-[150px] space-y-6 md:space-y-0"
          >
            {/* 左邊：學歷或空的占位符 */}
            <div className="w-full md:w-1/2">
              {item.education && (
                <div className="relative w-full max-w-md mx-auto bg-[#111] rounded-xl shadow-lg p-6 content group transition-all duration-300 hover:scale-105 hover:border hover:border-blue-300">
                  <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-white border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent md:-mr-6 hidden md:block"></div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-semibold text-[#fff] transition-colors duration-300 group-hover:text-blue-300">
                      {item.education.title}
                    </h2>
                    {item.education.time && (
                      <span className="text-sm text-gray-300">
                        {item.education.time}
                      </span>
                    )}
                    {item.education.company && (
                      <span className="text-sm text-gray-300">
                        {item.education.company}
                      </span>
                    )}
                  </div>
                  <ul className="mt-2 text-gray-300 list-disc list-inside space-y-1">
                    {item.education.description.map((desc, idx) => (
                      <li key={idx} className="text-sm">
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* 右邊：工作經驗或空的占位符 */}
            <div className="w-full md:w-1/2">
              {item.workExperience && (
                <div className="relative w-full max-w-md mx-auto bg-[#111] rounded-xl shadow-lg p-6 content group transition-all duration-300 hover:scale-105 hover:border hover:border-blue-300">
                  <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-0 h-0 border-l-[10px] border-l-white border-r-[10px] border-r-transparent border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent md:-ml-6 hidden md:block"></div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-semibold text-[#fff] transition-colors duration-300 group-hover:text-blue-300">
                      {item.workExperience.title}
                    </h2>
                    {item.workExperience.time && (
                      <span className="text-sm text-gray-300">
                        {item.workExperience.time}
                      </span>
                    )}
                    {item.workExperience.company && (
                      <span className="text-sm text-gray-300">
                        {item.workExperience.company}
                      </span>
                    )}
                  </div>
                  <ul className="mt-2 text-gray-300 list-disc list-inside space-y-1">
                    {item.workExperience.description.map((desc, idx) => (
                      <li key={idx} className="text-sm">
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* 日期，位於時間線中間，手機端隱藏 */}
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-gray-700 to-gray-900 p-4 rounded-full z-20 hidden md:block">
              <div className="text-white text-center">{item.year}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
