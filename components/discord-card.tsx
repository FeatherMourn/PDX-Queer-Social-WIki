'use client';

import { useEffect, useId, useRef, useState } from 'react';
import launchers from '@/lib/forum-launchers.json';
import channels from '@/lib/server-channels.json';
import { ChannelLink } from './channel-link';

type Field = { label: string; example?: string; optional?: boolean; multiline?: boolean; choices?: string[]; files?: boolean; maxLength?: number; minLength?: number; maxChoices?: number };
type Action = { label: string; title?: string; fields?: Field[]; message?: string; channel?: string; toggles?: [string, string][]; actions?: Action[] };
type Group = { title: string; description?: string; actions: Action[] };

const field = (label: string, example = '', multiline = false, optional = false): Field => ({ label, example, multiline, optional });
const reply = (label: string, message: string, channel?: string): Action => ({ label, message, channel });
const form = (label: string, title: string, ...fields: Field[]): Action => ({ label, title, fields });
const launcher = (label: string, key: keyof typeof launchers): Action => ({ label, ...launchers[key] });
const ticket = (label: string) => form(label, 'New Help Desk Ticket',
  { ...field('SUBJECT', 'Give this ticket a short name.'), maxLength: 100 },
  { ...field('MESSAGE', 'Tell us what happened or what you need.', true), maxLength: 1000 },
);

const resourceTypes = ['Food', 'Health', 'Legal Aid', 'Financial Aid', 'Housing', 'Crisis'];
const resourceChannel = 'pdx-metro-community-resources';
const limited = (label: string, maxLength: number, example = '', multiline = false, optional = false): Field =>
  ({ ...field(label, example, multiline, optional), maxLength });

const panel = (label: string, title: string, message: string, ...actions: Action[]): Action => ({ label, title, message, actions });
const categories = ['Age Group', 'Pronouns', 'Gender Identity', 'Sexuality & Romantic Orientation', 'Attraction & Presentation Preferences', 'DM Preferences', 'Relationship Status', 'Relationship Style', 'Connection Intent', 'Social & Communication Style', 'Gaming & Geekery', 'Movies, Books & Media', 'Creative Interests', 'Music', 'Food, Home & Lifestyle', 'Pets', 'Outdoors, Fitness & Recreation', 'Portland Local Life', 'Event Preferences', 'Broad Area', 'Notification Roles', 'Username Color'];
const roles = panel('Set My Roles', 'My Roles & Profile', 'Review your self-service roles.',
  panel('Edit Categories', 'Role Categories', 'Open a category to edit its roles.',
    ...categories.map((name) => panel(name, name, 'Discord shows your live role choices.',
      reply('Save Changes', 'Saves your selected roles.'), reply('Clear Category', 'Removes selections in this category.')))),
  panel('Reset My Profile', 'Reset My Profile?', 'Removes your current self-service role selections.',
    reply('Confirm Reset', 'Clears your self-service selections.'), reply('Cancel', 'Returns to your profile.')));
const intro = panel('Write an Introduction', 'Introduction Builder', 'Choose an optional prompt to start your draft.',
  ...[['Add About Me', 'About Me'], ['Add Interests', 'Interests'], ["Add What I'm Looking For", 'Looking to Connect For'], ['Add a Conversation Starter', 'Conversation Starter']].map(([label, name]) =>
    form(label, 'Introduction Builder', limited(name, 800, 'Optional', true, true))),
  reply('Include Broad Area', 'Includes your broad area.'), reply('Include Profile Pronouns', 'Includes your pronouns.'),
  panel('Preview', 'Preview Introduction', 'Review your private draft.',
    reply('Publish Introduction', 'Publishes to Introductions.'), reply('Edit', 'Returns to the builder.')));
const appreciation = panel('My Appreciation / Give a Rose', 'Community Appreciation', 'Giving a Rose earns Community XP for both members.',
  panel('New Appreciation', 'New Appreciation', 'Read new appreciation.', reply('Keep This', 'Moves an entry to My Appreciation.'), reply('Remove This', 'Removes the entry from your list.')),
  reply('My Appreciation', 'Read appreciation you kept.'),
  panel('Give Appreciation', 'New Appreciation', 'Choose a member and recognition, then review.',
    form('Add Note', 'Add an Optional Note', limited('NOTE (OPTIONAL)', 300, 'Up to 300 characters.', true, true)),
    reply('Send Appreciation', 'Sends the reviewed Rose.')),
  { label: 'Privacy Settings', toggles: [['Turn Receiving On', 'Turn Receiving Off']] });

