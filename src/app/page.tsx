import { Reveal } from "@/components/motion";
import { SlideLink } from "@/components/slide-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Separator } from "@/components/ui/separator";
import { HeroSentence, ProjectSection, WorkFilter } from "@/components/work-filter";
import { projects } from "@/data/projects";
import { contact, experience, profile, skills } from "@/data/site";

const sectionIds = ["소개", "기술", "프로젝트", "경력", "연락"] as const;

const frame = "mx-auto w-full max-w-4xl px-2";

export default function Page() {
  return (
    <WorkFilter>
      <header className="site-header sticky top-0 z-10 bg-paper">
        <div className={`${frame} flex flex-wrap items-center justify-between gap-2 py-2`}>
          <p>{profile.name}</p>
          <div className="flex flex-wrap items-center gap-2">
            <nav aria-label="페이지">
              <ul className="flex flex-wrap gap-2">
                {sectionIds.map((id) => (
                  <li key={id}>
                    <SlideLink href={`#${id}`}>{id}</SlideLink>
                  </li>
                ))}
              </ul>
            </nav>
            <ThemeToggle />
          </div>
        </div>
        <Separator />
      </header>
      <main id="main" tabIndex={-1} className={`page-main ${frame}`}>
        <section
          aria-labelledby="hero-name"
          className="section-block relative overflow-hidden"
        >
          <DotPattern
            width={16}
            height={16}
            cr={1}
            className="[mask-image:radial-gradient(ellipse_at_center,black_18%,transparent_72%)]"
          />
          <HeroSentence />
        </section>
        <Separator />
        <section id="소개" className="section-block">
          <Reveal lines>
            <h2 className="section-title">소개</h2>
          </Reveal>
          <Reveal>
            <div className="mt-2 grid gap-2">
              {profile.about.map((paragraph) => (
                <p key={paragraph} className="max-w-prose">
                  {paragraph}
                </p>
              ))}
            </div>
            <dl className="mt-2 grid gap-1">
              <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                <dt className="text-fg-muted">경력</dt>
                <dd className="nums">{profile.careerLength}</dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                <dt className="text-fg-muted">학력</dt>
                <dd>{profile.education}</dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                <dt className="text-fg-muted">자격</dt>
                <dd>{profile.certificate}</dd>
              </div>
            </dl>
          </Reveal>
        </section>
        <Separator />
        <section id="기술" className="section-block">
          <Reveal lines>
            <h2 className="section-title">기술</h2>
          </Reveal>
          <Reveal>
            <ul className="mt-2 grid gap-2">
              {skills.map((group) => (
                <li key={group.group}>
                  <h3 className="font-medium">{group.group}</h3>
                  <ul className="mt-1 flex min-w-0 flex-wrap gap-1">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="max-w-full"
                        translate={/^[\u0020-\u007E]+$/.test(item) ? "no" : undefined}
                      >
                        <Badge variant="outline">{item}</Badge>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
        <Separator />
        <ProjectSection projects={projects} />
        <Separator />
        <section id="경력" className="section-block">
          <Reveal lines>
            <h2 className="section-title">경력</h2>
          </Reveal>
          <Reveal>
            <ol className="mt-2 ml-2 border-l border-border">
              {experience.map((item) => (
                <li key={item.id} className="relative pb-4 pl-3 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute top-1 -left-1 size-1 rounded-full bg-fg"
                  />
                  <p className="nums text-sm text-fg-muted">{item.period}</p>
                  <h3 className="mt-1 text-lg font-medium">{item.org}</h3>
                  <p className="mt-1">{item.detail}</p>
                  <ul className="mt-2 list-disc pl-3">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>
        <Separator />
        <section id="연락" className="section-block">
          <Reveal lines>
            <h2 className="section-title">연락</h2>
          </Reveal>
          <Reveal>
            <ul className="mt-2 grid gap-2">
              {contact.map((item) => (
                <li key={item.kind}>
                  <SlideLink href={item.href} translate="no">
                    {item.label}
                  </SlideLink>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </main>
      <footer className="site-footer">
        <Separator />
        <p className={`${frame} py-3 text-sm text-fg-muted`}>
          {profile.name} · {profile.role}
        </p>
        <p className="name-sign" aria-hidden="true">
          <span>{profile.name}</span>
          <span>{profile.name}</span>
        </p>
      </footer>
    </WorkFilter>
  );
}
