import Head from 'next/head';
import Image from 'next/image';
import { FaCheck, FaEnvelope, FaGithub, FaLinkedin, FaRegCopy } from 'react-icons/fa';
import { useEffect, useRef, useState } from 'react';
import projects from '../../data/projects.json';
import portrait from '../../public/profile.jpeg';
import styles from './portfolio.module.css';

const resume = 'https://docs.google.com/document/d/1Su-YmpRPLi2gg3cNf-Im-WkDNMMS2fo47vTIrCg-gs0/edit?usp=sharing';
const email = 'k.kuppisrinivasan@outlook.com';
const emailRecipient = encodeURIComponent(email);

const experience = [
  {
    organization: 'Mainstay Labs Inc.', role: 'Full Stack Software Engineer', dates: '2026–Present',
    contribution: 'Wired AI pricing agents, property data pipelines, and map interfaces into one decision flow for real estate buyers.',
  },
  {
    organization: 'Quantic POS', role: 'Full Stack Developer', dates: '2025–2026',
    contribution: 'Rebuilt CRM surfaces and backend services around tighter auth, cleaner data models, and reliable async jobs.',
  },
  {
    organization: 'TheBoard', role: 'Software Engineer Intern', dates: '2024',
    contribution: 'Owned mobile and serverless features from scoping to release and wired up analytics to see what landed.',
  },
  {
    organization: 'Northeastern University', role: 'MS in Software Engineering Systems', dates: '2023–2024',
    contribution: 'Boston, MA',
  },
  {
    organization: 'Unthink AI', role: 'Full Stack Developer', dates: '2020–2022',
    contribution: 'Connected live conversational messaging, storefront UI, and commerce data pipelines into a real-time shopping experience.',
  },
];

const featuredProjects = projects.slice(0, 2);
const moreProjects = projects.slice(2);

