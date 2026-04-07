import { ContentRow } from "@/components/ContentRow";
import { PageHero } from "@/components/PageHero";
import { experience } from "@/data/content";

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        title="Roles & impact"
        description="My work so far ..."
      />
      <ContentRow title="All roles" items={experience} interaction="modal" />
    </>
  );
}
