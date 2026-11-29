import React from "react";
import Link from "next/link";
import { footer } from "./config";
import { Button } from "../ui/button";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

function Footer() {
  return (
    <footer className="flex w-full shrink-0 flex-col items-center gap-3 border-t border-border px-4 py-6 md:px-6">
      <div className="flex w-full flex-col items-center gap-2 sm:flex-row sm:justify-between">
        <p className="text-xs text-muted-foreground">© 2026 {config.author}</p>
        <SocialMediaButtons />
        <nav className="z-10 flex gap-4 sm:gap-6">
          {footer.map((link) => (
            <Link
              className="text-xs underline-offset-4 hover:underline"
              href={link.href}
              key={link.title}
              target={link.external ? "_blank" : undefined}
            >
              <Button variant={"link"}>{link.title}</Button>
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
