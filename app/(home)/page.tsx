import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const modules = [
  ['Profile & Privacy', 'Choose roles, write an intro, and manage what you share.', 'profiles-and-privacy'],
  ['Community & Progression', 'Give roses, check quests, bingo, and track your rank.', 'xp-kudos-and-shop'],
  ['Forum Launchers', 'Start conversations across 28 forums with 23 guided forms.', 'guided-forums'],
  ['Staff Help Desk', 'Reach staff privately via Guardian Mail or track a ticket.', 'help-desk-and-safety'],
  ['Events & Calendar', 'Browse the monthly calendar, .ics dates, and pitch meetups.', 'events-and-calendar'],
  ['PDX Resources', 'Search local LGBTQIA+ affirming housing, clinics, and aid.', 'pdx-resources'],
  ['Voice & Hangouts', 'Join lounges or spin up your own Create a Room VC.', 'voice-and-lounge'],
  ['Mini-Games & Invites', 'Tend the Rose Garden, care for pets, play arcade games, or invite friends.', 'mini-games-and-invites'],
];

const links = [
  ['New Member Start Here', '/docs/start-here'],
  ['Where Is Everything? (Server Map)', '/docs/start-here/server-map'],
  ['Command Cheat Sheet', '/docs/reference/commands'],
];

const steps = [
  ['Read the rules and get verified', '/docs/start-here'],
  ['Set up your roles and profile', '/docs/modules/profiles-and-privacy'],
  ['Find a channel to say hello', '/docs/start-here/server-map'],
];

const programs = [
  ['Programs Overview', '/docs/programs'],
  ['Security & Moderation', '/docs/programs/security-and-moderation'],
  ['Mission Control & Ops', '/docs/programs/mission-control-and-ops'],
];

export default function HomePage() {
  return (
    <main className="rg-home">
      <section className="rg-hero">
        <p>PDX Queer Social · Rose Guardian Guide</p>
        <h1>Find your place in Rose City.</h1>
        <p>Get settled, explore the server, and learn what Rose Guardian can do.</p>
        <div className="rg-cta">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </div>
        <p className="rg-shortcut">Search the guide with <kbd>Ctrl</kbd> + <kbd>K</kbd></p>
      </section>
      <section className="rg-home-section">
        <h2>First 5 Minutes</h2>
        <ol className="rg-grid rg-home-grid">
          {steps.map(([label, href], index) => (
            <li key={label}>
              <Link className="rg-tile rg-step-tile" href={href}>
                <span><span aria-hidden="true">{index + 1}. </span>{label}</span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section className="rg-home-section">
        <h2>Explore by Bot Module</h2>
        <div className="rg-grid rg-modules-grid">
          {modules.map(([label, description, slug]) => (
            <Link className="rg-tile" key={slug} href={`/docs/modules/${slug}`}>
              <h3 className="flex items-center justify-between gap-2">
                <span>{label}</span>
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </h3>
              <p>{description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="rg-home-section rg-programs">
        <h2>System &amp; Programs</h2>
        <div className="rg-grid rg-home-grid">
          {programs.map(([label, href]) => (
            <Link className="rg-tile rg-step-tile" key={href} href={href}>
              <span>{label}</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
