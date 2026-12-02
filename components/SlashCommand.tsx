import Link from 'next/link';
import { SKILLS } from '@/lib/skills';

/** Render a Claude slash command without a leading "/" in the HTML text.
 *  Path-like strings such as /trader-screener were being discovered as
 *  site URLs and returned 404. The slash is a CSS marker only. Commands
 *  that have a module page on this site are linked there. */
export function skillPageHref(command: string): string | undefined {
  const normalized = command.startsWith('/') ? command : `/${command}`;
  const skill = SKILLS.find((item) => item.command === normalized);
  return skill ? `/skills/${skill.slug}/` : undefined;
}

export function SlashCommand({
  command,
  href,
}: {
  command: string;
  href?: string;
}) {
  const normalized = command.startsWith('/') ? command : `/${command}`;
  const name = normalized.slice(1);
  const target = href === undefined ? skillPageHref(normalized) : href || undefined;
  const code = <code className="inline slash-command">{name}</code>;

  if (target) {
    if (target.startsWith('http://') || target.startsWith('https://')) {
      return (
        <a href={target} rel="noopener noreferrer" target="_blank">
          {code}
        </a>
      );
    }
    return <Link href={target}>{code}</Link>;
  }

  return code;
}