const panels = {
  profile: [{
    title: 'Your Profile', description: 'Manage how you show up in Rose City, finish setup, or find a member’s shared profile.',
    actions: [
      panel('View My Profile', 'My Profile', 'Privately previews your profile roles and details.', reply('Previous', 'Shows the previous profile page.'), reply('Next', 'Shows the next profile page.')),
      roles,
      panel('Quick Setup', 'Entryway Checklist', 'Complete Age Group, Pronouns, Gender Identity, DM Preferences, Connection Intent, Notifications, and your introduction. Members past the Entryway get the Quick Setup role wizard.',
        { ...roles, label: 'My Profile and Roles' }, { ...intro, label: 'Introduction Builder' }, reply('Refresh Checklist', 'Rechecks the seven steps.')),
      panel('Find a Member Profile', 'Find a Member Profile', 'Search by server name or username.',
        form('Search for a Member', 'Find a Member Profile', limited('Member name', 50, 'Type part of their server name or username'))),
      { label: 'Settings & Privacy', message: 'Public profiles show the categories you choose to share. DM preferences are always shared for consent and safety.',
        toggles: [['Turn Level-Ups On', 'Turn Level-Ups Off'], ['Show on Leaderboard', 'Hide on Leaderboard'], ['Turn Public Profile On', 'Turn Public Profile Off'], ['Turn Appreciation On', 'Turn Appreciation Off']],
        actions: [panel('Notification Roles', 'Notification Roles', 'Edit your notification subscriptions.', reply('Save Changes', 'Saves your subscriptions.'), reply('Clear Category', 'Clears your notification roles.'))] },
    ],
  }],
  community: [{
    title: 'Community', description: 'Introduce yourself, give someone a Rose, or find something to do together.',
    actions: [
      intro,
      appreciation,
      panel('My Story', 'My Story', 'Shows your generated progression story.', reply('Share to Channel', 'Shares the story card to the current channel.')),
      reply('Rank and XP', 'Your rank card shows your level, XP, and progress to the next level.'),
      reply('Leaderboard', 'Shows ranked members who enabled leaderboard visibility.'),
      panel('Quests & Progression', 'Community Quests', 'Shows daily and weekly objectives and streaks.', reply('Refresh', 'Refreshes progress.'), reply('Claim', 'Claims an available reward.')),
      panel('Petal Shop', 'Petal Shop', 'Shows available items and prices.',
        panel('Customize', 'Customize', 'Edit your rank card.',
          form('Tagline', 'Rank Tagline', limited('Tagline (blank to clear)', 60, '', false, true)),
          form('Color Accent', 'Rank Color Accent', limited('Color #RRGGBB (blank to clear)', 7, '#B56A7A', false, true)),
          reply('Clear Badges', 'Clears your selected badges.'))),
      panel('Community Bingo', 'Community Bingo', 'Shows your monthly 3×3 card.', reply('Refresh', 'Refreshes progress.'), reply('Claim', 'Claims available rewards.')),
      reply('Co-op Rose Garden', 'Open the shared garden to plant or water a Rose.', 'cooperative-rose-garden'),
      reply('Virtual Pets', 'Visit your companion or adopt one with /pet.', 'virtual-pets'),
      reply('Cozy Arcade', 'Find Wordle, Trivia, Rumble, Canvas, and Adventure.', 'cozy-mini-games'),
      reply('Roseboard', 'Browse community highlights.', 'roseboard'),
    ],
  }],
  launchers: [
    { title: 'PDX Local Life and Community', description: 'Plan a meetup, share local tips, or connect with Portland neighbors.', actions: [
      launcher('PDX Meetup Planning', 'pdx-meetup'),
      launcher('PDX Recommendations', 'pdx-spot'),
      launcher('Rose Exchange', 'rose-exchange'),
      launcher('Queer Advocacy', 'queer-advocacy'),
    ] },
    { title: 'Support, Identity and Wellness', description: 'Ask for advice, explore identity, or share wellness resources.', actions: [
      launcher('Support and Advice', 'support'),
      launcher('Identity Discovery / The Grove', 'identity-discovery'),
      launcher('Health and Wellness', 'health-wellness'),
    ] },
    { title: 'Hobbies, Pets and Outdoors', description: 'Share what you make, what you do, and where you go.', actions: [
      launcher('Pet Pics', 'pet-pics'),
      launcher('Art and Projects', 'art-projects'),
      launcher('Cooking and Baking', 'cooking-baking'),
      launcher('Cosplay and Fashion', 'cosplay-fashion'),
      launcher('Fitness and Sports', 'fitness-sports'),
      launcher('Hiking and Gear', 'trail-beta'),
      launcher('Meetup Photos', 'meetup-photos'),
    ] },
    { title: 'Gaming, Media, Books and Server Voice', description: 'Find a group, talk about what you enjoy, or suggest a server improvement.', actions: [
      launcher('Looking for Group', 'lfg-squad'),
      launcher('Video Games', 'video-games'),
      launcher('Tabletop and TTRPG', 'tabletop-ttrpg'),
      launcher('PDX Music', 'pdx-music-scene'),
      launcher('Film and Media', 'film-media'),
      launcher('Musical Favs', 'musical-favs'),
      launcher('The Bookshelf', 'bookshelf'),
      launcher('Book Club', 'book-club'),
      launcher('Server Suggestions', 'suggestions'),
    ] },
  ],
  helpdesk: [{
    title: 'Staff Help Desk', description: 'Choose a private form to contact staff. Reports about another member go to the high-priority queue.',
    actions: [
      ticket('Contact Staff / General Help'),
      ticket('Report Someone (High Priority)'),
      ticket('Access and Verification Help'),
      ticket('Privacy / Takedown'),
      form('Report a Bug', 'Report a RoseGuardian Issue',
        { ...limited('Issue type: Bug, Wording, UX, or Other', 20, 'Bug, Wording, UX, or Other'), minLength: 2 },
        limited('What did you click?', 200, 'My Profile > Privacy & Visibility'),
        limited('What happened?', 1000, '', true),
        limited('What did you expect?', 1000, '', true),
        limited('Error / reference code (optional)', 100, '', false, true)),
      ticket('Give Feedback'),
      reply('My Active and Recent Tickets', 'Your active and recent tickets and their status appear here.'),
      reply('Crisis Lifelines', '988 Suicide & Crisis Lifeline: 988 · Trans Lifeline: 877-565-8860 · The Trevor Project: 866-488-7386 · Multnomah County Crisis Line: 503-988-4888'),
    ],
  }],
  events: [{
    title: 'Events', description: 'Propose a meetup or pitch a server event to staff. Open the visual calendar, see the full agenda, or download this month’s events.',
    actions: [
      launcher('Propose a Meetup', 'pdx-meetup'),
      form('Pitch a Server Event', 'Pitch a Server Event', limited('Event name', 100), limited('Proposed date, time and time zone', 150, '', false, true), limited('Event idea and support needed', 1500, '', true)),
      panel('Visual Monthly Calendar', 'Visual Monthly Calendar', 'Browse the calendar by month.',
        reply('Prev Month', 'Shows the previous month.'), reply('Today', 'Returns to the current month.'),
        reply('Next Month', 'Shows the next month.'), reply('Full Agenda', 'Lists the selected month’s events.'),
        reply('Find a Meetup Buddy', 'Opens meetup buddy options.'), reply('Export .ics', 'Downloads the selected month’s calendar.')),
      reply('Full Agenda', 'Find dates and times for upcoming events in the live agenda.', 'upcoming-events-calendar'),
      reply('Download .ics', 'Open the Events panel in Discord to download this month’s calendar file.', 'upcoming-events-calendar'),
      reply('Upcoming Events Calendar', 'Open the calendar channel.', 'upcoming-events-calendar'),
      reply('PDX Queer Events Forum', 'Browse upcoming queer events around Portland.', 'pdx-queer-events-forum'),
      reply('PDX Meetup Planning', 'Browse member-organized meetups.', 'pdx-meetup-planning-forum'),
      reply('Monthly Book Club', 'Browse book club nominations and discussion.', 'monthly-book-club'),
    ],
  }],
  invite: [{
    title: 'Invite & QR Hub', description: 'Create and manage private Discord invite links and QR codes.',
    actions: [
      reply('1-Use Friend Pass', 'You receive a single-use Discord invite link and downloadable QR code in a private reply. It expires in 24 hours. For verified non-staff members, creation has a 5-minute cooldown and 3, 4, or 5 active slots at Levels 1, 20, and 50.'),
      reply('Meetup Pass', 'You receive a 5-use Discord invite link and downloadable QR code in a private reply. It expires in 7 days. For verified non-staff members, creation has a 5-minute cooldown and 3, 4, or 5 active slots at Levels 1, 20, and 50.'),
      reply('Staff Event QR', 'Staff receive a 25-use Discord invite link and downloadable QR code in a private reply. It expires in 7 days.'),
      panel('My Active Invites / Revoke', 'My Active Invites / Revoke', 'Example: Meetup Pass (invite link) · 3 uses remaining · Expires in 6 days. Revoke applies to this invite. In Discord, your private list shows active links, maximum uses, and expiration times and offers Revoke All My Invites.',
        reply('Revoke', 'Revokes the selected invite. Its link and QR code can no longer be used.')),
      reply('Revoke All My Invites', 'Confirmation: This immediately revokes all active invite links you generated. Discord reports how many were revoked in a private reply.'),
    ],
  }],
  resources: [{
    title: 'PDX Community Resources', description: 'Find LGBTQIA+ affirming and local aid. Search results are private. Staff review suggestions and corrections.',
    actions: [
      ...resourceTypes.map((type) => reply(type, `Your private ${type} directory results appear here.`, resourceChannel)),
      form('Search Directory', 'Search PDX Resources',
        limited('County', 60, 'e.g. Multnomah or Clark/Vancouver', false, true),
        limited('Category', 60, 'e.g. Crisis or Healthcare/Trans Care', false, true),
        limited('Keyword', 100, '', false, true),
      ),
      form('Suggest a Resource', 'Suggest a Resource',
        limited('Resource name', 100), limited('Public website', 400),
        limited('County', 80, 'Multnomah, Washington, Clackamas, Clark/Vancouver, or Regional PDX'),
        limited('Category', 100, 'e.g. Housing, Food, Crisis, or Community Centers'),
        limited('Description and contact details', 700, 'Include what it offers, hours, phone, and eligibility if known.', true, true),
      ),
      form('Flag Outdated Info', 'Flag Outdated Resource Info',
        limited('Resource name', 256, 'Enter the name shown in the directory'),
        limited('What needs updating?', 700, '', true),
      ),
    ],
  }],
} satisfies Record<string, Group[]>;

