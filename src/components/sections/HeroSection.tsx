import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { profile } from "@/content/profile";
import Reveal from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "@/components/copy-button";
import RoleRotator from "@/components/motion/RoleRotator";

const heroSocialOrder = ["GitHub", "LinkedIn", "Email"];

export default function HeroSection() {
  return (
    <section id="home" className="pb-section pt-20 md:pt-28">
      <div className="mx-auto mb-8 w-full max-w-content px-4 sm:px-6 lg:px-8">
        <div className="flex flex-row items-center gap-4 lg:gap-6">
          <div className="flex-1 space-y-6 text-left">
            <Reveal>
              <h1 className="text-display font-normal">
                <span className="font-bold tracking-tight text-foreground">
                  {siteConfig.name}
                </span>
              </h1>
              <div className="flex items-center justify-start text-lg sm:text-xl lg:text-2xl xl:text-2xl">
                <RoleRotator roles={siteConfig.role} />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border border-border">
              <Image
                src="/assets/pfp.webp"
                alt="Profile photo of Mohd Anas"
                fill
                sizes="112px"
                data-intro-image
                className="object-cover"
                priority
              />
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="mt-2 max-w-xl text-base font-normal leading-relaxed text-muted-foreground sm:text-lg">
            I build AI-powered applications, machine learning systems, and
            full-stack web experiences.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            {heroSocialOrder.map((name) => {
              const social = siteConfig.socials.find((item) => item.name === name);
              if (!social) return null;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {social.name}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              );
            })}
            <CopyButton
              text={siteConfig.email}
              size="sm"
              aria-label="Copy email"
              className="h-7 px-2 text-xs"
            >
              Copy email
            </CopyButton>
            {profile.availability.toLowerCase() !== "unavailable" && (
              <Badge variant="secondary">{profile.availability}</Badge>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
