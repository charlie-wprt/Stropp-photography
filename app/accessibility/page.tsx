import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import TextPage, { Email, Section } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "Accessibility",
  description: `Accessibility statement for ${siteConfig.businessName}.`,
};

export default function AccessibilityPage() {
  return (
    <TextPage title="Accessibility">
      <Section title="Commitment">
        <p>
          I want everyone to be able to see and enjoy this work, including people who use
          screen readers, keyboards, magnification or other assistive technology. The site
          aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.
        </p>
      </Section>

      <Section title="What the site does">
        <ul className="list-disc space-y-2 pl-5">
          <li>Every photograph has a written description for screen readers.</li>
          <li>
            Everything works from the keyboard: Tab to move, arrow keys or the Previous and
            Next buttons to turn the pages of the book, Esc to close a full-screen photo.
          </li>
          <li>Text and labels meet AA color-contrast ratios, and focus is always visible.</li>
          <li>A “Skip to content” link is the first thing on every page.</li>
          <li>
            The page-turn animation is switched off if your device is set to reduce motion.
          </li>
          <li>Links that open a new tab say so to screen readers.</li>
        </ul>
      </Section>

      <Section title="Known limitations">
        <p>
          The Work page is laid out like a printed book, so captions inside it scale with
          the page rather than with your browser’s text size. Zooming the whole page still
          enlarges everything, and the same captions are read out by screen readers.
        </p>
      </Section>

      <Section title="Feedback and help">
        <p>
          If anything on this site is hard to use, or you need a photo or its description in
          another format, email <Email />. Tell me the page and what went wrong, and I will
          reply within five business days and fix it or get you what you need another way.
        </p>
      </Section>
    </TextPage>
  );
}
