import Image from "next/image";
import AnimationLogic from "../../components/AnimationLogic";
import Profile from "../../components/Profile";
import SkillBar from "../../components/SkillBar";
import TimeLine from "../../components/TimeLine";
import AboutMe from "../../components/AboutMe";

export default function Home() {
  return (
    <>
      <AnimationLogic />
      <AboutMe />
      <SkillBar />
      <Profile />
      <TimeLine />
    </>
  );
}
