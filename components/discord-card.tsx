'use client';

import { useEffect, useId, useRef, useState } from 'react';
import launchers from '@/lib/forum-launchers.json';
import channels from '@/lib/server-channels.json';
import { ChannelLink } from './channel-link';

type Field = { label: string; example?: string; optional?: boolean; multiline?: boolean; choices?: string[]; files?: boolean; maxLength?: number; maxChoices?: number };
type Action = { label: string; title?: string; fields?: Field[]; message?: string; channel?: string; toggles?: string[] };
type Group = { title: string; description?: string; actions: Action[] };

const field = (label: string, example = '', multiline = false, optional = false): Field => ({ label, example, multiline, optional });
const select = (label: string, choices: string[], optional = true): Field => ({ label, choices, optional });
const reply = (label: string, message: string, channel?: string): Action => ({ label, message, channel });
const form = (label: string, title: string, ...fields: Field[]): Action => ({ label, title, fields });
const launcher = (label: string, key: keyof typeof launchers): Action => ({ label, ...launchers[key] });
const ticket = (label: string) => form(label, 'New Help Desk Ticket',
  field('SUBJECT', 'Give this ticket a short name.'),
  { ...field('MESSAGE', 'Tell us what happened or what you need.', true), maxLength: 1000 },
);

const resourceTypes = ['Food', 'Health', 'Legal Aid', 'Financial Aid', 'Housing', 'Crisis'];
const resourceChannel = 'pdx-metro-community-resources';
const limited = (label: string, maxLength: number, example = '', multiline = false, optional = false): Field =>
  ({ ...field(label, example, multiline, optional), maxLength });

