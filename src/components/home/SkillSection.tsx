type SkillSectionProps = {
  skills: string[]
}

function SkillSection({ skills }: SkillSectionProps) {
  return (
    <section className="content-auto mt-10 rounded-[24px] border border-white/70 bg-white/80 p-5 shadow-soft backdrop-blur sm:mt-12 sm:rounded-[28px] sm:p-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Skillset</p>
          <h2 className="font-display text-2xl text-slate-900 sm:text-3xl">Core capabilities</h2>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-white/80 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-soft"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}

export default SkillSection
