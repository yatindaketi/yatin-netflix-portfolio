import { ContentRow } from "@/components/ContentRow";
import { Hero } from "@/components/Hero";
import { experience, projects, publications, resume } from "@/data/content";

export default function Home() {
  return (
    <>
      <Hero />
      <ContentRow title="Experience" items={experience} interaction="modal" />
      <ContentRow title="Projects" items={projects} interaction="modal" />
      <ContentRow title="Publications" items={publications} interaction="modal" />
      <ContentRow title="Resume" items={resume} interaction="link" />
    </>
  );
}
