import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File } from "lucide-react";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { GitHubIcon as SiGithub, LeetCodeIcon as SiLeetcode, LinkedInIcon as SiLinkedin } from "../icons";
import { config } from "@/data/config";
import { profile } from "@/data/portfolio";
import Typing from "../typing";
import WhoAmI from "../whoami";

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">
      {children}
    </BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "px-5 pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28",
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl md:whitespace-nowrap bg-clip-text ",
                  )}
                >
                  <WhoAmI />
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <h1
                  className={cn(
                    "-ml-[6px] leading-none text-transparent text-slate-800 text-left",
                    "font-bold text-7xl md:text-7xl lg:text-8xl xl:text-9xl",
                    "cursor-default text-edge-outline font-display ",
                  )}
                >
                  {config.author.split(" ")[0]}
                  <br className="md:block hiidden" />
                  {config.author.split(" ")[1]}
                </h1>
              </Blur>
              {/* <div className="md:block hidden bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 w-screen h-px animate-fade-right animate-glow" /> */}
              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start md:mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl md:whitespace-nowrap bg-clip-text ",
                  )}
                >
                  {config.tagline}
                </p>
              </Blur>
            </div>
            <Blur animate={!isLoading} delay={1.4}>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <span className="relative inline-flex h-2 w-2">
                  <span className="absolute inset-0 rounded-full bg-primary/60 motion-safe:animate-ping" />
                  <span className="relative h-2 w-2 rounded-full bg-primary" />
                </span>
                {profile.availability}
              </p>
            </Blur>
            <Blur animate={!isLoading} delay={1.6}>
              <p className="mt-2 min-h-[1.5em] font-code text-sm text-muted-foreground">
                <span className="text-peach">~</span> currently <Typing phrases={profile.typing} />
              </p>
            </Blur>
            <div className="mt-8 flex flex-col gap-3 w-fit">
              <Link href={config.resume} target="_blank" className="flex-1">
                <Box animate={!isLoading} delay={2}>
                  <Button className="flex items-center gap-2 w-full">
                    <File size={22} />
                    <p>Resume</p>
                  </Button>
                </Box>
              </Link>
              <div className="md:self-start flex gap-3">
                <Link href={"#contact"}>
                  <Button variant={"outline"} className="block w-full overflow-hidden">
                    Contact me
                  </Button>
                </Link>
                <div className="flex items-center h-full gap-2">
                  <Link href={config.social.github} target="_blank" aria-label="GitHub">
                    <Button variant={"outline"}>
                      <SiGithub size={22} />
                    </Button>
                  </Link>
                  <Link href={config.social.linkedin} target="_blank" aria-label="LinkedIn">
                    <Button variant={"outline"}>
                      <SiLinkedin size={22} />
                    </Button>
                  </Link>
                  <Link href={config.social.leetcode} target="_blank" aria-label="LeetCode">
                    <Button variant={"outline"}>
                      <SiLeetcode size={22} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
