'use client';

import { useState } from 'react';

const entries = [
  ["Getting Started","/help","Show the commands available to you","/help","Slash picker"],
  ["Getting Started","/hub","Open the Member Hub","/hub","Slash picker"],
  ["Profile","/profile","View a member’s shared profile","/profile member","Your Profile"],
  ["Progression","/rank","See a rank card","/rank [member]","Community"],
  ["Progression","/leaderboard","Browse rankings or change visibility","/leaderboard [hidden]","Community"],
  ["Progression","/appreciation","Open your private kudos panel","/appreciation","Community"],
  ["Progression","/kudos","Give a member a Rose","/kudos member [note]","Community"],
  ["Progression","/quests","View daily and weekly goals and claim rewards","Refresh or Claim","Community"],
  ["Progression","/bingo","Open your monthly Community Bingo card","Select Claim when available","Community"],
  ["Progression","/passport","View stamps or record event attendance","Choose an event at check-in","Community"],
  ["Progression","/shop","Browse or buy rank cosmetics","Buy or Customize","Community"],
  ["Progression","/prestige","Earn a permanent Prestige Star","Level 100+; Confirm Prestige when eligible","Community"],
  ["Local Life","/resources","Search local resources privately","/resources [county] [category] [keyword]","PDX Community Resources"],
  ["Local Life","/events","Browse Portland-area events","/events","Events"],
  ["Local Life","/weather","Check Portland metro weather and air quality","/weather","Slash picker"],
  ["Community","/music","Open Rose Lounge","/music","The Hangouts"],
  ["Community","/qotd","See a community question","/qotd","Slash picker"],
  ["Community","/invite","Generate a personal QR invite","/invite","Invite a Friend"],
  ["Games","/pet","Adopt and care for a companion","adopt species name · status · care action · visit friend · shop action [cosmetic]","Virtual Pets"],
  ["Games","/garden","Open the shared garden","/garden","Co-op Rose Garden"],
  ["Games","/wordle","Play the daily puzzle privately","/wordle","Cozy Arcade"],
  ["Games","/trivia","Post a trivia question","/trivia","Cozy Arcade"],
  ["Games","/rumble","Open a Rumble lobby","/rumble","Cozy Arcade"],
  ["Games","/canvas","View or place a pixel on the shared canvas","view · place x y color (coordinates 0–31)","Cozy Arcade"],
  ["Games","/adventure","Read the current chapter or vote","view · vote choice (1–3)","Cozy Arcade"],
  ["Progression","/wrapped","Review your year privately","/wrapped [year]","Slash picker"],
  ["Support","/report","Open a private report where configured","/report","Staff Help Desk"],
  ["Support","/bug","Report a bot issue","/bug","Staff Help Desk"],
  ["Context & Buttons","Give a Rose","Thank a message author","Message menu → Apps → Give a Rose","Any eligible message"],
  ["Context & Buttons","Create a Room","Open a temporary voice channel","Join the Create a Room voice channel","The Hangouts"],
  ["Context & Buttons","Close Thread","End replies to a support thread you opened","Select Close Thread","Support & Advice thread"],
  ["Context & Buttons","Quick Report","Flag a concern privately","Select Quick Report on a supported surface","Supported bot surfaces"],
  ["Context & Buttons","Write an Introduction","Introduce yourself to other members","Open the introduction form","Community"],
  ["Context & Buttons","Quests & Progression","View or claim quest rewards","Refresh or Claim","Community"],
  ["Context & Buttons","Petal Shop","Browse rank cosmetics","Buy or Customize","Community"],
  ["Context & Buttons","Community Bingo","Open your monthly card","Claim when available","Community"],
  ["Context & Buttons","New Ticket","Contact staff privately","Complete the help desk form","Guardian Mail"],
];

const categories = ['All', ...new Set(entries.map(([category]) => category))];

export function CommandDirectory() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = entries.filter((entry) =>
    (category === 'All' || entry[0] === category) &&
    terms.every((term) => entry.join(' ').toLowerCase().includes(term)),
  );

  return (
    <section className="rg-directory">
      <h2>Command &amp; Button Directory</h2>
      <input className="rg-search" type="search" aria-label="Search commands, buttons, or features" placeholder="Search commands, buttons, or features..." value={query} onChange={(event) => setQuery(event.target.value)} />
      <div className="rg-filters" role="group" aria-label="Command categories">
        {categories.map((name) => (
          <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
        ))}
      </div>
      <p role="status">{results.length} actions found</p>
      {results.length > 0 && (
        <div className="rg-table" tabIndex={0} role="region" aria-label="Command and button results">
          <table>
            <thead><tr>
              {['Command / Action', 'What It Does', 'Usage / Options', 'Where'].map((heading) => <th key={heading} scope="col">{heading}</th>)}
            </tr></thead>
            <tbody>
              {results.map(([, action, description, usage, where]) => (
                <tr key={action}>
                  <th scope="row">{action.startsWith('/') ? <code>{action}</code> : action}</th>
                  <td>{description}</td><td>{usage}</td><td>{where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
