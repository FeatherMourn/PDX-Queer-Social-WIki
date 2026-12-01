import { defineConfig } from 'vitepress'

const sidebar = [
  {
    "text": "Getting Started",
    "link": "/getting-started",
    "collapsed": false,
    "items": [
      {
        "text": "Welcome Home",
        "link": "/getting-started#welcome"
      },
      {
        "text": "Rules, CAPTCHA & Entryway",
        "link": "/getting-started#verification"
      },
      {
        "text": "Member Hub",
        "link": "/start/member-hub"
      }
    ]
  },
  {
    "text": "Profile, Roles & Privacy",
    "link": "/profile-and-privacy",
    "collapsed": true,
    "items": [
      {
        "text": "Profiles, Roles & Introductions",
        "link": "/profile-and-privacy#roles"
      },
      {
        "text": "Settings, Privacy & After Hours",
        "link": "/profile-and-privacy#privacy"
      },
      {
        "text": "PluralKit Option A",
        "link": "/profile-and-privacy#pluralkit"
      }
    ]
  },
  {
    "text": "Posting in the 28 Forums",
    "link": "/forums",
    "collapsed": true,
    "items": [
      {
        "text": "All 23 Guided Forum Launchers",
        "link": "/forums#launchers"
      },
      {
        "text": "Meetups, Local Spots & Rose Exchange",
        "link": "/forums#local"
      },
      {
        "text": "Support, Advice & Identity Discovery",
        "link": "/forums#support"
      },
      {
        "text": "Creative, Gaming, Outdoors, Pets & Photos",
        "link": "/forums#creative"
      }
    ]
  },
  {
    "text": "PDX Events, Calendar & Rituals",
    "link": "/events-and-rituals",
    "collapsed": true,
    "items": [
      {
        "text": "PDX Events, Calendar & RSVPs",
        "link": "/events-and-rituals#calendar"
      },
      {
        "text": "Meetup Proposals, Event Pitches & Buddies",
        "link": "/events-and-rituals#meetups"
      },
      {
        "text": "Book Club, QOTD, Weekly Digest & Weather",
        "link": "/events-and-rituals#rituals"
      }
    ]
  },
  {
    "text": "PDX Queer Resources & Aid",
    "link": "/pdx-resources",
    "collapsed": true,
    "items": [
      {
        "text": "Find PDX Queer Resources & Mutual Aid",
        "link": "/pdx-resources#search"
      },
      {
        "text": "Suggest a Resource or Flag Outdated Info",
        "link": "/pdx-resources#contribute"
      }
    ]
  },
  {
    "text": "XP, Kudos & Roseboard",
    "link": "/progression-and-kudos",
    "collapsed": true,
    "items": [
      {
        "text": "Portland Pride Rank Cards & Leaderboards",
        "link": "/progression-and-kudos#rank"
      },
      {
        "text": "Appreciation, Kudos & Roseboard",
        "link": "/progression-and-kudos#roses"
      }
    ]
  },
  {
    "text": "Voice Lounges & Accessibility",
    "link": "/voice-and-lounge",
    "collapsed": true,
    "items": [
      {
        "text": "Temporary Voice Rooms & Voice XP",
        "link": "/voice-and-lounge#rooms"
      },
      {
        "text": "Voice Caption, TTS & Rose Lounge",
        "link": "/voice-and-lounge#accessibility"
      }
    ]
  },
  {
    "text": "Cozy Mini-Games & Invites",
    "link": "/mini-games",
    "collapsed": true,
    "items": [
      {
        "text": "Rose Garden & Rose City Companions",
        "link": "/mini-games#garden-pets"
      },
      {
        "text": "Cozy Arcade & Rose City Wrapped",
        "link": "/mini-games#arcade"
      },
      {
        "text": "Personal QR Friend Invites",
        "link": "/mini-games#invites"
      }
    ]
  },
  {
    "text": "Getting Help & Safety",
    "link": "/support-and-safety",
    "collapsed": true,
    "items": [
      {
        "text": "Guardian Mail 3.0",
        "link": "/support-and-safety#guardian-mail"
      },
      {
        "text": "Private Reports, Quick Report & Bugs",
        "link": "/support-and-safety#reporting"
      }
    ]
  },
  {
    "text": "Command & Button Cheat Sheet",
    "link": "/commands",
    "collapsed": true,
    "items": [
      {
        "text": "Slash Commands",
        "link": "/commands#commands"
      },
      {
        "text": "Buttons & Context Menus",
        "link": "/commands#buttons"
      }
    ]
  }
]

const repository = process.env.ROSE_GUIDE_GITHUB_REPOSITORY ?? process.env.GITHUB_REPOSITORY
const branch = process.env.ROSE_GUIDE_EDIT_BRANCH ?? 'main'

export default defineConfig({
  title: 'Rose Guardian Guide',
  description: 'Official Community Tool & Feature Guide for PDX Queer Social (18+)',
  appearance: 'dark',
  base: '/PDX-Queer-Social-WIki/',
  cleanUrls: false,
  head: [['meta', { name: 'color-scheme', content: 'light dark' }]],
  themeConfig: {
    search: { provider: 'local' },
    nav: [
      {
        "text": "Home",
        "link": "/"
      },
      {
        "text": "Start Here",
        "link": "/getting-started"
      },
      {
        "text": "Member Hub",
        "link": "/start/member-hub"
      },
      {
        "text": "28 Forums",
        "link": "/forums"
      },
      {
        "text": "Events & Aid",
        "link": "/events-and-rituals"
      },
      {
        "text": "Cozy Games",
        "link": "/mini-games"
      },
      {
        "text": "Commands",
        "link": "/commands"
      }
    ],
    sidebar,
    outline: { level: [2, 3], label: 'On this page' },
    editLink: repository ? {
      pattern: `https://github.com/${repository}/edit/${branch}/docs/:path`,
      text: 'Suggest a guide edit',
    } : undefined,
    footer: { message: 'Community guide for PDX Queer Social (18+).', copyright: 'Rose Guardian Guide' },
    returnToTopLabel: 'Back to top',
  },
})
