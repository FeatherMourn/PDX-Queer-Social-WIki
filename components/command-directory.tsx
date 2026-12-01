'use client';

import { useState } from 'react';

type Audience = 'Member' | 'Staff' | 'Owner';
type Entry = [category: string, action: string, description: string, usage: string, where: string, audience?: Audience];

const entries: Entry[] = [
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
  ["Games","/pet adopt","Adopt a Rose City Companion","/pet adopt species name","Virtual Pets"],
  ["Games","/pet status","Check your companion’s status","/pet status","Virtual Pets"],
  ["Games","/pet care","Care for your companion","/pet care action","Virtual Pets"],
  ["Games","/pet visit","Visit a friend’s companion","/pet visit friend","Virtual Pets"],
  ["Games","/pet shop","Browse or use pet cosmetics","/pet shop action [cosmetic]","Virtual Pets"],
  ["Games","/garden","Open the shared garden","/garden","Co-op Rose Garden"],
  ["Games","/wordle","Play the daily puzzle privately","/wordle","Cozy Arcade"],
  ["Games","/trivia","Post a trivia question","/trivia","Cozy Arcade"],
  ["Games","/rumble","Open a Rumble lobby","/rumble","Cozy Arcade"],
  ["Games","/canvas view","View the shared canvas","/canvas view","Cozy Arcade"],
  ["Games","/canvas place","Place one pixel","/canvas place x y color (coordinates 0–31)","Cozy Arcade"],
  ["Games","/adventure view","Read the current chapter","/adventure view","Cozy Arcade"],
  ["Games","/adventure vote","Vote on what happens next","/adventure vote choice (1–3)","Cozy Arcade"],
  ["Games","/adventure advance","Advance to the next chapter","/adventure advance","Cozy Arcade","Staff"],
  ["Progression","/wrapped","Review your year privately","/wrapped [year]","Slash picker"],
  ["Support","/report","Open a private report where configured","/report","Staff Help Desk"],
  ["Support","/bug","Report a bot issue","/bug","Staff Help Desk"],
  ["Context Menus","Give a Rose","Thank a message author","Message menu → Apps → Give a Rose","Any eligible message"],
  ["Context Menus","Ban & Document","Open the ban documentation form","User or message menu → Apps → Ban & Document","Discord context menu","Staff"],
  ["Context Menus","Reverse Search Avatar","Open the avatar lookup","User menu → Apps → Reverse Search Avatar","Discord context menu","Staff"],
  ["Context & Buttons","Create a Room","Open a temporary voice channel","Join the Create a Room voice channel","The Hangouts"],
  ["Context & Buttons","Close Thread","End replies to a support thread you opened","Select Close Thread","Support & Advice thread"],
  ["Context & Buttons","Quick Report","Flag a concern privately","Select Quick Report on a supported surface","Supported bot surfaces"],
  ["Context & Buttons","New Ticket","Contact staff privately","Complete the help desk form","Guardian Mail"],
  ["Moderation","/quarantine","Remove and save a member’s assignable roles","/quarantine member reason","Slash picker","Staff"],
  ["Moderation","/unquarantine","Restore a quarantined member’s saved roles","/unquarantine member reason","Slash picker","Staff"],
  ["Moderation","/warn","Issue a warning and record a strike","/warn member reason","Slash picker","Staff"],
  ["Moderation","/timeout","Time out a member","/timeout member minutes reason","Slash picker","Staff"],
  ["Moderation","/kick","Remove a member from the server","/kick member reason","Slash picker","Staff"],
  ["Moderation","/ban","Ban a member from the server","/ban member reason","Slash picker","Staff"],
  ["Moderation","/strikes","View a member’s strike history","/strikes member","Slash picker","Staff"],
  ["Moderation","/qotd review","Review or approve community question suggestions","/qotd review (0 to list, or suggestion ID to approve)","Slash picker","Staff"],
  ["Guardian Mail","/ticket","Open or manage a private ticket","Choose a subcommand such as open, reply, priority, note, or close","Staff Help Desk","Staff"],
  ["Guardian Mail","/snippet","Manage or send saved replies","Choose list, add, delete, or send","Staff Help Desk","Staff"],
  ["Operations","/admin","Open the owner dashboard","/admin","Slash picker","Owner"],
  ["Operations","/setup","Open guided owner setup","/setup","Slash picker","Owner"],
  ["Operations","/roles","Open interactive role picker menus","/roles","Slash picker","Owner"],
  ["Operations","/xp","Adjust or reset XP and levels","Choose add, add-levels, remove, reset, or reset-server","Slash picker","Owner"],
  ["Operations","/ping","Check whether the bot is online","/ping","Slash picker","Owner"],
  ["Operations","/status","Check launch readiness","/status","Slash picker","Owner"],
  ["Operations","/server-audit","Export a private server audit","/server-audit","Slash picker","Owner"],
  ["Operations","/panic","Manage emergency server lockdown","/panic engage or /panic release","Slash picker","Owner"],
  ["Operations","/tester","Open or manage tester mode","/tester [action] (open, status, on, off). Requires the tester role or owner access.","Slash picker"],
];