const allChannels = channels.flatMap((category) => category.channels);
const getChannel = (destination: string) => allChannels.find(({ name }) => name.split('\u2503').at(-1)?.trim() === destination);
const directLinks = new Set(['Co-op Rose Garden', 'Virtual Pets', 'Cozy Arcade', 'Roseboard', 'Upcoming Events Calendar', 'PDX Queer Events Forum', 'PDX Meetup Planning', 'Monthly Book Club']);
const panelChannels = {
  invite: 'invite-a-friend',
  profile: 'your-profile',
  community: 'your-community',
  launchers: 'form-launchers',
  helpdesk: 'staff-help-desk',
  events: 'your-community',
  resources: 'pdx-metro-community-resources',
};

export function DiscordCard({ panelKey }: { panelKey: keyof typeof panels }) {
  return <DiscordPanel key={panelKey} groups={panels[panelKey]} channelName={panelChannels[panelKey]} />;
}

function DiscordPanel({ groups, channelName }: { groups: Group[]; channelName: string }) {
  const [selected, setSelected] = useState<Action>();
  const previewId = useId();
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <section className="rg-discord" aria-label="Rose Guardian panel simulator">
      {groups.map((group) => (
        <div className="rg-discord-group" key={group.title}>
          <div className="rg-discord-author">🛡️ The Rose Guardian <span>APP</span></div>
          <h3>{group.title}</h3>
          {group.description && <p>{group.description}</p>}
          <div className="rg-filters">
            {group.actions.map((action) => {
              const linkedChannel = action.channel && directLinks.has(action.label) ? getChannel(action.channel) : undefined;
              if (linkedChannel) return <ChannelLink key={action.label} id={linkedChannel.id}>{action.label}</ChannelLink>;
              return <button type="button" key={action.label} className={action.label === 'Report Someone (High Priority)' ? 'rg-danger' : undefined} aria-expanded={selected === action} aria-controls={previewId} onClick={(event) => { trigger.current = event.currentTarget; setSelected(selected === action ? undefined : action); }}>{action.label}{action.channel && <span aria-hidden="true"> ↗</span>}</button>;
            })}
          </div>
        </div>
      ))}
      <div id={previewId}>
        {selected && <DiscordPreview key={selected.label} action={selected} channelName={channelName} onClose={() => { setSelected(undefined); trigger.current?.focus(); }} />}
      </div>
    </section>
  );
}

