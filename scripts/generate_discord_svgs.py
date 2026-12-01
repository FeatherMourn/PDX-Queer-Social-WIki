from pathlib import Path
from xml.sax.saxutils import escape
import unicodedata
import xml.etree.ElementTree as ET

OUTPUT = Path(__file__).resolve().parents[1] / "docs/public/images"
PANEL, MODAL, INPUT = "#2b2d31", "#313338", "#1e1f22"
ACCENT, PRIMARY, DANGER, LINK = "#e11d48", "#5865f2", "#da373c", "#4e5058"
WHITE, MUTED = "#f2f3f5", "#c5c7cd"


def width(value, size):
    return sum(
        .34 if char in " ilI.,'!:|" else
        .96 if char in "MW@%&↗" or unicodedata.east_asian_width(char) in "WF" else
        .74 if char.isupper() else .64
        for char in value
    ) * size


class Diagram:
    def __init__(self, name, title, w, h):
        self.name = name
        self.w = w
        self.h = h
        self.parts = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title" font-family="Segoe UI, system-ui, sans-serif">',
            f'<title id="title">{escape(title)}</title>',
        ]
        self.box(0, 0, w, h, INPUT, 12)

    def box(self, x, y, w, h, color, radius=0):
        assert 0 <= x <= self.w - w and 0 <= y <= self.h - h, (self.name, x, y, w, h)
        self.parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{color}"/>')

    def label(self, x, y, value, limit, size=15, weight=400, color=WHITE):
        assert width(value, size) <= limit and x + limit <= self.w, (self.name, value, limit)
        assert size <= y <= self.h - size / 3, (self.name, value, y)
        self.parts.append(f'<text x="{x}" y="{y}" fill="{color}" font-size="{size}" font-weight="{weight}">{escape(value)}</text>')

    def lines(self, x, y, value, limit, size=15, color=MUTED):
        line = ""
        for word in value.split():
            candidate = f"{line} {word}".strip()
            if line and width(candidate, size) > limit:
                self.label(x, y, line, limit, size, color=color)
                y += size + 6
                line = word
            else:
                line = candidate
        if line:
            self.label(x, y, line, limit, size, color=color)
            y += size + 6
        return y

    def button(self, x, y, label, color=PRIMARY):
        w = max(74, round(width(label, 14) + 30))
        self.box(x, y, w, 36, color, 5)
        self.label(x + 14, y + 23, label, w - 27, 14, 650, "#ffffff")
        return w

    def panel(self, x, y, w, h, title, subtitle="", channel=""):
        self.box(x, y, w, h, PANEL, 10)
        self.box(x, y + 8, 4, h - 16, ACCENT, 2)
        left = x + 24
        if channel:
            self.label(left, y + 28, channel, w - 48, 13, 600, MUTED)
        baseline = y + (62 if channel else 37)
        self.label(left, baseline, title, w - 48, 25, 700)
        if subtitle:
            baseline = self.lines(left, baseline + 27, subtitle, w - 48) - 21
        self.box(left, baseline + 16, w - 48, 1, LINK)
        return baseline + 29

    def rows(self, x, y, w, rows):
        for row in rows:
            left = x
            for item in row:
                label, color = item if isinstance(item, tuple) else (item, PRIMARY)
                left += self.button(left, y, label, color) + 8
            assert left - 8 <= x + w, (self.name, row, left, x + w)
            y += 45
        return y

    def modal(self, x, y, w, h, title, fields, note=""):
        self.box(x, y, w, h, MODAL, 10)
        left = x + 24
        self.label(left, y + 39, title, w - 78, 23, 700)
        self.label(x + w - 38, y + 36, "×", 18, 18, 600, MUTED)
        top = y + 65
        for label, placeholder, height in fields:
            self.label(left, top + 13, label, w - 48, 13, 700)
            self.box(left, top + 22, w - 48, height, INPUT, 5)
            end = self.lines(left + 12, top + 44, placeholder, w - 72, 14)
            assert end - 13 <= top + 22 + height, (self.name, label)
            top += height + 38
        footer = y + h - 64
        if note:
            top = self.lines(left, top + 8, note, w - 48, 14)
        assert top <= footer, (self.name, top, footer)
        self.box(x, footer, w, 64, PANEL, 10)
        self.box(x, footer, w, 10, PANEL)
        self.label(x + w - 168, footer + 37, "Cancel", 65, 14, 650)
        self.button(x + w - 104, footer + 14, "Submit")

    def save(self):
        path = OUTPUT / f"{self.name}.svg"
        path.write_text("\n".join([*self.parts, "</svg>", ""]), encoding="utf-8", newline="\n")
        return path


