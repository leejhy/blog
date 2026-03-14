import HeroSection from '../components/home/HeroSection'
import ProjectsSection from '../components/home/ProjectsSection'
import SkillSection from '../components/home/SkillSection'
import { projects, signalBadges, skills, stacks, tiles } from '../data/home'

function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-3 pb-20 xs:px-4 sm:px-6 sm:pb-24 md:px-7">
      <HeroSection signalBadges={signalBadges} tiles={tiles} stacks={stacks} />
      <SkillSection skills={skills} />
      <ProjectsSection projects={projects} />
    </div>
  )
}

export default Home
