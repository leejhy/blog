import type { Project } from '../../data/home'

type ProjectsSectionProps = {
  projects: Project[]
}

function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="mt-10 scroll-mt-24 sm:mt-12">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Selected work</p>
          <h2 className="font-display text-2xl text-slate-900 sm:text-3xl">Projects you can add</h2>
        </div>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="content-auto flex h-full flex-col gap-4 rounded-3xl border border-white/70 bg-white/85 p-5 shadow-soft backdrop-blur transition hover:-translate-y-1 sm:p-6"
          >
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-slate-900">{project.title}</h3>
              <p className="text-sm text-slate-600">{project.description}</p>
            </div>
            <div className="mt-auto flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#dfe6ff] px-3 py-1 text-xs font-semibold text-[#4b5bb5]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection
