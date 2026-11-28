import { HeroIntro, Reveal } from "@/components/motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { projects } from "@/data/projects";
import { contact, experience, profile, skills } from "@/data/site";

const sectionIds = ["소개", "기술", "프로젝트", "경력", "연락"] as const;

const frame = "mx-auto w-full max-w-3xl px-2";

export default function Page() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-paper">
        <div className={`${frame} flex flex-wrap items-center justify-between gap-2 py-2`}>
          <p className="font-serif text-lg">{profile.name}</p>
          <div className="flex flex-wrap items-center gap-2">
            <nav aria-label="페이지">
              <ul className="flex flex-wrap gap-x-2 gap-y-1">
                {sectionIds.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="text-accent underline underline-offset-2"
                    >
                      {id}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} className={frame}>
        <section aria-labelledby="hero-name" className="py-8">
          <HeroIntro
            name={profile.name}
            role={profile.role}
            intro={profile.intro}
          />
        </section>
        <section id="소개" className="border-t border-line py-6">
          <h2 className="text-xl font-medium">소개</h2>
          <Reveal>
            <div className="mt-2 grid gap-2">
              {profile.about.map((paragraph) => (
                <p key={paragraph} className="max-w-prose leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </section>
        <section id="기술" className="border-t border-line py-6">
          <h2 className="text-xl font-medium">기술</h2>
          <Reveal>
            <ul className="mt-2 grid gap-2">
              {skills.map((group) => (
                <li key={group.group}>
                  <h3 className="font-medium">{group.group}</h3>
                  <ul className="mt-1 flex flex-wrap gap-1">
                    {group.items.map((item) => (
                      <li key={item} className="border border-line px-1 py-1 text-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
        <section id="프로젝트" className="border-t border-line py-6">
          <h2 className="text-xl font-medium">프로젝트</h2>
          <Reveal>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {projects.map((project) => (
                <li
                  key={project.id}
                  className="flex flex-col gap-2 border border-line p-2"
                >
                  <p className="w-fit border border-accent px-1 py-1 text-sm text-accent">
                    TODO 자리 표시
                  </p>
                  <h3 className="text-lg font-medium">
                    {project.href === "#" || project.href === "" ? (
                      project.title
                    ) : (
                      <a
                        href={project.href}
                        className="text-accent underline underline-offset-2"
                      >
                        {project.title}
                      </a>
                    )}
                  </h3>
                  <p className="leading-relaxed">{project.summary}</p>
                  <ul className="flex flex-wrap gap-1">
                    {project.tags.map((tag) => (
                      <li key={tag} className="border border-line px-1 py-1 text-sm">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
        <section id="경력" className="border-t border-line py-6">
          <h2 className="text-xl font-medium">경력</h2>
          <Reveal>
            <ol className="mt-2 ml-2 border-l border-line">
              {experience.map((item) => (
                <li key={item.id} className="relative pb-4 pl-3 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute top-1 -left-1 size-2 rounded-full border border-paper bg-accent"
                  />
                  <p className="text-sm text-muted">{item.period}</p>
                  <h3 className="mt-1 text-lg font-medium">{item.org}</h3>
                  <p className="mt-1">{item.detail}</p>
                  <ul className="mt-2 list-disc pl-3">
                    {item.points.map((point) => (
                      <li key={point} className="leading-relaxed">
                        {point}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>
        <section id="연락" className="border-t border-line py-6">
          <h2 className="text-xl font-medium">연락</h2>
          <Reveal>
            {contact.some((item) => item.todo) ? (
              <p className="mt-2 max-w-prose text-sm text-muted">
                아래 주소는 자리 표시입니다. 실제 주소로 바꾸세요.
              </p>
            ) : null}
            <ul className="mt-2 grid gap-2">
              {contact.map((item) => (
                <li key={item.kind}>
                  <a
                    href={item.href}
                    className="text-accent underline underline-offset-2"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </main>
      <footer className="border-t border-line">
        <p className={`${frame} py-3 text-sm text-muted`}>
          {profile.name} · {profile.role}
        </p>
      </footer>
    </>
  );
}