export default function Home() {
  const scrollArea = useRef(null);
  const [active, setActive] = useState('intro');
  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  }

  useEffect(() => {
    const root = scrollArea.current;
    const sections = Array.from(root.querySelectorAll('section'));
    let frame = 0;

    function updateChapter() {
      const marker = root.getBoundingClientRect().top + root.clientHeight * 0.45;
      const current = sections.find((section) => section.getBoundingClientRect().bottom > marker);
      if (current) setActive(current.id);
    }

    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateChapter);
    }

    updateChapter();
    root.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className={styles.portfolio} data-active={active}>
      <Head>
        <title>Keerthana Kuppi Srinivasan | Full Stack Engineer</title>
        <meta name="description" content="Full-stack developer working across React interfaces, NestJS and Django APIs, and mobile apps." />
      </Head>
      <a className={styles.skipLink} href="#intro">Skip to content</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <nav className={styles.nav} aria-label="Portfolio">
            {[
              ['intro', 'Intro'], ['experience', 'Experience'], ['projects', 'Projects'],
              ['contact', 'Contact'],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>
            ))}
          </nav>
          <a className={`${styles.primary} ${styles.headerContact}`} href="#contact">Let’s Talk</a>
        </div>
      </header>
      <main className={styles.scrollArea} ref={scrollArea} tabIndex={0} aria-label="Portfolio chapters">
        <section id="intro" className={styles.hero} tabIndex={-1}>
          <div className={styles.heroInner}>
            <div>
              <h1>Hi I’m Keerthana <span aria-hidden="true">👋</span></h1>
              <p className={styles.heroRole}>Full Stack Engineer</p>
              <p className={styles.intro}>I build backend heavy systems and practical AI features, usually taking things all the way to a clean interface so people can actually use them.</p>
              <p className={styles.availability}>Available for work</p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#experience">See my work <span aria-hidden="true">↓</span></a>
                <a className={styles.secondary} href={resume} target="_blank" rel="noopener noreferrer">View résumé <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div className={styles.portraitCard}>
              <Image
                className={styles.heroPortrait}
                src={portrait}
                alt="Keerthana Kuppi Srinivasan"
                priority
                sizes="(max-width: 700px) 160px, 320px"
              />
            </div>
          </div>
          <a className={styles.nextChapter} href="#experience">Scroll to explore <span aria-hidden="true">↓</span></a>
        </section>

        <section id="experience" className={`${styles.section} ${styles.experience}`}>
          <div className={styles.sectionInner}>
            <h2>Experience &amp; education</h2>
            <ol className={styles.timeline}>
              {experience.map(({ organization, role, dates, contribution }) => (
                <li className={styles.timelineEntry} key={organization}>
                  <span className={styles.dates}>{dates}</span>
                  <article className={styles.timelineContent}>
                    <h3>{organization}</h3>
                    <p className={styles.role}>{role}</p>
                    <p className={styles.timelineDescription}>{contribution}</p>
                  </article>
                </li>
              ))}
            </ol>

          </div>
        </section>

        <section id="projects" className={`${styles.section} ${styles.projects}`}>
          <div className={styles.sectionInner}>
            <h2>Selected projects</h2>
            <div className={styles.showcase}>
              {featuredProjects.map((project) => (
                <article className={styles.project} key={project.title}>
                  <div className={styles.projectImage}>
                    <Image src={project.thumbnail} alt={`Screenshot of ${project.title}`} fill sizes="(max-width: 640px) 92vw, (max-width: 1120px) 52vw, 570px" />
                  </div>
                  <div className={styles.projectCopy}>
                    <h3>{project.title}</h3>
                    <p>{project.title === 'WordWise'
                      ? 'Built a vocabulary practice app for iOS using SwiftUI and Firebase.'
                      : project.description}</p>
                    <p className={styles.stack}>{project.skills.join(' · ')}</p>
                    <a className={styles.textLink} href={project.githubLink} aria-label={`View ${project.title} code on GitHub`}>View code <span aria-hidden="true">↗</span></a>
                  </div>
                </article>
              ))}
            </div>
            <details className={styles.more}>
              <summary>More projects</summary>
              <ul>
                {moreProjects.map((project) => (
                  <li key={project.title}><a href={project.githubLink}>{project.title} <span aria-hidden="true">↗</span></a></li>
                ))}
              </ul>
            </details>
          </div>
        </section>

        <section id="contact" className={`${styles.section} ${styles.contact}`}>
          <div className={`${styles.sectionInner} ${styles.contactLayout}`}>
            <div>
              <p className={styles.contactLabel}>Contact</p>
              <h2>Let’s build something.</h2>
              <p className={styles.contactDescription}>Open to software development roles and collaborations. Copy my email or write from the app you use, and see more on GitHub.</p>
            </div>
            <div className={styles.contactPanel}>
              <div className={styles.contactRow}>
                <FaEnvelope aria-hidden="true" />
                <div>
                  <h3>Email</h3>
                  <div className={styles.emailLine}>
                    <p className={styles.emailAddress}>{email}</p>
                    <button type="button" className={styles.copyButton} onClick={copyEmail}>
                      {copyStatus === 'copied' ? <FaCheck aria-hidden="true" /> : <FaRegCopy aria-hidden="true" />}
                      {copyStatus === 'copied' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className={styles.contactActions} aria-label="Email options" role="group">
                    <span>Write in</span>
                    <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailRecipient}`}>Gmail</a>
                    <a href={`https://outlook.live.com/mail/0/deeplink/compose?to=${emailRecipient}`}>Outlook</a>
                    <a href={`mailto:${email}`}>Mail app</a>
                  </div>
                  <p role="status" className={copyStatus === 'error' ? styles.copyStatus : 'sr-only'}>
                    {copyStatus === 'copied' && 'Email address copied.'}
                    {copyStatus === 'error' && 'Couldn’t copy. Select the email address to copy it.'}
                  </p>
                </div>
              </div>
              <a className={styles.contactRow} href="https://github.com/kskeerthana">
                <FaGithub aria-hidden="true" />
                <span><strong>GitHub</strong> <span className={styles.contactHandle}>github.com/kskeerthana</span></span>
                <span aria-hidden="true">↗</span>
              </a>
              <a className={styles.contactRow} href="https://www.linkedin.com/in/keerthanaksrinivasan">
                <FaLinkedin aria-hidden="true" />
                <strong>LinkedIn</strong>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
