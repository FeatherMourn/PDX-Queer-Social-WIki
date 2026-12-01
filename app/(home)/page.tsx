import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const modules = [
  ['Profiles & Roles', 'Pick self-service roles, build your intro, or browse member profiles.', 'profiles-and-roles'],
  ['Privacy & Settings', 'Control profile visibility, notifications, leaderboard display, and Roses.', 'privacy-and-settings'],
  ['Forums & Launchers', 'Browse 27 active forums and post with 23 guided form launchers.', 'guided-forums'],
  ['Events, Book Club & QOTD', 'Check the calendar, join Monthly Book Club, answer daily prompts, and view PDX weather.', 'events-and-book-club'],
  ['XP, Level Feed & Leaderboards', 'See how chat, voice, quests, and bonuses generate XP and climb rankings.', 'xp-and-leaderboards'],
  ['Roses, Quests & Petal Shop', 'Give Roses, check Roseboard highlights, complete bingo & quests, and customize rank cards.', 'roses-quests-and-shop'],
  ['Pets, Garden & Mini-Games', 'Raise a Rose City companion, tend the shared garden, and play cozy games.', 'pets-garden-and-games'],
  ['Inviting Friends', 'Create 1-Use Friend Passes, Meetup Passes, and manage active QR invites.', 'invites'],
  ['Voice Channels & Music', 'Join Hangouts lounges, spawn Create a Room VCs, and queue songs with /music.', 'voice-and-lounge'],
  ['PDX Resources', 'Search privately for LGBTQIA+ affirming housing, clinics, and local aid.', 'pdx-resources'],
  ['Help Desk & Support', 'Contact staff privately via #staff-help-desk or check your ticket status.', 'help-desk-and-safety'],
];

const links = [
  ['Browse Discord Channels', '/docs/channels'],
  ['New Member Start Here', '/docs/start-here'],
  ['Where Is Everything? (Server Map)', '/docs/start-here/server-map'],
  ['Command Cheat Sheet', '/docs/reference/commands'],
];

const steps = [
  ['Read the rules and get verified', '/docs/start-here'],
  ['Set up your roles and profile', '/docs/modules/profiles-and-roles'],
  ['Find a channel to say hello', '/docs/start-here/server-map'],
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
    </main>
  );
}
