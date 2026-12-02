<h1 align="center">Duck Meeting <img src="docs/images/duck-meeting-icon.svg" alt="Duck Meeting logo" width="36" height="36"></h1>

<p align="center"><strong>Record meetings. Let your Agent take notes.</strong><br>
Paste a meeting link. Follow the conversation. Leave with decisions, action items, and an email draft.</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/static/v1?label=license&amp;message=MIT&amp;color=3b82f6&amp;style=flat" alt="MIT license"></a> <a href="https://github.com/jaylooloomi/i-want-to-duck-meeting/releases/latest"><img src="https://img.shields.io/github/v/release/jaylooloomi/i-want-to-duck-meeting?style=flat&amp;color=8b87de" alt="Latest GitHub release"></a><br>
  <a href="#install"><img src="https://img.shields.io/static/v1?label=platform&amp;message=Windows%2010/11%20x64&amp;color=64748b&amp;style=flat" alt="Windows 10/11 x64"></a><br>
  <a href="docs/AGENT_ARCHITECTURE.md"><img src="https://img.shields.io/static/v1?label=Agent&amp;message=Codex%20%2B%20Claude%20Code&amp;color=487fa8&amp;style=flat" alt="Codex and Claude Code"></a><br>
  <a href="#use-cases"><img src="https://img.shields.io/static/v1?label=UI&amp;message=%E7%B9%81%E4%B8%AD%20/%20EN%20/%20%E6%97%A5%E6%9C%AC%E8%AA%9E%20/%20%ED%95%9C%EA%B5%AD%EC%96%B4&amp;color=637e64&amp;style=flat" alt="Interface languages: 繁體中文, English, 日本語, 한국어"></a> <a href="https://github.com/jaylooloomi/i-want-to-duck-meeting/actions/workflows/windows-installer.yml"><img src="https://img.shields.io/static/v1?label=CI&amp;message=view%20runs&amp;color=64748b&amp;style=flat" alt="Windows installer workflow"></a>
</p>

<p align="center"><a href="https://github.com/jaylooloomi/i-want-to-duck-meeting/releases/latest">Download for Windows x64</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p align="center"><a href="#use-cases"><img src="https://img.shields.io/static/v1?label=LOCAL%20CAPTURE&amp;message=AGENT%20NOTES&amp;labelColor=143e39&amp;color=087b68&amp;style=for-the-badge" alt="LOCAL CAPTURE · AGENT NOTES"></a></p>

<p align="center"><img src="docs/images/v0.3.11/workspace-en.png" width="900" alt="Duck Meeting workspace with transcript and meeting notes"><br>
<sub>Windows app screenshot · v0.3.11 · fictional meeting data</sub></p>

## Use cases

| Situation | What to do | What you get |
| --- | --- | --- |
| Google Meet or Teams call | Tell your Agent `Record this meeting <URL>` | A dedicated meeting window and a local recording workspace. |
| A fast or multilingual discussion | Read the original transcript alongside a translation | Speaker labels, timestamps, and important moments you can star. |
| In-person meeting | Open **New recording** and select the microphone source | A local recording and transcript, subject to the selected recognizer. |
| Need to verify a decision | Select a linked source or a transcript timestamp | The original wording, or playback when an audio file is available. |
| Follow-up after the meeting | Ask your Agent to summarize | A summary, decisions, tasks, owners, due dates, and an editable email draft. Missing information stays unspecified. |

## Install

**Requires:** Windows 10/11 x64 · Google Chrome · a local Codex or Claude Code installation. Claude Code integration requires the `claude` CLI. The installer prepares the local audio environment; first-time setup needs a network connection.

**1. Download and install**

