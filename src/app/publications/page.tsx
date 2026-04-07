import { ContentRow } from "@/components/ContentRow";
import { PageHero } from "@/components/PageHero";
import { publications } from "@/data/content";

export default function PublicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Publications"
        title="Papers & writing"
        description="Written work that I have published. Click on each publication to know more about it."
      />
      <ContentRow title="Selected" items={publications} interaction="modal" />
    </>
  );
}
