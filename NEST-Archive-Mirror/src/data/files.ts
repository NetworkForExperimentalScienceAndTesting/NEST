import type { FileNode } from '../types';

const iso = (d: Date) => d.toISOString();

const now = new Date();
const isoNow = iso(now);

// Build folder tree with files and contents
export const rootTree: FileNode = {
  name: "NEST-Archive-Mirror",
  type: "folder",
  path: "",
  children: [
    {
      name: "NEST AI EPISODE GENERATOR",
      type: "folder",
      path: "/NEST AI EPISODE GENERATOR",
      children: [
        {
          name: "files",
          type: "folder",
          path: "/NEST AI EPISODE GENERATOR/files",
          children: [
            {
              name: "system_log.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/system_log.txt",
              content:
`[NEST::SYSTEM] mirror=ACTIVE | facility=NEST_archive_mirror | status=LIVE
[NEST::AUTH] session 4W94E verified | clearance: OBSERVER
[NEST::NET] private subway spur ping: OK | train elevator link: OK
[NEST::ANOMALY] B2 incubation cooling offset (+0.7s) — investigated
[NEST::NOTE] G-Virus pipeline present; cross-refs to P-12A incineration plant
[NEST::CANON] anchor: subterranean beneath Umbrella Chemical Plant, Arklay Mountains
[NEST::STAFF] Birkin, W. (chief research); Birkin, A. (operations) — historical record`,
              modified: isoNow,
              hash: "b8c4f2e1"
            },
            {
              name: "ai_episodes.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/ai_episodes.txt",
              content:
`EPISODE_GENERATOR v3.9
mode: interactive | ethics_filter: ON (locked)
ingest:
  - chat sentiment (panic/hope/sarcasm)
  - facility state (alarms, cooling, access, breach)
  - canon anchors (Arklay, chemical plant, rail/cable, G-Virus, P-12A)
output contract:
  - TITLE, Topic, Requestor, Generated(ISO), SCRIPT with numbered lines
  - cast restricted to: Leon S. Kennedy, Claire Redfield, Ada Wong, Annette Birkin, William Birkin (G-form when flagged), Sherry Birkin, HUNK, Umbrella Personnel, PA/AI
  - tone: survival-horror; non-graphic; no hate/targeting; no slurs
  - end with: Status, Characters, Total Scenes
shortcuts:
  - /export episode_[epoch].txt
  - /redact on|off
  - /ethics_filter (view only)`,
              modified: isoNow,
              hash: "c1a3e9d2"
            },
            {
              name: "historical_episodes.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episodes.txt",
              content:
`INDEX
001 INFINITE CORRIDOR—LIVE MIRROR TEST
002 CABLE CAR RETURN—SUBSURFACE CAVERN
003 STERILIZATION LOSS—NEGATIVE PRESSURE
004 P-12A—INCINERATOR KEY OVERRIDE
005 SUBWAY SPUR—QUIET TRAIN
006 COOLING CHAIN—TEMPERATURE DRIFT
007 BIRKIN OFFICE—UNDELIVERED MEMO
008 VACCINE LINE—ROUTER ECHO
009 EXECUTIVE PLATFORM—RED SEAL
010 SEWER INTERFACE—BACKFLOW ALERT
011 ARKLAY LINK—ELEVATOR SHELTER
012 ACCESS TUNNEL—SIREN STUTTER
013 SECURITY THEATRE—LEVEL-3 LOCK
014 OBSERVATION DECK—GLASS FOG
015 ID PENDANT—CHILD PASSAGE
016 TRANSIT MARSHALLING—PHANTOM LIGHT
017 DATA MIRROR—ECHO FRAME
018 P.A. CHOIR—PHASE LAG
019 HUNK EXTRACT—QUIET FOOTFALLS
020 ADA IN SHADOW—WIRETRACE
021 LEON/CLAIRE—DIVIDED ROUTE`,
              modified: isoNow,
              hash: "fa91d0c3"
            },
            {
              name: "chat_analysis_log.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/chat_analysis_log.txt",
              content:
`[ANALYZE] motifs: "panic loop", "FUD chorus", "calm = doors open"
[MAP] render: sterile corridors; vector schematics; PA calls; cooling chirps
[CHAR] roster locked to NEST cast (Leon, Claire, Ada, Annette, William, Sherry, HUNK, Umbrella)
[MOOD] clinical → hostile → recursive (mirrors observe observer)
[ETHICS] strip targeting/hate; abstract mass voices as "PA choir" or "FUD chorus"`,
              modified: isoNow,
              hash: "6a2bb7e0"
            },
            {
              name: "generated_episode_1758526919533_0.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/generated_episode_1758526919533_0.txt",
              content:
`TITLE: LIVE LOOP — CONCOURSE A
Topic: A FUD chorus rises with every misstep. Negative pressure alarms sync to breath. The loop tightens when eyes linger on exits.
Requestor: 4W94E, HaWTq, 4yoHJ
Generated: 2025-09-22T17:00:00+10:00
EPISODE SCRIPT:
1. PA: "CONCOURSE A—MAINTAIN CALM. DO NOT ENGAGE THE CHOIR."
2. Leon: "Corridor repeats. We keep moving before it learns us."
3. Claire: "Map says left. Every sign says 'again'."
4. Annette (over intercom): "Cooling drift on B2. Stay off the main spine."
5. Leon: "Doors breathe when we doubt. Don’t feed it."
6. PA: "COOLING OFFLINE: 0.7s—B2. ROUTE AVOIDANCE ADVISED."
7. Claire: "Exit points both ways. So we cut a third line."
8. PA Choir (distant): "~Again. Again.~"
9. Leon: "Don’t look at the mirrors. They look back harder."
10. System whisper: "Every choice recorded."
Status: Ready for Unity playback
Characters: Leon S. Kennedy, Claire Redfield, Annette Birkin (PA)
Total Scenes: 10`,
              modified: isoNow,
              hash: "9c12ee57"
            },
            # Historical episodes (21)
            {
              name: "historical_episode_68d0f3ea2c8b71728aef0de0.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0f3ea2c8b71728aef0de0.txt",
              content:
`TITLE: INFINITE CORRIDOR—LIVE MIRROR TEST
Topic: The corridor duplicates when observed too long; mirrors show observers from a step ahead.
Requestor: 4W94E, HaWTq, 4yoHJ
Generated: 2025-09-22T16:40:00+10:00
EPISODE SCRIPT:
1. Ada: "Mirrors are ahead of us by one decision."
2. Leon: "So we act without staring. Move."
3. PA: "NEGATIVE PRESSURE ENGAGED. EYES FRONT."
4. Claire: "Exit signs just inverted."
5. Ada (soft): "That’s the test. Choose before it chooses you."
6. PA Choir: "~Proceed. Proceed.~"
7. Leon: "Third path. Between the cameras."
8. System: "Choice logged. Loop slackening."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 8`,
              modified: isoNow,
              hash: "e1ab5570"
            },
            {
              name: "historical_episode_68d0f69912c369e65b77e7f8.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0f69912c369e65b77e7f8.txt",
              content:
`TITLE: CABLE CAR RETURN—SUBSURFACE CAVERN
Topic: The cable car hums without power draw; the cavern air is colder than the schematics predict.
Requestor: 4W94E
Generated: 2025-09-22T16:44:12+10:00
EPISODE SCRIPT:
1. Claire: "Car’s live with no feed."
2. Leon: "Umbrella spur? Ghost power."
3. PA: "PRIVATE SUBWAY—IDLE. BOARD AT YOUR RISK."
4. Ada: "Cars can arrive without departing. That’s how it hides traffic."
5. Claire: "Then we walk the track."
6. PA: "TEMPERATURE OFFSET—CAVERN -3.1°C."
7. Leon: "Cold buys us time. Move."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 7`,
              modified: isoNow,
              hash: "0b77ed3a"
            },
            {
              name: "historical_episode_68d0f70912c369e65b77e7fc.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0f70912c369e65b77e7fc.txt",
              content:
`TITLE: STERILIZATION LOSS—NEGATIVE PRESSURE
Topic: A pressure fault pulls the doors shut while vents chant at the edge of hearing.
Requestor: HaWTq
Generated: 2025-09-22T16:46:31+10:00
EPISODE SCRIPT:
1. PA: "STERILIZATION WING—NEGATIVE PRESSURE LOSS."
2. Annette: "Seal B corridor. Keep them out of the main spine."
3. Leon: "Vents are… singing."
4. Claire: "PA choir. Don’t echo it."
5. Ada: "Cross on my mark—now."
6. Door: *seal engages*
7. PA: "LOSS CONTAINED."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada, Annette (PA)
Total Scenes: 7`,
              modified: isoNow,
              hash: "9f11c25d"
            },
            {
              name: "historical_episode_68d0f74b12c369e65b77e7ff.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0f74b12c369e65b77e7ff.txt",
              content:
`TITLE: P-12A—INCINERATOR KEY OVERRIDE
Topic: Incinerator key cycles on repeat; a phantom job queue won’t clear.
Requestor: 4yoHJ
Generated: 2025-09-22T16:48:02+10:00
EPISODE SCRIPT:
1. PA: "P-12A—INCINERATOR QUEUE PRESENT."
2. Ada: "Spoof the job. Clear the loop."
3. Leon: "We don’t torch evidence."
4. Annette: "Override accepted. Do not linger."
5. Claire: "Door’s warm. Was just used."
6. PA Choir: "~Ash to ash.~"
Status: Ready for Unity playback
Characters: Leon, Claire, Ada, Annette (PA)
Total Scenes: 6`,
              modified: isoNow,
              hash: "b0f7e11a"
            },
            {
              name: "historical_episode_68d0f7b112c369e65b77e804.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0f7b112c369e65b77e804.txt",
              content:
`TITLE: SUBWAY SPUR—QUIET TRAIN
Topic: A train arrives with no driver, doors open to an empty car with mirrored windows.
Requestor: HaWTq
Generated: 2025-09-22T16:50:22+10:00
EPISODE SCRIPT:
1. Claire: "Train drove itself here."
2. Leon: "Windows are mirror-grade. They’re not for seeing out."
3. PA: "BOARDING OPTIONAL."
4. Ada: "Optional means trap."
5. Leon: "We walk alongside. Keep pace."
6. Train: *rolls quietly into black*
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 6`,
              modified: isoNow,
              hash: "dc1173e6"
            },
            {
              name: "historical_episode_68d0f7f612c369e65b77e807.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0f7f612c369e65b77e807.txt",
              content:
`TITLE: COOLING CHAIN—TEMPERATURE DRIFT
Topic: B2 refrigeration drifts +0.7s against sensor; condensate trails make footprints.
Requestor: 4W94E
Generated: 2025-09-22T16:52:11+10:00
EPISODE SCRIPT:
1. Annette: "Cooling is late to its own reading."
2. Claire: "Condensation—fresh."
3. Leon: "Follow the dry gaps."
4. PA: "B2—MANUAL ROUTE ADVISED."
5. Ada: "We’re being led. Let’s overtake the lead."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada, Annette (PA)
Total Scenes: 5`,
              modified: isoNow,
              hash: "2b9d4a8a"
            },
            {
              name: "historical_episode_68d0f81912c369e65b77e809.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0f81912c369e65b77e809.txt",
              content:
`TITLE: BIRKIN OFFICE—UNDELIVERED MEMO
Topic: A memo drafts itself in loop, never sent; pen scratches under red light.
Requestor: 4yoHJ
Generated: 2025-09-22T16:53:40+10:00
EPISODE SCRIPT:
1. Claire: "Pen’s moving… nobody here."
2. Leon: "Subject line rewrites to 'Again.'"
3. Annette (PA): "Leave that desk."
4. Ada: "Photograph the draft. Delete nothing."
5. System: "Capture stored. Loop persists."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada, Annette (PA)
Total Scenes: 5`,
              modified: isoNow,
              hash: "a8f0d351"
            },
            {
              name: "historical_episode_68d0f88512c369e65b77e80e.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0f88512c369e65b77e80e.txt",
              content:
`TITLE: VACCINE LINE—ROUTER ECHO
Topic: Vaccine conveyors start/stop to the rhythm of footsteps; routers broadcast stale timestamps.
Requestor: 4W94E
Generated: 2025-09-22T16:55:01+10:00
EPISODE SCRIPT:
1. PA: "VACCINE LINE—PAUSED."
2. Leon: "Routers are lying about time."
3. Claire: "Step—conveyors step. Don’t."
4. Ada: "Freeze. Let it choose time without us."
5. Conveyors: *halt for good*
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 5`,
              modified: isoNow,
              hash: "e92f0ad4"
            },
            {
              name: "historical_episode_68d0f8e212c369e65b77e812.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0f8e212c369e65b77e812.txt",
              content:
`TITLE: EXECUTIVE PLATFORM—RED SEAL
Topic: A red seal rings the platform; breaking the ring summons a lift with inverted floors.
Requestor: HaWTq
Generated: 2025-09-22T16:56:28+10:00
EPISODE SCRIPT:
1. Claire: "Seal’s a circle to keep us in."
2. Leon: "Or something else out."
3. Ada: "Break at the shadow. Not the light."
4. Lift: *arrives with floor numbers mirrored*
5. PA: "CHOOSE WISELY."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 5`,
              modified: isoNow,
              hash: "c2b1e3f7"
            },
            {
              name: "historical_episode_68d0f93512c369e65b77e816.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0f93512c369e65b77e816.txt",
              content:
`TITLE: SEWER INTERFACE—BACKFLOW ALERT
Topic: Sewage control stutters; valves cough out messages in air bubbles.
Requestor: 4yoHJ
Generated: 2025-09-22T16:58:02+10:00
EPISODE SCRIPT:
1. Leon: "Valves are speaking backwards."
2. Claire: "Read the spills: 'Do Not Look Back.'"
3. Ada: "Then don’t."
4. PA: "BACKFLOW RESOLVED."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 4`,
              modified: isoNow,
              hash: "7a4b6d92"
            },
            {
              name: "historical_episode_68d0f9bb12c369e65b77e81b.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0f9bb12c369e65b77e81b.txt",
              content:
`TITLE: ARKLAY LINK—ELEVATOR SHELTER
Topic: An elevator hidden in a train shelter hums with a heartbeat timing.
Requestor: 4W94E
Generated: 2025-09-22T16:59:10+10:00
EPISODE SCRIPT:
1. PA: "MARSHALLING YARD—ACCESS KEY ACCEPTED."
2. Claire: "Hidden lift. Just like the notes said."
3. Leon: "Heartbeat timing means watched timing."
4. Ada: "We ride once. Not twice."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 4`,
              modified: isoNow,
              hash: "496e0bc1"
            },
            {
              name: "historical_episode_68d0fa1d12c369e65b77e81f.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0fa1d12c369e65b77e81f.txt",
              content:
`TITLE: ACCESS TUNNEL—SIREN STUTTER
Topic: Sirens chirp in palindromes; a camera blinks only when eyes close.
Requestor: HaWTq
Generated: 2025-09-22T17:00:44+10:00
EPISODE SCRIPT:
1. Claire: "It blinks when we don’t."
2. Leon: "So we don’t blink."
3. Ada: "Count the palindromes; step on odds."
4. PA: "TUNNEL CLEAR."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 4`,
              modified: isoNow,
              hash: "b1d3a6ea"
            },
            {
              name: "historical_episode_68d0fa6112c369e65b77e823.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0fa6112c369e65b77e823.txt",
              content:
`TITLE: SECURITY THEATRE—LEVEL-3 LOCK
Topic: Lockdown triggers before alarms; glass darkens to mirror.
Requestor: 4yoHJ
Generated: 2025-09-22T17:02:11+10:00
EPISODE SCRIPT:
1. Annette: "Level-3 lock was rehearsed, not triggered."
2. Leon: "It wanted us to see it lock."
3. Claire: "Performance for the camera."
4. Ada: "We don’t clap. We leave."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada, Annette (PA)
Total Scenes: 4`,
              modified: isoNow,
              hash: "ea0291bd"
            },
            {
              name: "historical_episode_68d0fab912c369e65b77e826.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0fab912c369e65b77e826.txt",
              content:
`TITLE: OBSERVATION DECK—GLASS FOG
Topic: Observation glass fogs on names spoken aloud.
Requestor: 4W94E
Generated: 2025-09-22T17:03:40+10:00
EPISODE SCRIPT:
1. Claire: "Say nothing."
2. Leon: "Not even each other."
3. Ada (mouthing): "Go."
4. Glass: *clears*
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 4`,
              modified: isoNow,
              hash: "57a39d81"
            },
            {
              name: "historical_episode_68d0fb0112c369e65b77e82a.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0fb0112c369e65b77e82a.txt",
              content:
`TITLE: ID PENDANT—CHILD PASSAGE
Topic: A child’s pendant unlocks a narrow maintenance door; panel keys reorder after use.
Requestor: HaWTq
Generated: 2025-09-22T17:05:12+10:00
EPISODE SCRIPT:
1. Leon: "Pendant slot. Small profile."
2. Claire: "Sherry used to fit—door fits her too."
3. Ada: "Maintenance crawl. Silent."
4. PA: "PASSAGE AUTHORIZED."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada (Sherry implied)
Total Scenes: 4`,
              modified: isoNow,
              hash: "33b60c2f"
            },
            {
              name: "historical_episode_68d0fb7412c369e65b77e82f.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0fb7412c369e65b77e82f.txt",
              content:
`TITLE: TRANSIT MARSHALLING—PHANTOM LIGHT
Topic: A yard signal cycles to green for lines that no longer exist.
Requestor: 4yoHJ
Generated: 2025-09-22T17:06:48+10:00
EPISODE SCRIPT:
1. Claire: "Green for a dead track."
2. Leon: "Ghost route to keep us waiting."
3. Ada: "We don’t wait."
4. Signal: *dies to black*
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 4`,
              modified: isoNow,
              hash: "05d9f910"
            },
            {
              name: "historical_episode_68d0fbc412c369e65b77e832.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0fbc412c369e65b77e832.txt",
              content:
`TITLE: DATA MIRROR—ECHO FRAME
Topic: Camera frame stores a future reflection; stepping into it triggers double exposure.
Requestor: 4W94E
Generated: 2025-09-22T17:08:10+10:00
EPISODE SCRIPT:
1. Ada: "Future us just passed."
2. Leon: "Then we’re late already."
3. Claire: "Catch up by not chasing."
4. System: "Lag collapsed."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 4`,
              modified: isoNow,
              hash: "4a1c743b"
            },
            {
              name: "historical_episode_68d0fc1812c369e65b77e836.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0fc1812c369e65b77e836.txt",
              content:
`TITLE: P.A. CHOIR—PHASE LAG
Topic: PA speakers sing slightly out of phase; aligning steps changes lyrics to directions.
Requestor: HaWTq
Generated: 2025-09-22T17:09:42+10:00
EPISODE SCRIPT:
1. PA Choir: "~Left. Left. Forward.~"
2. Claire: "Match the beat."
3. Leon: "On three."
4. Ada: "Doors open on four."
Status: Ready for Unity playback
Characters: Leon, Claire, Ada
Total Scenes: 4`,
              modified: isoNow,
              hash: "d61e8b99"
            },
            {
              name: "historical_episode_68d0fcbd12c369e65b77e83c.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0fcbd12c369e65b77e83c.txt",
              content:
`TITLE: HUNK EXTRACT—QUIET FOOTFALLS
Topic: A lone operative keeps pace with alarms by walking between their blips.
Requestor: 4W94E
Generated: 2025-09-22T17:11:09+10:00
EPISODE SCRIPT:
1. HUNK: "Between sounds, not above them."
2. PA: "ALARM—BLIP."
3. HUNK: "Step."
4. PA: "ALARM—BLIP."
5. HUNK: "Step."
Status: Ready for Unity playback
Characters: HUNK, PA
Total Scenes: 5`,
              modified: isoNow,
              hash: "91ff0a3d"
            },
            {
              name: "historical_episode_68d0fd4112c369e65b77e841.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0fd4112c369e65b77e841.txt",
              content:
`TITLE: ADA IN SHADOW—WIRETRACE
Topic: Fiber lines hum like strings; pluck the right one to open a door two halls away.
Requestor: 4yoHJ
Generated: 2025-09-22T17:12:36+10:00
EPISODE SCRIPT:
1. Ada: "This line opens that lock."
2. Leon (distant): "Two halls over. I hear it."
3. Door: *clunks open*
4. Ada: "Close after us."
Status: Ready for Unity playback
Characters: Ada, Leon (distant)
Total Scenes: 4`,
              modified: isoNow,
              hash: "c276e8ee"
            },
            {
              name: "historical_episode_68d0fd9812c369e65b77e844.txt",
              type: "file",
              path: "/NEST AI EPISODE GENERATOR/files/historical_episode_68d0fd9812c369e65b77e844.txt",
              content:
`TITLE: LEON/CLAIRE—DIVIDED ROUTE
Topic: A split forces separate paths that must be solved in parallel within earshot.
Requestor: 4W94E, HaWTq, 4yoHJ
Generated: 2025-09-22T17:14:00+10:00
EPISODE SCRIPT:
1. Leon: "On my count."
2. Claire: "Doors swap on three."
3. Leon: "One. Two—"
4. Both: "Three."
5. Doors: *exchange positions; then unlock*
Status: Ready for Unity playback
Characters: Leon, Claire
Total Scenes: 5`,
              modified: isoNow,
              hash: "7ac6e3bb"
            },
          ]
        }
      ]
    },
    {
      name: "LAB NOTES (read-only)",
      type: "folder",
      path: "/LAB NOTES (read-only)",
      children: [
        {
          name: "transit_manifest_redacted.txt",
          type: "file",
          path: "/LAB NOTES (read-only)/transit_manifest_redacted.txt",
          content:
`origin: Umbrella Chemical Plant (surface)
routes: [elevator shelter], [private subway], [cable car]  ; Arklay Mountains region
linked nodes: P-12A incineration plant, treatment plant, Arklay Lab, executive training center
redactions: personnel ids, crate contents, timestamps`,
          modified: isoNow,
          hash: "98a1b2c3"
        },
        {
          name: "biohazard_protocols_v2.txt",
          type: "file",
          path: "/LAB NOTES (read-only)/biohazard_protocols_v2.txt",
          content:
`- maintain negative pressure in sterilization wings
- incineration queue requires dual-key override (P-12A)
- cooling chain offsets > +0.5s require manual audit
- vaccine line pause on footfall-synchrony detection`,
          modified: isoNow,
          hash: "8844aa22"
        },
        {
          name: "cooling_chain_specimens.txt",
          type: "file",
          path: "/LAB NOTES (read-only)/cooling_chain_specimens.txt",
          content:
`B2-INC-017: temp drift +0.7s vs sensor ; hold for manual
B2-INC-022: stable ; release to transit
B2-INC-031: condensate trail observed ; log footprints`,
          modified: isoNow,
          hash: "aabbccdd"
        },
      ]
    },
    {
      name: "FACILITY SCHEMATICS (inline vector)",
      type: "folder",
      path: "/FACILITY SCHEMATICS (inline vector)",
      children: [
        {
          name: "lower_transit_concourse.svg",
          type: "file",
          path: "/FACILITY SCHEMATICS (inline vector)/lower_transit_concourse.svg",
          generatedSvg: "lower_transit_concourse",
          content: "<svg/>",
          hash: "svgA1"
        },
        {
          name: "incubation_wing_b2.svg",
          type: "file",
          path: "/FACILITY SCHEMATICS (inline vector)/incubation_wing_b2.svg",
          generatedSvg: "incubation_wing_b2",
          content: "<svg/>",
          hash: "svgB2"
        },
        {
          name: "sterilization_corridor_2f.svg",
          type: "file",
          path: "/FACILITY SCHEMATICS (inline vector)/sterilization_corridor_2f.svg",
          generatedSvg: "sterilization_corridor_2f",
          content: "<svg/>",
          hash: "svgC3"
        }
      ]
    },
    {
      name: "ACCESS & REVISION LOGS",
      type: "folder",
      path: "/ACCESS & REVISION LOGS",
      children: [
        {
          name: "access_2025-09-22.log",
          type: "file",
          path: "/ACCESS & REVISION LOGS/access_2025-09-22.log",
          content:
`17:00:02+10:00  SESSION 4W94E  OPEN  /NEST AI EPISODE GENERATOR/files/historical_episodes.txt
17:02:18+10:00  SESSION 4W94E  OPEN  /…/generated_episode_1758526919533_0.txt
17:03:03+10:00  SESSION 4W94E  EXPORT episode_1758526919533_0.txt`,
          modified: isoNow,
          hash: "log01"
        },
        {
          name: "edits_auto.log",
          type: "file",
          path: "/ACCESS & REVISION LOGS/edits_auto.log",
          content:
`17:00:03+10:00  DIFF  historical_episodes.txt  +INDEX[021]
17:02:20+10:00  DIFF  system_log.txt  +ANOMALY cooling drift`,
          modified: isoNow,
          hash: "log02"
        }
      ]
    }
  ]
};

export default rootTree;