Open [the latest GitHub Release](https://github.com/jaylooloomi/i-want-to-duck-meeting/releases/latest), download the Windows installer, and select the Agent integration you use.

**2. Open a new Agent chat**

| Agent | Installer option | After installation |
| --- | --- | --- |
| Codex | Codex skill | Start a new chat so the installed `openmeeting` skill is available. |
| Claude Code | Claude Code plugin | Reload plugins or restart Claude Code. |

**3. Paste your meeting link**

```text
Record this meeting <your Google Meet or Teams link>
```

Sign in, select your account, or wait for host admission when required. Keep the dedicated window open so the program can continue. In v0.3.11, Meet joins with the microphone off; you can turn it on yourself after joining. The camera remains off.

<details>
<summary><b>Install from source, update, or uninstall</b></summary>

```powershell
git clone https://github.com/jaylooloomi/i-want-to-duck-meeting.git
cd i-want-to-duck-meeting
npm install
npm run setup -- --target codex
# Use --target claude or --target both for the other integrations.
```

See [installation and Agent setup](docs/installation.md) and [verification and removal](docs/installation.md#驗證與移除). Preserve your meeting data when updating or uninstalling.

</details>

## During the meeting

Read the original and translated text side by side, star an important statement, and review earlier lines without leaving the workspace.

![Live transcript with original text and fixture-supplied translation](docs/images/v0.3.11/live-en.png)

The meeting window also has a draggable **meeting AI** panel. Expand or collapse it, view recent captions, or end recording; Meet additionally supports pause and resume. The panel controls currently use Chinese labels.

<p align="center"><img src="docs/images/v0.3.11/floating-controls.png" width="320" alt="Actual floating meeting AI panel showing recording status, recent captions, pause and end controls"></p>

## After the meeting

**1. Ask your Agent to organize the notes**

```text
The meeting is over. Summarize this meeting, link decisions and tasks
to their transcript sources, and prepare an email draft.
```

**2. Review decisions and action items**

Check the summary, owners, due dates, and linked source excerpts. A source link is useful evidence, not a guarantee that the original speech recognition was correct.

![Meeting notes with decisions, action items, owners, deadlines and source buttons](docs/images/v0.3.11/notes-en.png)

**3. Edit the follow-up email**

Review the draft, adjust its content, then save, copy, or download it. This page saves a local draft; creating a message in a mailbox or sending it requires your explicit instruction to an Agent with the necessary tools.

![Editable local email draft with meeting information, decision and action items](docs/images/v0.3.11/mail-en.png)

All screenshots show the actual v0.3.11 UI with fictional meetings and speakers. Translations and notes are fixture data; the audio is a synthetic tone. They demonstrate the interface, not a new live-call or speech-recognition validation. Click an image to inspect it at full size.

## How it works

```text
You paste a meeting link into Codex / Claude Code
    → the skill selects the local CLI workflow
    → a dedicated Chrome window joins and captures meeting data
    → the local workspace displays captions, translations and recordings
    → your Agent reads the sources and writes the meeting notes
    → you review the notes and edit or copy the email draft
```

| Boundary | What happens |
| --- | --- |
| Recordings and transcripts | Saved on your computer. |
| Live translation | When enabled, text is sent to Google Translate. Results depend on the service. |
| AI meeting notes | Your signed-in Agent processes the supplied meeting text using its existing account allowance. No separate summary API key is required; Agent usage limits still apply. |
| Email | Drafts stay local until you explicitly ask for a mailbox action. |

[Agent workflow and architecture](docs/AGENT_ARCHITECTURE.md) · [Transcript comparison and quotation review](docs/transcript-review.md) · [Technology stack](docs/TECH_STACK.md)

## Compatibility and limitations

| Area | Scope |
| --- | --- |
| Platform | The published installer targets Windows x64. |
| Meeting sources | Google Meet, Teams, and local microphone capture use different capture paths. |
| Interface | Traditional Chinese, English, Japanese, and Korean; meeting content is separate from UI language. |
| Login and admission | You may need to sign in, grant permission, or be admitted by the host. |
| Recognition | Captions and local ASR can make mistakes. Verify important names, numbers, decisions, and deadlines against the recording. |
| Audio evidence | Confirm both sides are actually audible in the saved file; a non-empty file or waveform is insufficient. |

## Release and contributing

**v0.3.11** adds a draggable meeting panel, a control-workspace tab in the dedicated Chrome window, and manual microphone access after Meet joins muted. [Release notes](docs/releases/v0.3.11.md) · [All releases](https://github.com/jaylooloomi/i-want-to-duck-meeting/releases)

Created by Arthur Wang ([@jaylooloomi](https://github.com/jaylooloomi)). Questions, feedback, and contributions are welcome. [Open an issue](https://github.com/jaylooloomi/i-want-to-duck-meeting/issues). Distributed under the [MIT license](LICENSE); retain its copyright and license notice.
