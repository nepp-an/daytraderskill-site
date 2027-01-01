import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { SlashCommand } from '@/components/SlashCommand';
import { ToolsNav } from '@/components/ToolsNav';
import { SITE_ORIGIN, UPSTREAM_REPO } from '@/lib/site';
import { articleJsonLd, withPageOg } from '@/lib/seo';
import { faqJsonLd } from '@/components/Faq';

const DESCRIPTION =
  'Install Day Trader Skill in Claude Code: paste the GitHub URL, add the plugin, or copy the trader-* folders. Four paths, then a read-only check.';

export const metadata: Metadata = withPageOg({
  title: { absolute: 'How to Install Day Trader Skill in Claude Code' },
  description: DESCRIPTION,
  alternates: { canonical: '/install/' },
  openGraph: {
    images: [
      {
        url: '/og/install.svg',
        width: 1200,
        height: 630,
        alt: 'Day trader skill install — four paths to add the open-source Claude Code skill',
      },
    ],
  },
  twitter: {
    images: ['/og/install.svg'],
  },
});


const installFaqs = [
  {
    q: 'What is the quickest way to install Day Trader Skill in Claude Code?',
    a: 'Use the plugin path. In a Claude Code session, add the marketplace Jakeschincariol/day-trader-skill with the plugin marketplace add command, then run plugin install day-trader-skill@day-trader-skill. Commands then show up with the day-trader-skill: prefix, such as day-trader-skill:trader-scanner.',
  },
  {
    q: 'Do I need a brokerage account to install it?',
    a: 'No. None of the four install paths connects a broker, places an order, or asks for a brokerage account. The helper scripts read public data and write local files.',
  },
  {
    q: 'Which Python version do the helper scripts need?',
    a: 'Python 3.8 or newer. The upstream standard-library tools need no mandatory pip install. Check with python3 --version, or py -3 --version on Windows.',
  },
  {
    q: 'What should I do after the install finishes?',
    a: 'Open the 11 skill modules to see what each command reads and writes, keep paper trading as the default, and read the safety checklist before enabling any broker connector. If a command does not appear, use the install troubleshoot page.',
  },
];

