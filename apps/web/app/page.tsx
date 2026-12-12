import { ContributionGraph } from "./components/contribution-graph";
import { ExperienceList } from "./components/experience-list";
import { HomeBlogs } from "./components/home-blogs";
import { Quote } from "./components/quote";
import { Skills } from "./components/skills";
import { SocialLinks } from "./components/social-links";
import { profile } from "./lib/profile";
export default async function Home() {
  return (
    <>
      <section className="profile" aria-label="Profile">
        <div className="identity">
          <img className="avatar" src="/avatar.png" alt="Sahil Khedkar" width={84} height={84} />
          <div>
            <h1>{profile.name}</h1>
            <p className="tagline">{profile.tagline}</p>
          </div>
        </div>
        <p className="bio">love to build cool stuff</p>
        <SocialLinks variant="inline" />
        <ContributionGraph />
      </section>

      <section className="section" aria-label="Experience">
        <ExperienceList />
      </section>

      <section className="section" aria-label="Blogs">
        <HomeBlogs />
      </section>

      <section className="section" aria-label="Stack">
        <Skills />
      </section>

      <Quote />
    </>
  );
}
