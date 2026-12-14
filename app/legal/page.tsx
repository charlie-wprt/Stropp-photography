import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import TextPage, { Email, Section } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "Terms & privacy",
  description: `Copyright, permitted use of photographs, privacy and removal requests for ${siteConfig.businessName}.`,
};

export default function LegalPage() {
  const owner = siteConfig.ownerName;
  return (
    <TextPage title="Terms & privacy">
      <Section title="Copyright">
        <p>
          Every photograph and all text on this site are © {owner} and are protected by
          copyright law. All rights are reserved.
        </p>
        <p>
          You are welcome to look, and to share a link to this site. You may not download,
          copy, reproduce, edit, publish, sell, use for advertising, or use to train or
          prompt AI systems any photograph from this site without my written permission.
        </p>
      </Section>

      <Section title="Licensing and prints">
        <p>
          To use a photograph, license it for a project, or ask about prints, email{" "}
          <Email />. Permission is only valid in writing from me and covers only the use it
          describes.
        </p>
      </Section>

      <Section title="People and places in these photographs">
        <p>
          The photographs are shown as examples of my work. No person, team, school, club,
          business or brand that appears in them sponsors or endorses this site, and names
          or logos that appear belong to their owners.
        </p>
        <p>
          If you appear in a photograph, or are the parent or guardian of a child who does,
          and would like it taken down, email <Email /> and say which photo (the number or
          caption is enough). I will remove it promptly, without needing a reason.
        </p>
      </Section>

      <Section title="Privacy">
        <p>
          This site has no accounts, forms, ads, tracking cookies or analytics, and it does
          not sell or share personal information. Fonts are served from this site, not
          from a third party.
        </p>
        <p>
          Like any website, the company that hosts it keeps standard server logs (such as
          IP address, browser type and the pages requested) to deliver the site and keep it
          secure. I do not use them to identify visitors.
        </p>
        <p>
          If you email me, I use your address and message only to reply and to keep a
          record of our conversation. I do not add you to a mailing list. You can ask me to
          delete our correspondence at any time.
        </p>
        <p>
          This site is not directed at children under 13, and I do not knowingly collect
          personal information from them.
        </p>
      </Section>

      <Section title="Links to other sites">
        <p>
          Links to other sites, such as Instagram, take you to services with their own terms
          and privacy policies, which I do not control.
        </p>
      </Section>

      <Section title="No warranty">
        <p>
          This site is provided as is, for viewing my work. I try to keep it accurate and
          available but make no promises that it always will be, and to the extent the law
          allows I am not liable for any loss arising from your use of it.
        </p>
      </Section>

      <Section title="Changes and contact">
        <p>
          I may update this page; the date above shows when it last changed. Questions about
          any of it: <Email />.
        </p>
      </Section>
    </TextPage>
  );
}
