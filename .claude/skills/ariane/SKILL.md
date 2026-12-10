---
name: ariane
description: "In this project ('me'), anything touching Ichai's world goes through Ariane, never through a key left on the side. Open here: his mail (read, search, send, reply, archive, unsubscribe); his calendar and tasks (see, create, move, answer an invitation); WhatsApp (read a conversation, search, send a message, a photo, a voice note); his contacts (search, create, correct); his Drive files (list, read, upload, share, write a document); notifying him on Telegram; his Ariane apps (Tube, Documents, Atlas, YouTube); his banks; hosting this project (put it online, rebuild, start, stop, its domains, its logs) and the sandbox (make a page public). USE IT as soon as a request needs one of those — 'check my mail', 'send him an email', 'what do I have this week', 'put that on Thursday', 'send him a message', 'what did he say', 'what is his number', 'put that on Drive', 'find that document', 'let me know when it is done', 'download that video', 'file that document', 'how much is left', 'deploy', 'rebuild the container', 'restart the app', 'add a domain', 'make the page public' — and whenever the information asked for might be there. The exact list of verbs is asked of Ariane (the `ariane` command); it is not written here. 'Note that' and 'remind me' go to `ariane agents.commitment_add` (Ariane's commitments, since 21/10/2026), never to a file; a note with a time is reminded at that time, on Telegram and on his phone."
---

# Ariane, from this project

This project has an Ariane access. One command, available from any directory of the project.

## First: ask what is possible

```bash
ariane                 # what is open here, by family, with what each one is for
ariane whatsapp        # that family's GUIDE: every verb explained, examples, what to watch
ariane search send     # verbs matching those words
ariane <verb>          # what THAT verb expects: its parameters, which ones are required
ariane me              # the project recognised, its families, whether it may act
```

**Always run `ariane` before assuming.** The list comes from Ariane on every call: it grows when
Ichai adds a capability, and it is not the same from one project to the next. A verb marked `!`
acts on the world (it leaves and does not come back); the others only read.

**Read the family's guide before using it.** `ariane <family>` opens with a guide written for
sessions: what each verb is for, examples Ariane has checked against the real parameters, and the
traps (which account answers, how a file is sent, what cannot be undone). It is kept true: a verb
cannot change without its guide being reread.

**Waiting for something? Never a polling loop.** To know when a message, a mail, an invitation, a
review arrives, Ariane tells you — one line per event, as a background monitor:

```bash
ariane watch fact:whatsapp.message --subject 163011222311025@lid
```

A loop that re-reads every thirty seconds costs for nothing, learns late, and dies in silence when
it has a bug (24/09/2026: a voice note from a client was missed that way). Each family's guide says
what can be watched.

**Drill down, do not unfold everything.** `ariane all` exists but prints two hundred lines: on a
well-opened project that burns six thousand tokens to find a single verb. `ariane <family>` and
`ariane search <words>` cost twenty times less.

## Then: do

```bash
ariane <verb> '<parameters as JSON>'
```

For example:

```bash
ariane gmail.search '{"query":"invoice","limit":10}'
ariane calendar.events '{"from":"2026-09-18","to":"2026-09-25"}'
ariane whatsapp.send '{"to":"...","text":"..."}'
ariane telegram.notify '{"title":"Done","body":"the report is ready"}'
```

A WhatsApp answer goes to the message it answers: quoted (`quoted`) when that message is not the
last of the conversation, or a reaction under its bubble (`whatsapp.react`, an emoji, not a
message) when a sentence would add nothing. `ariane whatsapp` shows both.

**A bare verb does not run: it describes itself.** `ariane whatsapp.send` returns its parameters and
says which are required, without sending anything. Always start there — guessing the shape by
calling with empty parameters sends out for real whatever acts on the world.

**Images, voices, music, video: `ai.ask`** (the `ai` family). Never an API key of your own — kie.ai
and the other engines live in Ariane. It is a long request: the command waits, then saves every
file it produced in the current directory and prints their paths under `saved`. Interrupted,
`ariane wait <id>` picks it up again; `ariane cancel <id>` withdraws it.

```bash
ariane ai.ask '{"task":"image","prompt":"a red apple on a white table"}'
```

On Windows, JSON does not survive the `ariane.cmd` shim: pass parameters with `--arg` instead
(`ariane ai.ask --arg task image --arg prompt "a red apple"`; a value takes the type the verb
expects, so `--arg limit 8` is a number), or pipe the JSON on stdin
(`Get-Content params.json | ariane ai.ask -`). A verb without parameters, in every shell:
`ariane pc.screenshot --run`.

## When something is wrong or missing: tell Ichai, first

Reading a message, refreshing a conversation or any other simple thing must take ONE `ariane`
command. When it takes more (verbs chained, a script, a workaround), when a verb fails or answers
wrong, or when an access is missing, file it **first, before any workaround** (Ichai, 26/10/2026):
say exactly what you were trying to do, the commands you ran and what they returned.

```bash
ariane requests                                              # what is already asked, still open
ariane request broken "whatsapp.send times out" --why "the exact error, what you were doing"
ariane request access whatsapp act --why "why"                # this project lacks an app: read or act
ariane request access gmail read --verbs gmail.search          # only these verbs of that app
ariane request tool "one verb to list Drive folders" --why "drive.files then jq on parents: 3 commands for one list"
ariane request tool "..." --join 12                          # same thing as request 12: add to it
```

Three kinds: **broken** (something in Ariane fails), **access** (this project lacks an app: name it,
`read` or `act`, and `--verbs` when the whole app is more than needed — a free sentence is refused;
Ichai accepts or refuses it in one tap, this conversation is told, the token does not change, and
a refused one never comes back), **tool** (a simple thing took more than one command and Ariane should do it in one). **Read
`ariane requests` first**: if one already says the same thing, `--join` it — the count tells Ichai
how many projects hit it. Ichai reads them with the Ariane session and says yes or no; nothing is
built without his yes, so once it is filed, carry on with what works and do not wait. If Ariane itself does
not answer, the request is kept on the machine and read all the same.

## What gets refused, and what it means

- **"... is not open to <project>"** — this project does not have that family, or the verb acts and
  this project may only read. Do not work around it: `ariane request access <app> read|act`, and tell Ichai
  in one line.
- **"... is not authorised yet: Ichai must grant it to Agents in Settings"** — the project has the
  family, but that verb acts on the world and Ichai has not opened it yet. Tell him and stop there;
  there is nothing to find in the source.
- **"the session door is not installed"** — Ariane is up but the access service is not.

## What not to do

- **Do not go around Ariane** for what it can do: no Google key on the side, no direct call to a
  WhatsApp bridge, no Telegram token written into a script. That is exactly what Ariane replaces,
  and whatever goes elsewhere shows up nowhere.
- **Do not make a model speak through Ariane**: a session has its own subscription. Paid verbs do
  not pass the door, and that is deliberate.
- **Never write the token into a repository**: it lives in `/etc/ariane/agents/<project>`, readable
  by root only.
