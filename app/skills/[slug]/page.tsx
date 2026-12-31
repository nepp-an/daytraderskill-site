import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { Related } from '@/components/Related';
import { SlashCommand } from '@/components/SlashCommand';
import { SKILLS, getSkill } from '@/lib/skills';
import { getSkillGuide } from '@/lib/skillGuides';
import { UPSTREAM_REPO } from '@/lib/site';
import { withPageOg } from '@/lib/seo';

export function generateStaticParams() {
  return SKILLS.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const skill = getSkill(params.slug);
  const guide = getSkillGuide(params.slug);
  if (!skill) return { title: 'Skill' };
  return withPageOg({
    title: {
      absolute:
        skill.slug === 'broker'
          ? 'Day Trader Skill: Broker Order Executor (trader-broker)'
          : skill.slug === 'timemachine'
            ? 'Time Machine Skill: Replay a Plan in Claude Code'
            : `Day Trader Skill: ${skill.name} (${skill.command.replace(/^\//, '')})`,
    },
    description:
      guide?.metaDescription ??
      `${skill.summary} When to use, inputs/outputs, cautions. Not financial advice.`,
    alternates: { canonical: `/skills/${skill.slug}/` },
    openGraph: {
      images: [
        {
          url: '/og/skills.svg',
          width: 1200,
          height: 630,
          alt: skill.name + ' module — DayTraderSkill.com',
        },
      ],
    },
    twitter: {
      images: ['/og/skills.svg'],
    },
  });
}

export default function SkillPage({ params }: { params: { slug: string } }) {
  const skill = getSkill(params.slug);
  const guide = getSkillGuide(params.slug);
  if (!skill || !guide) notFound();

  const allFaq = [...skill.faq, ...guide.faq];

  return (
    <>
      <JsonLd data={faqJsonLd(allFaq)} />
      <p className="muted">
        <Link href="/skills/">Skills</Link> / {skill.name}
      </p>
      <h1>
        {skill.slug === 'broker' ? 'Broker Order Executor' : skill.name}:{' '}
        <SlashCommand command={skill.command} href="" />
      </h1>
      <div className="tldr">
        {skill.summary}
      </div>
      {skill.slug === 'timemachine' ? (
        <p>
          Time Machine is the replay step in the{' '}
          <Link href="/skills/">Day Trader Skill catalog</Link>. It runs after the exit plan is
          written and before sizing. If the pack is not installed yet, start with the{' '}
          <Link href="/install/">install guide</Link>. To see why v1 has no replay command, read{' '}
          <Link href="/vs/">Day Trader Skill vs trader-skill v1</Link>.
        </p>
      ) : null}
      <div className="callout" aria-label="Short answers">
        <p>
          <strong>What problem it solves.</strong> {skill.job}.
        </p>
        <p>
          <strong>What you provide.</strong> {skill.inputs}
        </p>
        <p>
          <strong>What you get.</strong> {skill.outputs}
        </p>
      </div>
      <p>
        This skill does not predict prices or guarantee outcomes. Examples below are historical or
        fixture data, clearly labelled, and are never live recommendations.
      </p>

      <h2>What it actually does</h2>
      <p>{guide.overview}</p>

      <h2>Before you start</h2>
      <ul className="checklist">
        {guide.prerequisites.map((item) => {
          const parts = item.split('@');
          return (
            <li key={item}>
              {parts.length === 2 ? (
                <>
                  {parts[0]}
                  <span>@</span>
                  {parts[1]}
                </>
              ) : (
                item
              )}
            </li>
          );
        })}
      </ul>
      <p className="muted">
        From a local clone, the first command is usually{' '}
        <code className="inline">{guide.firstCommand.command}</code> — {guide.firstCommand.note}.
        Commands on this page assume the cloned folders. A plugin install is namespaced as{' '}
        <SlashCommand command={`day-trader-skill:${skill.command.replace(/^\//, '')}`} />; see{' '}
        <Link href="/install/">install paths</Link>. Those command names are not pages on this
        site.
      </p>

      <h2>Step by step</h2>
      <ol className="steps">
        {guide.steps.map((step) => (
          <li key={step.do}>
            <strong>{step.do}</strong>
            {step.command ? <pre>{step.command}</pre> : null}
            {step.detail ? <p>{step.detail}</p> : null}
          </li>
        ))}
      </ol>

      <h2>Inputs and outputs</h2>
      <table className="data">
        <thead>
          <tr>
            <th>File or feed</th>
            <th>What it carries</th>
          </tr>
        </thead>
        <tbody>
          {guide.artifacts.map((row) => (
            <tr key={row.name}>
              <td>
                <code className="inline">{row.name}</code>
              </td>
              <td>{row.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Worked example (historical)</h2>
      <div className="callout warn">
        <p>
          <strong>Historical / educational example.</strong> {guide.example.setup}
        </p>
      </div>
      <p>{guide.example.title}</p>
      <pre>{guide.example.lines.join('\n')}</pre>
      <p>{guide.example.takeaway}</p>

      <h2>Limits and failure modes</h2>
      <ul>
        {guide.limits.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Approval boundary</h2>
      <div className="callout">
        <p>{guide.approval}</p>
      </div>

      <p className="muted">
        Basis: {guide.source} Read the{' '}
        <a
          href={`${UPSTREAM_REPO}/blob/main/trader-${skill.slug}/SKILL.md`}
          rel="noopener noreferrer"
          target="_blank"
        >
          upstream {skill.slug} SKILL.md
        </a>{' '}
        and the{' '}
        <a href={`${UPSTREAM_REPO}/blob/main/README.md`} rel="noopener noreferrer" target="_blank">
          upstream README
        </a>
        . This page is an independent summary, not the official documentation and not an
        endorsement of any broker or data provider.
      </p>

      <h2>Short FAQ</h2>
      <FaqList items={allFaq} />

      <Related
        links={[
          ...guide.related,
          {
            href: '/skills/',
            label: 'All 11 skills',
            description: 'The full command list, from scanner to Pelosi tracker.',
          },
          {
            href: '/tools/day-trading-simulator/',
            label: 'Day trading simulator',
            description: 'Rehearse a plan with delayed bars before live size.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Position size calculator',
            description: 'Turn risk % and stop distance into a share count.',
          },
          {
            href: '/paper-trading/',
            label: 'Paper trading hub',
            description: 'Checklist, journal, and practice loop.',
          },
          {
            href: '/safety/',
            label: 'Safety checklist',
            description: 'Paper defaults, Needs approval, and broker limits.',
          },
        ]}
      />
    </>
  );
}
