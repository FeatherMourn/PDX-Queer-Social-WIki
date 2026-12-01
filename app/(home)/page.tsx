import Link from 'next/link';

const modules = [
  ['Profile & Privacy', 'Choose roles and manage what you share.', 'profile'],
  ['Community & Progression', 'Give roses, check quests, and track your rank.', 'community'],
  ['Forum Launchers', 'Start conversations with guided forms.', 'launchers'],
  ['Staff Help Desk', 'Reach staff privately or track a ticket.', 'helpdesk'],
  ['Events', 'Find Portland meetups and pitch server events.', 'events'],
  ['PDX Resources', 'Find local, LGBTQIA+ affirming support.', 'resources'],
];

const links = [
  ['New Member Start Here', '/docs/start-here'],
  ['Where Is Everything? (Server Map)', '/docs/start-here/server-map'],
  ['Command Cheat Sheet', '/docs/reference/commands'],
];

const steps = [
  ['Read the rules and get verified', '/docs/start-here'],
  ['Set up your roles and profile', '/docs/modules/profile'],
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
          {steps.map(([label, href], index) => <li key={href}><Link className="rg-tile" href={href}><span aria-hidden="true">{index + 1}. </span>{label} <span aria-hidden="true">→</span></Link></li>)}
        </ol>
      </section>
      <section className="rg-home-section">
        <h2>Explore by Bot Module</h2>
        <div className="rg-grid rg-home-grid">
          {modules.map(([label, description, slug]) => (
            <Link className="rg-tile" key={slug} href={`/docs/modules/${slug}`}>
              <h3>{label} <span aria-hidden="true">↗</span></h3>
              <p>{description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
