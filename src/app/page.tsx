import Link from "next/link";
import { Room, Set } from "@/components/dg/blocks";
import { CopyButton } from "@/components/dg/copy-button";
import { DitherText } from "@/components/dg/dither-text";
import { HomeEnd } from "@/components/dg/home-field";
import { Socials } from "@/components/dg/socials";
import { EMAIL, HIRE, NAME, TAGLINE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Room className="dg-hero justify-end">
        <Set as="h1" className="dg-giant">
          <span>
            <DitherText>{NAME}</DitherText>
          </span>
        </Set>
        <Set at={2} as="p" className="dg-lead dg-tag mt-6">
          {TAGLINE}
        </Set>
        <Set at={3} className="dg-cta mt-7 flex flex-wrap gap-x-6 gap-y-1">
          <Link href="/work" className="dg-btn" data-main>
            <span>See the work</span>
          </Link>
          <a href="#contact" className="dg-btn">
            <span>Get in touch</span>
          </a>
        </Set>
      </Room>
      <HomeEnd>
        <div>
          <h2 className="dg-section">
            <DitherText>Let’s build it.</DitherText>
          </h2>
          <p className="dg-lead mt-5 max-w-lg">{HIRE}</p>
          <Link href="/contact#hire" className="dg-btn mt-5">
            <span>What I can do</span>
          </Link>
        </div>
        <footer className="dg-pane dg-end-bar">
          <div className="dg-bar">
            <p>I’m open to work.</p>
            <a href={`mailto:${EMAIL}`} className="dg-btn" data-main>
              <span>Email me</span>
            </a>
            <CopyButton value={EMAIL} />
          </div>
          <Socials mail />
        </footer>
      </HomeEnd>
    </>
  );
}
