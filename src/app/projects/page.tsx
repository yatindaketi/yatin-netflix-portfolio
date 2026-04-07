import { ContentRow } from "@/components/ContentRow";
import { PageHero } from "@/components/PageHero";
import { projects } from "@/data/content";

export default function ProjectsPage() {
  const mlProjects = projects.filter((project) =>
    project.tags.some((tag) =>
      /ml|python|llm|langchain|rag|faiss|cnn|yolo|lstm|sql|data/i.test(tag)
    )
  );

  const androidProjects = projects.filter((project) =>
    project.tags.some((tag) => /android|kotlin/i.test(tag))
  );

  const databaseProjects = projects.filter((project) =>
    project.tags.some((tag) =>
      /sql|database|bigquery|rdbms|sqlite|velox/i.test(tag)
    )
  );

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="My Work"
        description="Projects that I have worked on untill now. Click on each project to know more about it."
      />
      <ContentRow title="All projects" items={projects} interaction="modal" />
      <ContentRow title="ML/DL" items={mlProjects} interaction="modal" />
      <ContentRow title="Android" items={androidProjects} interaction="modal" />
      <ContentRow title="Databases" items={databaseProjects} interaction="modal" />
    </>
  );
}