export default function InstallPage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
          headline: 'Day Trader Skill Install (Claude Code, GitHub)',
          description: DESCRIPTION,
          path: '/install/',
          datePublished: '2026-11-05',
          dateModified: '2026-12-30',
          }),
          faqJsonLd(installFaqs),
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: 'Install', item: `${SITE_ORIGIN}/install/` },
            ],
          },
        ]}
      />
      <ToolsNav current="/install/" />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Install
      </nav>
      <h1>Day Trader Skill install: Claude Code trading skill &amp; four paths</h1>
      <p className="hero-lead">
        Install the <strong>Day Trader Skill</strong> — the open-source{' '}
        <strong>Claude Code trading skill</strong> — using whichever of the four paths matches your
        setup. All four install the same upstream pack; the install itself does not connect a
        broker or require a brokerage account. Start on paper, keep approvals on, and read the{' '}
        <Link href="/safety/">safety checklist</Link> before enabling any order-capable tool.
      </p>

      <div className="tldr">
        <strong>Short answer:</strong> in Claude Code, add marketplace{' '}
        <code className="inline">Jakeschincariol/day-trader-skill</code>, then install{' '}
        <code className="inline">day-trader-skill@day-trader-skill</code> (Path B). In Claude chat,
        paste the repo URL (Path A). Path C copies <code className="inline">trader-*</code> folders;
        Path D pastes a single <code className="inline">SKILL.md</code>. Source:{' '}
        <a href={UPSTREAM_REPO} rel="noopener noreferrer" target="_blank">
          upstream GitHub
        </a>{' '}
        — this page is not the official site.
      </div>

      <h2>Day trader skill install: which path should I use?</h2>
      <table className="data install-paths" role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">Path</th>
            <th scope="col" role="columnheader">Best when</th>
            <th scope="col" role="columnheader">Trade-off</th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          <tr role="row">
            <td role="cell" data-label="Path">
              <a href="#path-a">A · Paste URL</a>
            </td>
            <td role="cell" data-label="Best when">You work in Claude chat and want the fewest steps</td>
            <td role="cell" data-label="Trade-off">Depends on Claude’s current skill-install UX</td>
          </tr>
          <tr role="row">
            <td role="cell" data-label="Path">
              <a href="#path-b">B · Claude Code plugin</a>
            </td>
            <td role="cell" data-label="Best when">You already live in Claude Code / terminal agents</td>
            <td role="cell" data-label="Trade-off">
              Commands are namespaced as{' '}
              <code className="inline">/day-trader-skill:trader-…</code>
            </td>
          </tr>
          <tr role="row">
            <td role="cell" data-label="Path">
              <a href="#path-c">C · Copy folders</a>
            </td>
            <td role="cell" data-label="Best when">You want plain <SlashCommand command="trader-scanner" /> style names</td>
            <td role="cell" data-label="Trade-off">You maintain updates with git pull + re-copy</td>
          </tr>
          <tr role="row">
            <td role="cell" data-label="Path">
              <a href="#path-d">D · Paste SKILL.md</a>
            </td>
            <td role="cell" data-label="Best when">No Claude Code; you only need the method text</td>
            <td role="cell" data-label="Trade-off">You lose the Python tooling unless you run scripts yourself</td>
          </tr>
        </tbody>
      </table>

      <ul className="card-links after-install-links">
        <li>
          <Link href="/skills/">Open the 11 modules →</Link>
        </li>
        <li>
          <Link href="/paper-trading/">Keep paper trading as the default →</Link>
        </li>
        <li>
          <Link href="/safety/">Safety checklist (Needs approval) →</Link>
        </li>
        <li>
          <Link href="/install/troubleshoot/">Troubleshoot a stuck command →</Link>
        </li>
        <li>
          <Link href="/learn/what-is-day-trading/">Need the same-session definition first? →</Link>
        </li>
      </ul>


      <p>
        This is the <strong>day trader skill install</strong> guide —
        including the <strong>Claude Code trading skill</strong> plugin path. Path A (paste URL) is
        fastest for Claude chat. Path B is for Claude Code plugins. Path C copies folders for plain{' '}
        <SlashCommand command="trader-*" href="/skills/" /> commands. Path D pastes a single{' '}
        <code className="inline">SKILL.md</code> when you cannot install tools. Always set paper
        defaults and read the <Link href="/safety/">safety checklist</Link> before any broker
        connector.
      </p>

      <p>
        Names such as <SlashCommand command="trader-scanner" /> are Claude Code slash commands and
        local skill-folder names, not addresses on this website. This site documents the scanner
        module at <Link href="/skills/scanner/">the scanner guide</Link>, not as a site path that
        matches the command name. The same pattern applies to the other modules on the{' '}
        <Link href="/skills/">skills index</Link>.
      </p>

      <div className="callout danger">
        <p>
          Installing skills does not make day trading safe. The SEC’s{' '}
          <a href="https://www.sec.gov/reportspubs/investor-publications/investorpubsdaytipshtm.html" rel="noopener noreferrer" target="_blank">
            2005 day-trading bulletin
          </a>{' '}
          warns that many traders suffer severe losses in their first months. Keep{' '}
          <strong>paper trading</strong> as the default.
        </p>
      </div>

      <div className="callout">
        <p>
          <strong>What install does not do.</strong> None of the four paths connects a broker,
          places an order, or requires a brokerage account. The helper scripts read public data and
          write local files. That statement covers the install step only. After you separately
          configure a broker connector, <Link href="/skills/broker/">trader-broker</Link> can reach
          an order path when a risk check PASSes and you confirm each order (Needs approval — never
          Always allow). Paper trading remains the default until you change it.
        </p>
      </div>

      <p>
        After it loads, open the{' '}
        <Link href="/skills/">11 skill modules</Link>, or see how this pack compares in{' '}
        <Link href="/vs/">Day Trader Skill vs trader-skill v1</Link>.
      </p>

      <h2>Before you start</h2>
      <ul className="checklist">
        <li>Claude account and/or Claude Code installed, depending on the path.</li>
        <li>
          <strong>Python 3.8+</strong> on the machine that will run the helper scripts (
          <code className="inline">python3 --version</code>).
        </li>
        <li>
          Nothing mandatory to <code className="inline">pip install</code> for the upstream
          standard-library tools.
        </li>
        <li>
          For SEC-facing tools (news filings / analyst), prepare a polite identity string:{' '}
          <code className="inline">Your Name you<span>@</span>example.com</code> for{' '}
          <code className="inline">SEC_USER_AGENT</code> or <code className="inline">trader/config.json</code>.
        </li>
        <li>
          Read <Link href="/safety/">Safety</Link> before enabling any brokerage MCP / connector.
        </li>
      </ul>

      <h2 id="path-a">Path A — Paste the repo URL into Claude</h2>
      <ol className="steps">
        <li>Open a Claude chat that supports skill install from a repository URL.</li>
        <li>
          Paste the upstream URL alone on a line:
          <pre>{UPSTREAM_REPO}</pre>
        </li>
        <li>
          On the next line, tell Claude to install the skill, for example:
          <pre>install skill</pre>
        </li>
        <li>
          Confirm the skills appear (scanner, news, entry, …). If the UI asks for permissions, allow
          only what you understand — never blanket-approve brokerage tools.
        </li>
        <li>
          Still configure paper defaults and SEC identity before any live-looking connector. See{' '}
          <Link href="/safety/">Safety</Link>.
        </li>
      </ol>

      <h2 id="path-b">Path B — Claude Code plugin marketplace</h2>
      <p>
        Day Trader Skill ships in the author’s own marketplace, not Anthropic’s official catalog.
        Anthropic does not review third-party marketplaces, so read the plugin details before you
        choose a scope. The session commands below follow Anthropic’s{' '}
        <a href="https://code.claude.com/docs/en/plugins/install" rel="noopener noreferrer" target="_blank">
          official install steps
        </a>{' '}
        and{' '}
        <a href="https://code.claude.com/docs/en/plugins/troubleshooting" rel="noopener noreferrer" target="_blank">
          official plugin troubleshooting
        </a>
        .
      </p>
      <ol className="steps">
        <li>
          Start a Claude Code <strong>session</strong> in a terminal with{' '}
          <code className="inline">claude</code>. Slash commands such as{' '}
          <code className="inline">/plugin</code> only work at that prompt, not in Bash, Zsh, or
          PowerShell. From a shell, the equivalent is <code className="inline">claude plugin …</code>.
        </li>
        <li>
          Add the upstream marketplace, then confirm it is listed:
          <pre>{`/plugin marketplace add Jakeschincariol/day-trader-skill
/plugin marketplace list`}</pre>
          You can also open <code className="inline">/plugin</code> and check the Marketplaces tab.
          The accepted source form is GitHub <code className="inline">owner/repo</code>, not a bare
          name.
        </li>
        <li>
          Install the plugin. In a session this opens the details pane so you can review what it
          adds and choose a scope (for you, for this repository, or local-only):
          <pre>/plugin install day-trader-skill@day-trader-skill</pre>
        </li>
        <li>
          Read the install summary. Official wording is either{' '}
          <code className="inline">Plugin is now active.</code> (no reload needed) or{' '}
          <code className="inline">Run /reload-plugins to apply.</code> To confirm, open the
          Installed tab in <code className="inline">/plugin</code>, or run{' '}
          <code className="inline">claude plugin list</code> in your shell and look for{' '}
          <code className="inline">Status: ✔ enabled</code>. If skills still do not appear after an
          in-session install, run <code className="inline">/reload-plugins</code> and read the
          Errors tab.
        </li>
        <li>
          Expect namespaced commands such as{' '}
          <SlashCommand command="day-trader-skill:trader-scanner" />. If a tutorial shows the bare{' '}
          <SlashCommand command="trader-scanner" /> command, either adjust for the namespace or use
          Path C. Those names are Claude commands, not pages on this site; the scanner guide is{' '}
          <Link href="/skills/scanner/">/skills/scanner/</Link>.
        </li>
        <li>
          If a command “does nothing,” jump to the{' '}
          <Link href="/install/troubleshoot/">troubleshoot matrix</Link>.
        </li>
      </ol>
      <p>To do the same from a shell, without starting a session:</p>
      <pre>{`claude plugin marketplace add Jakeschincariol/day-trader-skill
claude plugin install day-trader-skill@day-trader-skill
claude plugin list`}</pre>

      <h2 id="path-c">Path C — Copy <code className="inline">trader-*</code> folders</h2>
      <ol className="steps">
        <li>
          Clone the upstream repository (verify the org/name — forks are numerous):
          <pre>{`git clone https://github.com/Jakeschincariol/day-trader-skill.git
cd day-trader-skill`}</pre>
        </li>
        <li>
          On macOS or Linux, copy into the global Claude skills directory:
          <pre>{`cp -r trader-* ~/.claude/skills/`}</pre>
        </li>
        <li>
          Or project-local (keeps skills with one repo):
          <pre>{`mkdir -p .claude/skills
cp -r trader-* .claude/skills/`}</pre>
        </li>
        <li>
          On Windows PowerShell, from the same repository root:
          <pre>{`New-Item -ItemType Directory -Force -Path "$HOME\.claude\skills" | Out-Null
Copy-Item -Path trader-* -Destination "$HOME\.claude\skills\" -Recurse -Force`}</pre>
          Project-local:
          <pre>{`New-Item -ItemType Directory -Force -Path ".claude\skills" | Out-Null
Copy-Item -Path trader-* -Destination ".claude\skills\" -Recurse -Force`}</pre>
        </li>
        <li>
          Restart / reload Claude Code if commands do not appear. You should get plain{' '}
          <SlashCommand command="trader-scanner" /> style command names, not new website paths.
        </li>
        <li>
          When upstream updates (if it does), <code className="inline">git pull</code> and re-copy —
          or track staleness on <Link href="/changelog-watch/">changelog watch</Link>.
        </li>
      </ol>

      <h2 id="path-d">Path D — Paste a single SKILL.md</h2>
      <ol className="steps">
        <li>
          Open any one skill folder on GitHub (for example <code className="inline">trader-scanner/SKILL.md</code>).
        </li>
        <li>Paste that markdown at the top of a Claude chat to run it as a mode / method prompt.</li>
        <li>
          Understand the limit: without the Python helpers you lose automated scan/news/sim scripts
          unless you run those files yourself from a clone.
        </li>
        <li>Still do not treat chat output as financial advice or as an approved order.</li>
      </ol>

      <h2 id="after-install">After install</h2>
      <p>
        Once a path finishes, pick the next step that matches what you need — browse modules,
        stay on paper, lock safety defaults, or fix a missing command. On a phone, stay in this
        order so you do not skip straight to a live broker path.
      </p>
      <p>
        If you came here hoping to build a{' '}
        <Link href="/claude-trading-bot/">claude trading bot</Link>, read that guide first. It
        explains what Claude can and cannot do and how to keep the whole setup on paper.
      </p>
      <ol className="steps after-install-steps">
        <li>
          <strong>Open the modules map.</strong>{' '}
          <Link href="/skills/">Day trader skills hub</Link> — eleven <code className="inline">trader-*</code>{' '}
          commands with inputs, outputs, and limits.
        </li>
        <li>
          <strong>Keep paper as the default.</strong>{' '}
          <Link href="/paper-trading/">Paper trading</Link> before any live size.
        </li>
        <li>
          <strong>Lock safety defaults.</strong>{' '}
          <Link href="/safety/">Needs approval / safety checklist</Link> — never Always-allow broker tools.
        </li>
        <li>
          <strong>If a command is missing.</strong>{' '}
          <Link href="/install/troubleshoot/">Troubleshoot</Link> instead of reinstalling from a screenshot.
        </li>
      </ol>

      <h2>Python &amp; SEC identity</h2>
      <p>
        Helper scripts expect <strong>Python 3.8 or newer</strong>. Upstream emphasizes
        standard-library code — no mandatory pip stack for the core tools described in the README.
        If <code className="inline">python3</code> is missing, especially on Windows, try{' '}
        <code className="inline">py -3 --version</code> or <code className="inline">python --version</code>{' '}
        and use whichever interpreter reports 3.8 or newer for the checks below.
      </p>
      <p>Identify yourself for SEC endpoints, for example:</p>
      <pre>export SEC_USER_AGENT=&quot;Your Name you<span>@</span>example.com&quot;</pre>
      <p>
        Or set <code className="inline">sec_user_agent</code> inside{' '}
        <code className="inline">trader/config.json</code> following upstream’s example config files.
        Be polite; do not hammer endpoints.
      </p>

      <h2 id="verify">Verify the install without placing anything</h2>
      <p>
        Run these from the repository root. They use the upstream Python tools, which are
        standard-library only; there is no <code className="inline">pip install</code> step for the
        core flow. The commands
        below are read-only or local-file checks, not order instructions.
      </p>
      <table className="data">
        <thead>
          <tr>
            <th>Check</th>
            <th>Command</th>
            <th>What a clean result looks like</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Python version</td>
            <td>
              <code className="inline">python3 --version</code>
            </td>
            <td>
              3.8 or newer. If <code className="inline">python3</code> is missing, try{' '}
              <code className="inline">py -3 --version</code> or <code className="inline">python --version</code>{' '}
              and run the later checks with that same interpreter. The skill text can load without
              Python; the helpers cannot run.
            </td>
          </tr>
          <tr>
            <td>Offline test suite</td>
            <td>
              <code className="inline">python3 -m unittest discover -s tests -v</code>
            </td>
            <td>
              The upstream fixtures exercise every skill; the suite is designed to run offline and
              needs no broker keys. Run it from the repo root so <code className="inline">tests/</code>{' '}
              is discovered.
            </td>
          </tr>
          <tr>
            <td>Build a universe (network)</td>
            <td>
              <code className="inline">python3 trader-scanner/scan.py universe</code>
            </td>
            <td>
              Writes <code className="inline">trader/universe.txt</code> with a list in the
              thousands. The exact count changes with Nasdaq Trader’s files.
            </td>
          </tr>
          <tr>
            <td>Daily scan, narrow list</td>
            <td>
              <code className="inline">python3 trader-scanner/scan.py daily --symbols TSLA,NVDA,AMD</code>
            </td>
            <td>
              Writes <code className="inline">trader/watchlist.json</code>. Run before the open or
              after the close; during the session the volume field is partial.
            </td>
          </tr>
          <tr>
            <td>Read-only ticket render</td>
            <td>
              <code className="inline">python3 trader-broker/ticket.py show</code>
            </td>
            <td>
              Prints the current tickets or says there are none. It never contacts a broker and
              never places anything.
            </td>
          </tr>
          <tr>
            <td>NYSE clock</td>
            <td>
              <code className="inline">python3 trader-alerts/alerts.py clock</code>
            </td>
            <td>Open or closed, with the next open. No key, no broker and no order path.</td>
          </tr>
        </tbody>
      </table>
      <p>
        A one-line message and exit code 1 from a market command usually means “no hit” or “could
        not run”, not a broken install: read the reason. For example, the opening-range scan writes
        nothing before 9:50 AM New York, on a weekend or holiday, or after the entry window.
      </p>
      <p>
        The open-source pack is MIT-licensed. The upstream README and each{' '}
        <code className="inline">trader-*/SKILL.md</code> are the official instructions; this page
        is an independent setup summary. Upstream’s latest code push at the time of this check was
        20 October 2026 (commit <code className="inline">3d0f4ef698</code>), with plugin version
        2.0.0; this page was checked 26 November 2026.
      </p>

      <h2>Install FAQ</h2>
      <div className="faq-list">
        {installFaqs.map((item) => (
          <section key={item.q}>
            <h3 className="faq-q">{item.q}</h3>
            <p>{item.a}</p>
          </section>
        ))}
      </div>

      <h2 id="common-errors">Common install errors and quick fixes</h2>
      <p>
        Most “it didn’t install” reports come down to one of these four. Match what you saw, fix
        that, then run the <a href="#verify">read-only checks</a> again.
      </p>
      <table className="data">
        <thead>
          <tr>
            <th>What you see</th>
            <th>Likely cause</th>
            <th>Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code className="inline">/plugin: No such file or directory</code> (or the zsh /
              PowerShell version of it)
            </td>
            <td>You typed a Claude Code session command at a normal shell prompt.</td>
            <td>
              Start a session with <code className="inline">claude</code>, then type{' '}
              <code className="inline">/plugin …</code>. From the shell, use{' '}
              <code className="inline">claude plugin marketplace add …</code> and{' '}
              <code className="inline">claude plugin install …</code> instead.
            </td>
          </tr>
          <tr>
            <td>
              <SlashCommand command="trader-scanner" /> not found after the plugin install
            </td>
            <td>
              Plugin skills are namespaced, so the command is{' '}
              <SlashCommand command="day-trader-skill:trader-scanner" />.
            </td>
            <td>
              Type the namespaced command, or copy the folders (<a href="#path-c">Path C</a>) if you
              want bare <SlashCommand command="trader-scanner" /> names. If nothing shows up at all,
              check the plugin is enabled and run <code className="inline">/reload-plugins</code>.
            </td>
          </tr>
          <tr>
            <td>The skill text loads, but the helper scripts crash</td>
            <td>
              Python 3.8+ is missing or not on PATH for the terminal Claude Code uses.
            </td>
            <td>
              Run <code className="inline">python3 --version</code> (Windows:{' '}
              <code className="inline">py -3 --version</code>), install 3.8 or newer if needed, then
              reopen that terminal.
            </td>
          </tr>
          <tr>
            <td>News, filings or analyst calls fail against SEC</td>
            <td>No polite identity string is set for SEC endpoints.</td>
            <td>
              Set <code className="inline">SEC_USER_AGENT=&quot;Your Name you<span>@</span>example.com&quot;</code> or the{' '}
              <code className="inline">sec_user_agent</code> value in{' '}
              <code className="inline">trader/config.json</code>, then retry slowly.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        More cases — blocked network, partial scans, empty tickets — are on the{' '}
        <Link href="/install/troubleshoot/">install troubleshooting page</Link>. New to the pack
        itself? The <Link href="/">day trader skill</Link> homepage explains what it does and how
        the eleven modules fit together.
      </p>

      <h2>Next: when install “works” but feels broken</h2>
      <p>
        Namespaced commands, missing Python, SEC 403s, sandboxes without network, partial scans and
        Always-allow mistakes are covered on the dedicated page:{' '}
        <Link href="/install/troubleshoot/">Install troubleshooting</Link>.
      </p>

      <NextPath
        links={[
          {
            href: '/skills/',
            label: 'Day trader skills hub',
            description: 'Next on phone or desktop: open the eleven trader-* modules.',
          },
          {
            href: '/paper-trading/',
            label: 'Paper trading practice',
            description: 'Rehearse same-session mechanics before live size.',
          },
          {
            href: '/tools/day-trading-simulator/',
            label: 'Day trading simulator',
            description: 'Plan size, place paper orders, review the fill log.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Position size calculator',
            description: 'Risk % and stop distance to a share count.',
          },
          {
            href: '/safety/',
            label: 'Safety checklist',
            description: 'Keep Needs approval on; paper stays the default.',
          },
        ]}
      />

      <Related
        links={[
          { href: '/install/troubleshoot/', label: 'Day trader skill not working — fixes' },
          { href: '/safety/', label: 'Safety, paper trading & Needs approval' },
          { href: '/skills/', label: '11 day trader skill modules' },
          { href: '/paper-trading/', label: 'What is paper trading?' },
          { href: '/learn/what-is-day-trading/', label: 'What is day trading?' },
          { href: '/vs/', label: 'Claude trading skills vs this pack' },
          { href: '/vs/day-trader-skill-vs-skills-hub/', label: 'Day Trader Skill vs Skills Hub directories' },
        ]}
      />
    </>
  );
}
