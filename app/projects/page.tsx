
import { projects } from "@/lib/projects";
import SearchableProjects from "./searchable-page";

export const metadata = {
  title: "Projects | Mary Clier",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-bold">
        My Projects
      </h1>

      <p className="mt-2 text-gray-500">
        Explore my projects using the search box below.
      </p>

      <div className="mt-6">
        <SearchableProjects projects={projects} />
      </div>
    </main>
  );
}