function DiscordPreview({ action, channelName, onClose }: { action: Action; channelName: string; onClose: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  const [next, setNext] = useState<Action>();
  const [toggles, setToggles] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [fileError, setFileError] = useState(false);
  const destination = action.channel ?? channelName;
  const channel = getChannel(destination);

  if (next) return <DiscordPreview key={next.label} action={next} channelName={channelName} onClose={() => { setNext(undefined); requestAnimationFrame(() => heading.current?.focus()); }} />;

  return (
    <section className="rg-preview" aria-label={action.title ?? action.label} onKeyDown={(event) => { if (event.key === 'Escape') onClose(); }}>
      <small>{action.fields && !action.message ? 'Form preview' : 'Only you can see this · Preview'}</small>
      <h4 ref={heading} tabIndex={-1}>{action.title ?? action.label}</h4>
      {action.message && <p>{action.message}</p>}
      {channel && <p><ChannelLink id={channel.id} name={destination} /></p>}
      {action.fields && (
        <form onSubmit={(event) => { event.preventDefault(); if (!fileError) setSubmitted(true); }}>
          {action.fields.map((input) => (
            <label key={input.label}>
              {input.label}{input.optional ? '' : ' *'}
              {input.choices ? (
                <select required={!input.optional} multiple={(input.maxChoices ?? 0) > 1}
                  onChange={(event) => event.currentTarget.setCustomValidity(input.maxChoices && event.currentTarget.selectedOptions.length > input.maxChoices ? `Choose up to ${input.maxChoices} tags.` : '')}
                  defaultValue={(input.maxChoices ?? 0) > 1 ? [] : ''}>
                  {(input.maxChoices ?? 0) <= 1 && <option value="">Choose an option</option>}
                  {input.choices.map((choice) => <option key={choice}>{choice}</option>)}
                </select>
              ) : input.files ? (
                <input type="file" multiple onChange={(event) => setFileError(Array.from(event.currentTarget.files ?? []).some((file, index) => index >= 4 || file.size > 10 * 1024 * 1024))} />
              ) : input.multiline ? (
                <textarea rows={3} required={!input.optional} placeholder={input.example} minLength={input.minLength} maxLength={input.maxLength} />
              ) : <input required={!input.optional} minLength={input.minLength} maxLength={input.maxLength} placeholder={input.example} />}
            </label>
          ))}
          {action.label === 'Pet Pics' && <p className="rg-preview-hint">Discord shows the tag picker when the forum has selectable tags. Choose up to three.</p>}
          {fileError && <p role="alert">Choose up to four attachments of 10 MB each.</p>}
          <div className="rg-filters"><button type="submit">Submit</button><button type="button" onClick={onClose}>Close</button></div>
          {submitted && <p role="status">Preview complete. Use the live Discord panel to send or save your changes.</p>}
        </form>
      )}
      {!action.fields && <div className="rg-filters">
        {action.actions?.map((child) => <button type="button" key={child.label} onClick={() => setNext(child)}>{child.label}</button>)}
        {action.toggles?.map(([on, off]) => (
          <button type="button" key={on} aria-pressed={!!toggles[on]} onClick={() => setToggles({ ...toggles, [on]: !toggles[on] })}>{toggles[on] ? off : on}</button>
        ))}
        <button type="button" onClick={onClose}>Close</button>
      </div>}
    </section>
  );
}
