import Link from "next/link";
import { Room, Set } from "@/components/dg/blocks";
import { CopyButton } from "@/components/dg/copy-button";
import { HomeEnd } from "@/components/dg/home-field";
import { Letters } from "@/components/dg/letters";
import { Socials } from "@/components/dg/socials";
import { WriteButton } from "@/components/dg/write-button";
import { EMAIL, NAME, TAGLINE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Room className="dg-hero justify-end">
        <Set as="h1" className="dg-giant">
          <Letters>{NAME}</Letters>
        </Set>
        <Set at={2} as="p" className="dg-lead dg-tag mt-6">
          {TAGLINE}
        </Set>
        <Set at={3} className="mt-7 flex flex-wrap gap-3">
          <Link href="/work" className="dg-btn" data-main>
            See the work
          </Link>
          <a href="#contact" className="dg-btn">
            Get in touch
          </a>
        </Set>
      </Room>
      <HomeEnd>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <h2 className="dg-title">Let’s build it.</h2>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <WriteButton />
            <p className="dg-lead">I’m open to work.</p>
          </div>
        </div>
        <footer className="dg-footer">
          <Socials />
          <CopyButton value={EMAIL} label={EMAIL} className="dg-nav" />
        </footer>
      </HomeEnd>
    </>
  );
}