const hubButtons: [where: string, actions: [label: string, description: string][]][] = [
  ['Member Hub via /hub', [
    ['Write an Introduction', 'Open the introduction form'],
    ['My Profile', 'Customize your profile and preferences'],
    ['Events & Meetups', 'Find official events and member meetups'],
    ['Explore', 'Find your way around the server'],
    ['My Rank', 'See your community activity and XP'],
    ['Help Desk', 'Contact staff privately'],
    ['Open Member Hub', 'Jump to the Member Hub in Discord'],
    ['Member Hub', 'Return to the main Member Hub menu'],
    ['Close', 'Close the current panel'],
  ]],
  ['Your Profile', [
    ['View My Profile', 'Preview your shared profile'],
    ['Set My Roles', 'Choose your roles by category'],
    ['Quick Setup', 'Walk through optional profile setup'],
    ['Find a Member Profile', 'Search for a shared member profile'],
    ['Settings & Privacy', 'Manage visibility, notifications, and appreciation'],
  ]],
  ['Your Community', [
    ['Write an Introduction', 'Open the introduction form'],
    ['My Appreciation / Give a Rose', 'Open appreciation or thank another member'],
    ['My Story', 'Write or update your story'],
    ['Rank and XP', 'Open your rank card'],
    ['Leaderboard', 'Browse server rankings'],
    ['Quests & Progression', 'View goals and claim rewards'],
    ['Petal Shop', 'Browse rank cosmetics'],
    ['Community Bingo', 'Open your monthly card'],
    ['Co-op Rose Garden', 'Open the shared garden'],
    ['Virtual Pets', 'Visit the virtual pets channel'],
    ['Cozy Arcade', 'Find community mini-games'],
    ['Roseboard', 'Browse community highlights'],
  ]],
  ['Staff Help Desk', [
    ['Contact Staff / General Help', 'Open a private help ticket'],
    ['Report Someone (High Priority)', 'Report a concern privately'],
    ['Access and Verification Help', 'Request help getting access'],
    ['Privacy / Takedown', 'Submit a privacy or takedown request'],
    ['Report a Bug', 'Report an issue with the bot'],
    ['Give Feedback', 'Send feedback to staff'],
    ['My Active and Recent Tickets', 'Check the status of your tickets'],
    ['Crisis Lifelines', 'Open the server’s crisis resources'],
    ['Current Tickets', 'View and reply to active tickets'],
    ['Recent Tickets', 'View recently closed tickets'],
    ['Reopen This Ticket', 'Reopen a recent ticket'],
  ]],
  ['Events', [
    ['Propose a Meetup', 'Start a member-organized meetup post'],
    ['Pitch a Server Event', 'Send an event idea to staff'],
    ['Visual Monthly Calendar', 'Browse upcoming events by date'],
    ['Full Agenda', 'See the upcoming event schedule'],
    ['Download .ics', 'Download the monthly calendar'],
    ['Upcoming Events Calendar', 'Open the calendar channel'],
    ['PDX Queer Events Forum', 'Browse upcoming local events'],
    ['PDX Meetup Planning', 'Browse member-organized meetups'],
    ['Monthly Book Club', 'Browse book club nominations and discussion'],
  ]],
  ['Form Launchers', [
    ...[
      'PDX Meetup Planning', 'PDX Recommendations', 'Rose Exchange', 'Queer Advocacy',
      'Support and Advice', 'Identity Discovery / The Grove', 'Health and Wellness',
      'Pet Pics', 'Art and Projects', 'Cooking and Baking', 'Cosplay and Fashion',
      'Fitness and Sports', 'Hiking and Gear', 'Meetup Photos', 'Looking for Group',
      'Video Games', 'Tabletop and TTRPG', 'PDX Music', 'Film and Media', 'Musical Favs',
      'The Bookshelf', 'Book Club', 'Server Suggestions',
    ].map((label): [string, string] => [label, 'Open a guided forum post form']),
  ]],
  ['PDX Community Resources', [
    ['Search Directory', 'Search for local resources privately'],
    ['Suggest a Resource', 'Send a resource suggestion for staff review'],
    ['Flag Outdated Info', 'Report a stale resource listing'],
  ]],
];

for (const [where, actions] of hubButtons) {
  for (const [label, description] of actions) {
    entries.push(['Member Hub', label, description, `Select ${label}`, where]);
  }
}

const categories = ['All', ...new Set(entries.map(([category]) => category))];

export function CommandDirectory() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = entries.filter((entry) =>
    (category === 'All' || entry[0] === category) &&
    terms.every((term) => `${entry.join(' ')} ${entry[5] ?? 'Member'}`.toLowerCase().includes(term)),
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
              {['Command / Action', 'Audience', 'What It Does', 'Usage / Options', 'Where'].map((heading) => <th key={heading} scope="col">{heading}</th>)}
            </tr></thead>
            <tbody>
              {results.map(([, action, description, usage, where, audience = 'Member']) => (
                <tr key={`${where}-${action}`}>
                  <th scope="row">{action.startsWith('/') ? <code>{action}</code> : action}</th>
                  <td><span className="rg-audience" data-audience={audience}>{audience}</span></td>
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
