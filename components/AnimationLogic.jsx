"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { SplitText } from "gsap/SplitText";
import Image from "next/image";

// 註冊 GSAP 插件
gsap.registerPlugin(ScrambleTextPlugin, SplitText);

export default function AnimationLogic() {
  const scrambleTextRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const isDecodedRef = useRef(false);
  // 添加一個 ref 來引用滾動提醒圖示
  const scrollIndicatorRef = useRef(null);

  useGSAP(() => {
    // ====== 配置 ======
    const quotes = gsap.utils.toArray(".quote");
    const target = scrambleTextRef.current;
    const button = toggleBtnRef.current;
    const message = "Jason Lai";
    const scrambleChars = "upperAndLowerCase";

    // ====== 輔助函數 ======
    const getRandomPosition = () => {
      const x = Math.random() * (window.innerWidth - 200);
      const y = Math.random() * (window.innerHeight - 100);
      return { x, y };
    };

    const scrambleQuote = (quote, text) => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      tl.call(() => {
        const { x, y } = getRandomPosition();
        gsap.set(quote, { x, y });
      })
        .to(quote, {
          delay: Math.random() * 5,
          duration: 1,
          opacity: 1,
          scrambleText: {
            text,
            chars: scrambleChars,
            revealDelay: 0.5,
            speed: 1,
          },
          ease: "power2.out",
        })
        .to(quote, {
          delay: 0.5,
          duration: 1,
          scrambleText: { text: "", chars: scrambleChars },
          opacity: 0,
          ease: "power2.in",
        });
    };

    // ====== 初始化 Quotes ======
    quotes.forEach((quote) => {
      gsap.set(quote, {
        position: "absolute",
        opacity: 0,
        whiteSpace: "nowrap",
      });
      scrambleQuote(quote, quote.textContent ?? "");
    });

    // ====== 初始化 Scramble 框 ======
    gsap.set(target, {
      scrambleText: {
        text: "*&@#$#@#$@*&$(@#^)",
        chars: scrambleChars,
        speed: 0.3,
      },
    });

    // ====== 按鈕切換 ======
    const toggleScramble = () => {
      const text = isDecodedRef.current ? "*&@#$#@#$@*&$(@#^)" : message;
      const duration = isDecodedRef.current ? 1 : 1.5;
      const speed = isDecodedRef.current ? 0.3 : 1;

      gsap.to(target, {
        duration,
        scrambleText: {
          text,
          chars: scrambleChars,
          revealDelay: isDecodedRef.current ? 0 : 0.5,
          speed,
        },
      });

      button.textContent = isDecodedRef.current ? "Decrypt" : "Encrypt";
      isDecodedRef.current = !isDecodedRef.current;
    };

    button.addEventListener("click", toggleScramble);

    // ====== H1 動畫 ======
    const split = new SplitText("h1", { type: "words, lines" });
    gsap.from(split.words, {
      x: "random([-1000, 1000])",
      y: "random([-1000, 1000])",
      opacity: 0,
      ease: "expo.inOut",
      duration: 1.25,
    });

    // ====== 滾動提醒圖示動畫 ======
    // 為圖示添加上下跳動動畫
    gsap.to(scrollIndicatorRef.current, {
      y: 15, // 增加移動距離到 20px（原為 10px），使跳動更明顯
      duration: 0.5, // 縮短持續時間到 0.5 秒（原為 1 秒），使跳動更快
      ease: "power2.inOut", // 改用 power2.inOut 緩動，增加動感（可選：'bounce.out' 會有彈跳效果）
      repeat: -1, // 無限重複
      yoyo: true, // 來回播放（上下跳動）
    });

    // 清理
    return () => {
      button.removeEventListener("click", toggleScramble);
    };
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden text-xs font-semibold  text-white/30">
      {/* <a
        href="https://www.linkedin.com/in/anas-frontdev/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed top-10 left-1/2 -translate-x-1/2 z-50"
      >
        <Image
          src="/IEO1.png"
          alt="logo - Anas"
          width={56}
          height={56}
          className="mix-blend-difference transition duration-250 hover:scale-105 hover:rotate-6"
        />
      </a> */}

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-5">
        <h1 className="text-5xl md:text-6xl font-bold text-zinc-100 text-center mb-8 max-w-[600px]">
          Welcome To My Portfolio
        </h1>
        <div className="relative w-60 bg-white text-black border border-black shadow-lg shadow-white/30 hover:shadow-white/50 py-5 px-4 rounded-[2rem] overflow-hidden scale-150 hover:scale-[1.6] transition duration-200">
          <span ref={scrambleTextRef} className="select-none">
            *&@#$#@#$@*&$(@#^)
          </span>
          <button
            ref={toggleBtnRef}
            type="button"
            className="absolute top-1/2 -translate-y-1/2 right-0 border border-zinc-600 h-full aspect-square bg-black hover:bg-black/85 transition duration-100 text-white rounded-full text-[10px] focus:outline-green-500 scale-95 cursor-pointer"
          >
            Decrypt
          </button>
        </div>
      </div>

      <div className="quote opacity-0">Web / Programmer</div>
      <div className="quote opacity-0">Front-end / Full Stack</div>
      <div className="quote opacity-0">CSS / Tailwind CSS</div>
      <div className="quote opacity-0">Welcome To My Website</div>
      <div className="quote opacity-0">HTML JaveScript</div>
      <div className="quote opacity-0">NEXT.js</div>
      <div className="quote opacity-0">React</div>
      <div className="quote opacity-0">Windows MacOS</div>
      <div className="quote opacity-0">Web Developer / Programmer</div>
      <div className="quote opacity-0">Front-end / Full Stack</div>

      {/* 滾動提醒圖示，位於第一屏最下方 */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-0 right-0 mx-auto flex flex-col items-center gap-2 text-white/50 hover:text-white transition duration-200 z-50 w-fit max-w-[120px]"
      >
        {/* 向下箭頭 SVG 圖示 */}
        {/* w-8 h-8 控制圖示大小，md:w-10 md:h-10 適應桌面端 */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          className="w-8 h-8 md:w-10 md:h-10 "
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
        {/* 提示文字 */}
        {/* text-sm 和 md:text-base 控制文字大小，確保響應式 */}
        {/* whitespace-nowrap 防止文字換行，確保寬度固定 */}
        <span className="text-sm md:text-base font-semibold whitespace-nowrap">
          Scroll Down
        </span>
      </div>
    </section>
  );
}