def links(*labels):
    return [(f"{label} ↗", LINK) for label in labels]


def generate():
    d = Diagram("panel-your-profile", "Your Profile", 760, 248)
    top = d.panel(12, 12, 736, 224, "# Your Profile",
                  "Manage how you show up in Rose City, finish setup, or find a member’s shared profile.", "#your-profile")
    d.rows(36, top, 688, [
        ["View My Profile", "Set My Roles", "Quick Setup"],
        ["Find a Member Profile", "Settings & Privacy"],
    ])
    yield d.save()

    d = Diagram("panel-settings-privacy", "Settings and Privacy", 690, 448)
    top = d.panel(12, 12, 666, 424, "Settings and Privacy", channel="Only you can see this")
    for label, status, action in [
        ("Notification Roles", "0 selected", "Notification Roles"),
        ("Level-Up Notifications", "On", "Turn Level-Ups Off"),
        ("Leaderboard Visibility", "Shown", "Hide on Leaderboard"),
        ("Public Profile Visibility", "Off", "Turn Public Profile On"),
        ("Appreciation Receiving", "On", "Turn Appreciation Off"),
    ]:
        d.label(36, top + 15, label, 295, 16, 650)
        d.label(36, top + 34, status, 295, 13, color=MUTED)
        d.button(420, top, action)
        top += 53
    d.lines(36, top + 8, "Public profiles show categories you’ve chosen to share. DM preferences are always shared for consent and safety.", 618, 14)
    yield d.save()

    d = Diagram("panel-your-community", "Community", 848, 286)
    top = d.panel(12, 12, 824, 262, "# Community",
                  "Introduce yourself, give someone a rose, or find something to do together.", "#your-community")
    d.rows(36, top, 776, [
        ["Write an Introduction", "My Appreciation / Give a Rose", "My Story"],
        ["Rank and XP", "Leaderboard", "Quests & Progression", "Petal Shop", "Community Bingo"],
        links("Co-op Rose Garden", "Virtual Pets", "Cozy Arcade", "Roseboard"),
    ])
    yield d.save()

    d = Diagram("panel-form-launchers", "Form Launchers", 744, 914)
    d.label(14, 29, "#form-launchers", 625, 14, 650, MUTED)
    categories = [
        ("PDX Local Life and Community", "Plan a meetup, share local tips, or connect with Portland neighbors.", [
            ["PDX Meetup Planning", "PDX Recommendations"], ["Rose Exchange", "Queer Advocacy"]]),
        ("Support, Identity and Wellness", "Ask for advice, explore identity, or share wellness resources.", [
            ["Support and Advice", "Identity Discovery / The Grove", "Health and Wellness"]]),
        ("Hobbies, Pets and Outdoors", "Share what you make, what you do, and where you go.", [
            ["Pet Pics", "Art and Projects", "Cooking and Baking"], ["Cosplay and Fashion", "Fitness and Sports"],
            ["Hiking and Gear", "Meetup Photos"]]),
        ("Gaming, Media, Books and Server Voice", "Find a group, talk about what you enjoy, or suggest a server improvement.", [
            ["Looking for Group", "Video Games", "Tabletop and TTRPG"], ["PDX Music", "Film and Media", "Musical Favs"],
            ["The Bookshelf", "Book Club", "Server Suggestions"]]),
    ]
    y = 43
    for title, subtitle, rows in categories:
        h = 104 + 45 * len(rows)
        top = d.panel(12, y, 720, h, title, subtitle)
        d.rows(36, top, 672, rows)
        y += h + 12
    yield d.save()

    for name, title, fields, note, height in [
        ("meetup", "Plan a PDX Meetup", [
            ("ACTIVITY TITLE *", "Sketching at Laurelhurst Park", 42),
            ("LOCATION, ACCESS, AND WHEN *", "SE 39th & Stark, bus 15 | Saturday at 2 PM Pacific or PENDING", 60),
            ("COST WITH OPTIONAL SEAT CAP *", "Free or Free | 12", 42),
        ], "Select up to 2 tags and attach up to 4 photos.", 434),
        ("support", "Support and Advice Post", [
            ("POST TITLE *", "Work burnout – just need to vent", 42),
            ("WHAT IS ON YOUR MIND? *", "Share as much or as little as feels safe. Use Discord spoilers for heavy details.", 80),
            ("HOW TO SUPPORT YOU AND CONTENT NOTES *", "Please just listen | Optional notes: grief, no tough love", 64),
        ], "For urgent help, use Crisis Lifelines. The original poster can use Close Thread at any time.", 498),
        ("exchange", "Create an Exchange Listing", [
            ("ITEM *", "Oak side table from a Montavilla move", 42),
            ("PRICE AND NEIGHBORHOOD *", "$20 | Montavilla, near SE Stark", 42),
            ("DESCRIPTION *", "Light wear, fits on the 15 bus", 78),
        ], "Attach photos directly in the form.", 452),
    ]:
        d = Diagram(f"modal-forum-{name}", title, 544, height + 24)
        d.modal(12, 12, 520, height, title, fields, note)
        yield d.save()

    d = Diagram("panel-events", "Events and Pitch a Server Event", 1084, 448)
    top = d.panel(12, 12, 564, 305, "# Events",
                  "Propose a meetup or pitch a server event to staff. Open the visual calendar, see the full agenda, or download this month’s events.")
    d.rows(36, top, 516, [
        ["Propose a Meetup", "Pitch a Server Event"],
        ["Visual Monthly Calendar", "Full Agenda", "Download .ics"],
        links("Upcoming Events Calendar", "PDX Queer Events Forum"),
        links("PDX Meetup Planning", "Monthly Book Club"),
    ])
    d.modal(590, 12, 482, 424, "Pitch a Server Event", [
        ("Event name *", "Rose City game night", 42),
        ("Proposed date, time and time zone", "Friday at 7 PM Pacific", 42),
        ("Event idea and support needed *", "Tell staff what you have in mind and what help you need.", 78),
    ])
    yield d.save()

    d = Diagram("panel-resources", "PDX Community Resources", 716, 335)
    top = d.panel(12, 12, 692, 311, "# PDX Community Resources",
                  "Find LGBTQIA+ affirming and local aid. Search results are private. Staff review suggestions and corrections.")
    d.label(36, top + 19, "Multnomah  ·  Washington  ·  Clackamas  ·  Clark", 644, 15, 600, MUTED)
    d.rows(36, top + 34, 644, [
        ["Food", "Health", "Legal Aid"], ["Financial Aid", "Housing", "Crisis"],
        ["Search Directory", "Suggest a Resource", "Flag Outdated Info"],
    ])
    yield d.save()

    d = Diagram("panel-help-desk-and-modal", "Staff Help Desk and New Help Desk Ticket", 1126, 412)
    top = d.panel(12, 12, 606, 388, "# Staff Help Desk",
                  "Choose a private form to contact staff. Reports about another member go to the high-priority queue.", "#staff-help-desk")
    d.rows(36, top, 558, [
        ["Contact Staff / General Help", ("Report Someone (High Priority)", DANGER)],
        ["Access and Verification Help", "Privacy / Takedown"],
        ["Report a Bug", "Give Feedback"],
        ["My Active and Recent Tickets", "Crisis Lifelines"],
    ])
    d.modal(632, 12, 482, 388, "New Help Desk Ticket", [
        ("SUBJECT *", "What do you need help with?", 42),
        ("MESSAGE *", "Describe what happened and what you need from staff.", 111),
    ])
    yield d.save()


if __name__ == "__main__":
    OUTPUT.mkdir(parents=True, exist_ok=True)
    files = list(generate())
    assert len(files) == len(set(files)) == 10
    for file in files:
        root = ET.parse(file).getroot()
        size = file.stat().st_size
        assert root.tag == "{http://www.w3.org/2000/svg}svg" and root.get("viewBox") and size > 0
        print(f"{file}  {size} bytes")