const panels = {
  profile: [{
    title: 'Your Profile', description: 'Manage how you show up in Rose City, finish setup, or find a member’s shared profile.',
    actions: [
      reply('View My Profile', 'Shared roles and profile details appear here when your public profile is enabled.'),
      form('Set My Roles', 'Role Categories', select('Category', ['Age', 'Pronouns', 'Identity', 'Interests'], false)),
      form('Quick Setup', 'Quick Setup', select('Start with', ['Age', 'Pronouns', 'Identity', 'Interests'], false)),
      form('Find a Member Profile', 'Find a Member Profile', field('Member', 'Discord username')),
      { label: 'Settings & Privacy', message: 'Public profiles show the categories you choose to share. DM preferences are always shared for consent and safety.', toggles: ['Level-Up Notifications', 'Leaderboard Visibility', 'Public Profile Visibility', 'Appreciation Receiving'], fields: [select('Notification Roles', ['Events', 'Community', 'Games'])] },
    ],
  }],
  community: [{
    title: 'Community', description: 'Introduce yourself, give someone a Rose, or find something to do together.',
    actions: [
      form('Write an Introduction', 'Introduction Builder', field('Introduction', 'Tell the community a little about yourself.', true)),
      form('My Appreciation / Give a Rose', 'Give a Rose', field('Member'), field('Private Note', 'Up to 300 characters', true, true)),
      form('My Story', 'My Story', field('Your story', '', true)),
      reply('Rank and XP', 'Your rank card shows your level and XP. Run /rank to see your live progress.'),
      reply('Leaderboard', 'Browse the server rankings or change your visibility with /leaderboard.'),
      reply('Quests & Progression', 'Your daily and weekly quests, streaks, and available rewards are listed here.'),
      reply('Petal Shop', 'Browse rank cosmetics and use Buy or Customize on an available item.'),
      reply('Community Bingo', 'Open the monthly Bingo card and claim completed lines.'),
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
      ticket('Report a Bug'),
      ticket('Give Feedback'),
      reply('My Active and Recent Tickets', 'Your active and recent tickets and their status appear here.'),
      reply('Crisis Lifelines', 'Open the Staff Help Desk in Discord for the live Crisis Lifelines list.', 'staff-help-desk'),
    ],
  }],
  events: [{
    title: 'Events', description: 'Propose a meetup or pitch a server event to staff. Open the visual calendar, see the full agenda, or download this month’s events.',
    actions: [
      launcher('Propose a Meetup', 'pdx-meetup'),
      form('Pitch a Server Event', 'Pitch a Server Event', field('Event name', 'Rose City game night'), field('Proposed date, time and time zone', 'Friday at 7 PM Pacific', false, true), field('Event idea and support needed', 'Tell staff what you have in mind and what help you need.', true)),
      reply('Visual Monthly Calendar', 'Open the monthly calendar in Discord to browse upcoming events.', 'upcoming-events-calendar'),
      reply('Full Agenda', 'Find dates and times for upcoming events in the live agenda.', 'upcoming-events-calendar'),
      reply('Download .ics', 'Open the Events panel in Discord to download this month’s calendar file.', 'upcoming-events-calendar'),
      reply('Upcoming Events Calendar', 'Open the calendar channel.', 'upcoming-events-calendar'),
      reply('PDX Queer Events Forum', 'Browse upcoming queer events around Portland.', 'pdx-queer-events-forum'),
      reply('PDX Meetup Planning', 'Browse member-organized meetups.', 'pdx-meetup-planning-forum'),
      reply('Monthly Book Club', 'Browse book club nominations and discussion.', 'monthly-book-club'),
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

const tagLimits = [2, 3, 1, 2, 5, 3, 3, 3, 3, 4, 3, 2, 2, 2, 3, 3, 3, 2, 2, 2, 2, 3, 1];
const tagsByLabel = new Map(panels.launchers.flatMap((group) => group.actions).map((action, index) => [action.label, tagLimits[index]]));

const allChannels = channels.flatMap((category) => category.channels);
const panelChannels = {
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
            {group.actions.map((action) => (
              <button type="button" key={action.label} className={action.label === 'Report Someone (High Priority)' ? 'rg-danger' : undefined} aria-expanded={selected === action} aria-controls={previewId} onClick={(event) => { trigger.current = event.currentTarget; setSelected(selected === action ? undefined : action); }}>{action.label}{action.channel && <span aria-hidden="true"> ↗</span>}</button>
            ))}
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
  const tagLimit = action.label === 'Propose a Meetup' ? 2 : tagsByLabel.get(action.label);
  const [submitted, setSubmitted] = useState(false);
  const [fileError, setFileError] = useState(false);
  const destination = action.channel ?? channelName;
  const channel = allChannels.find(({ name }) => name.split('\u2503').at(-1)?.trim() === destination);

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
                  onChange={(event) => event.currentTarget.setCustomValidity(input.maxChoices && event.currentTarget.selectedOptions.length > input.maxChoices ? `Choose up to \${input.maxChoices} tags.` : '')}
                  defaultValue={(input.maxChoices ?? 0) > 1 ? [] : ''}>
                  {(input.maxChoices ?? 0) <= 1 && <option value="">Choose an option</option>}
                  {input.choices.map((choice) => <option key={choice}>{choice}</option>)}
                </select>
              ) : input.files ? (
                <input type="file" multiple onChange={(event) => setFileError(Array.from(event.currentTarget.files ?? []).some((file, index) => index >= 4 || file.size > 10 * 1024 * 1024))} />
              ) : input.multiline ? (
                <textarea rows={3} required={!input.optional} placeholder={input.example} maxLength={input.label === 'Private Note' ? 300 : input.maxLength} />
              ) : <input required={!input.optional} maxLength={input.maxLength} placeholder={input.example} />}
            </label>
          ))}
          {tagLimit && <p className="rg-preview-hint">Forum tags: {action.label === 'Pet Pics' ? 'up to' : 'choose one to'} {tagLimit} from the live Discord forum. {action.label === 'Pet Pics' && 'No tag is needed when none are available.'}</p>}
          {fileError && <p role="alert">Choose up to four attachments of 10 MB each.</p>}
          {action.toggles?.map((label) => <label key={label}><span><input type="checkbox" defaultChecked={label !== 'Public Profile Visibility'} /> {label}</span></label>)}
          <div className="rg-filters"><button type="submit">Submit preview</button><button type="button" onClick={onClose}>Close</button></div>
          {submitted && <p role="status">Preview complete. Use the live Discord panel to send or save your changes.</p>}
        </form>
      )}
      {!action.fields && <button type="button" onClick={onClose}>Close</button>}
    </section>
  );
}
