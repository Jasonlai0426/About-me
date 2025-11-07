"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

// 註冊 GSAP 的 ScrollTrigger 插件，用於滾動觸發動畫
gsap.registerPlugin(ScrollTrigger);

export default function AboutMe() {
  // 定義 AboutMe 資料
  const aboutMe = [
    {
      title: "Hello, I'm ",
      highlightedName: "Jason",
      info: [
        { icon: "location", text: "Hong Kong" },
        { icon: "role", text: "Front-end / Full Stack Developer" },
        { icon: "experience", text: "2+ Years of Work Experience" },
      ],
      description:
        "A motivated professional with 2 years of experience in surveying, now transitioning into Front-end Development.A fast learner with a passion for mastering new technologies, eager to apply problem-solving abilities and attention to detail to create responsive, user-focused web solutions.",
    },
  ];

  // 定義 Key Skills 資料
  const keySkills = [
    "React",
    "Next.js",
    "TailwindCSS",
    "JavaScript",
    "Node.js",
  ];

  // 定義 Languages 資料
  const languages = ["English", "Chinese (Cantonese)", "Chinese (Mandarin)"];

  // 定義 Services 資料
  const services = [
    "Full Stack Development",
    "Front-end Development",
    "Web Design & Development",
  ];

  // 統計資料
  const stats = [
    { value: "Level 4", label: "Professional Level" },
    { value: "5+", label: "Projects Completed" },
    // { value: "10+", label: "Happy Partner" },
    // { value: "4", label: "Countries Reached" },
  ];

  // 每個元素的參考，用於動畫
  const titleRef = useRef(null);
  const infoRefs = useRef([]);
  const descriptionRef = useRef(null);
  const buttonsRef = useRef(null);
  const skillsTitleRef = useRef(null);
  const skillsRefs = useRef([]);
  const languagesTitleRef = useRef(null);
  const languagesRefs = useRef([]);
  const servicesTitleRef = useRef(null);
  const servicesRefs = useRef([]);
  const statsRefs = useRef([]);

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

      // 動畫：小標題淡入並向上移動
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
          },
        }
      );

      // 動畫：個人資訊項目淡入並從左側移動
      infoRefs.current.forEach((info, index) => {
        if (!info) return;
        gsap.fromTo(
          info,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: info,
              start: "top 80%",
              end: "top 20%",
              scrub: 1,
            },
          }
        );
      });

      // 動畫：描述文字淡入
      gsap.fromTo(
        descriptionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: descriptionRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
          },
        }
      );

      // 動畫：按鈕淡入
      gsap.fromTo(
        buttonsRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: buttonsRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
          },
        }
      );

      // 動畫：Key Skills 標題淡入
      gsap.fromTo(
        skillsTitleRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: skillsTitleRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
          },
        }
      );

      // 動畫：Key Skills 標籤淡入並向上移動
      skillsRefs.current.forEach((skill, index) => {
        if (!skill) return;
        gsap.fromTo(
          skill,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: skill,
              start: "top 80%",
              end: "top 20%",
              scrub: 1,
            },
          }
        );
      });

      // 動畫：Languages 標題淡入
      gsap.fromTo(
        languagesTitleRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: languagesTitleRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
          },
        }
      );

      // 動畫：Languages 標籤淡入並向上移動
      languagesRefs.current.forEach((language, index) => {
        if (!language) return;
        gsap.fromTo(
          language,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: language,
              start: "top 80%",
              end: "top 20%",
              scrub: 1,
            },
          }
        );
      });

      // 動畫：Services 標題淡入
      gsap.fromTo(
        servicesTitleRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: servicesTitleRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
          },
        }
      );

      // 動畫：Services 項目淡入並從右側移動
      servicesRefs.current.forEach((service, index) => {
        if (!service) return;
        gsap.fromTo(
          service,
          { opacity: 0, x: 20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: service,
              start: "top 80%",
              end: "top 20%",
              scrub: 1,
            },
          }
        );
      });

      // 動畫：統計卡片淡入
      statsRefs.current.forEach((stat, index) => {
        if (!stat) return;
        gsap.fromTo(
          stat,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stat,
              start: "top 90%", // 更早開始淡入
              end: "top 50%", // 更早結束淡入
              scrub: 1,
            },
          }
        );
      });
    }, 0);

    // 清理定時器
    return () => clearTimeout(timer);
  }, []);

  return (
    // 外層容器，設置背景色和內邊距
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen pb-20 py-12 bg-[#111]"
    >
      {/* 外層容器，居中顯示，手機端添加左右 5px 間距 */}
      <div className="max-w-4xl mx-auto mb-32 px-[10px] sm:px-0">
        {/* 標題和卡片區域 */}
        <div className="space-y-12 mb-16">
          {/* 小標題 */}
          <span
            ref={titleRef}
            className="text-dark/60 dark:text-light/60 uppercase tracking-[0.2em] inline-block"
          >
            About Me
          </span>

          {/* 卡片區域，使用兩欄佈局 */}
          {aboutMe.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 relative"
            >
              {/* 左邊：個人資訊 */}
              <div className="space-y-6">
                {/* 大標題 */}
                <h2 className="text-5xl sm:text-6xl font-display leading-tight text-white">
                  {item.title.replace(item.highlightedName, "")}
                  <div>
                    <span className="text-accent text-blue-300">
                      {item.highlightedName}
                    </span>
                  </div>
                </h2>

                {/* 個人資訊 */}
                <div className="space-y-4 text-dark/60 dark:text-light/60">
                  {item.info.map((info, idx) => (
                    <div
                      key={idx}
                      ref={(el) => (infoRefs.current[idx] = el)}
                      className="flex items-center gap-3"
                    >
                      {info.icon === "location" && (
                        <svg
                          stroke="currentColor"
                          fill="none"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-5 h-5 text-accent text-blue-300"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                      )}
                      {info.icon === "role" && (
                        <svg
                          stroke="currentColor"
                          fill="none"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-5 h-5 text-accent text-blue-300"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <polyline points="16 18 22 12 16 6"></polyline>
                          <polyline points="8 6 2 12 8 18"></polyline>
                        </svg>
                      )}
                      {info.icon === "experience" && (
                        <svg
                          stroke="currentColor"
                          fill="none"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-5 h-5 text-accent text-blue-300"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            x="3"
                            y="4"
                            width="18"
                            height="18"
                            rx="2"
                            ry="2"
                          ></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                      )}
                      <span>{info.text}</span>
                    </div>
                  ))}
                </div>

                {/* 描述文字 */}
                <p
                  ref={descriptionRef}
                  className="text-lg leading-relaxed text-gray-300"
                >
                  {item.description}
                </p>

                {/* 按鈕 */}
                <div ref={buttonsRef} className="flex gap-4">
                  <Link
                    href="#contact"
                    className="px-6 py-3 bg-accent bg-blue-400 text-light rounded-lg hover:bg-accent-dark transition-colors"
                  >
                    Contact Me
                  </Link>
                  <Link
                    href="#work"
                    className="px-6 py-3 border border-accent/20 rounded-lg hover:border-accent transition-colors text-white"
                  >
                    View Projects
                  </Link>
                </div>
              </div>

              {/* 右邊：Key Skills、Languages 和 Services */}
              <div className="space-y-6 relative">
                {/* 背景六邊形 SVG */}
                <svg
                  viewBox="0 0 100 100"
                  className="absolute right-0 top-0 w-[400px] h-[400px] text-accent/5 -z-10"
                >
                  <path
                    d="M20,20 L80,20 L90,50 L80,80 L20,80 L10,50 Z"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>

                {/* Key Skills */}
                <div className="space-y-4">
                  <h3
                    ref={skillsTitleRef}
                    className="text-2xl font-display text-white"
                  >
                    Key Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {keySkills.map((skill, idx) => (
                      <span
                        key={idx}
                        ref={(el) => (skillsRefs.current[idx] = el)}
                        className="px-4 py-2 bg-accent/5 rounded-full bg-blue-400 hover:bg-blue-300 transition-colors text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Languages */}
                <div className="space-y-4">
                  <h3
                    ref={languagesTitleRef}
                    className="text-2xl font-display text-white"
                  >
                    Languages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((language, idx) => (
                      <span
                        key={idx}
                        ref={(el) => (languagesRefs.current[idx] = el)}
                        className="px-4 py-2 bg-accent/5 rounded-full bg-blue-400 hover:bg-blue-300 transition-colors text-white"
                      >
                        {language}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Services */}
                <div className="space-y-4">
                  <h3
                    ref={servicesTitleRef}
                    className="text-2xl font-display text-white"
                  >
                    Looking For
                  </h3>
                  <ul className="space-y-2">
                    {services.map((service, idx) => (
                      <li
                        key={idx}
                        ref={(el) => (servicesRefs.current[idx] = el)}
                        className="flex items-center gap-2 text-gray-300"
                      >
                        <span className="text-accent text-blue-300">→</span>
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 統計區域 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              ref={(el) => (statsRefs.current[index] = el)}
              className="relative p-6 rounded-xl bg-white/5 dark:bg-black/5 backdrop-blur-sm border border-accent/10 hover:border-blue-300 transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
              <div className="relative">
                <span className="text-4xl font-display text-accent mb-2 text-blue-300 inline-block hover:scale-110 hover:animate-bounce transition-transform duration-300">
                  {stat.value}
                </span>
              </div>
              <div className="relative text-dark/60 dark:text-light/60 text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
