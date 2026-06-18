const H = 3600 * 1000
const now = Date.now()

export const labels = ['Projects', 'Trials', 'Procurement', 'Admin']

export const messages = [
  {
    id: 1, folder: 'inbox', read: false, starred: true, important: true, label: 'Trials',
    from: { name: 'Vikram Iyer', email: 'vikram.iyer@drdl.drdo.in' },
    to: [{ name: 'Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' }],
    cc: [{ name: 'Karthik Reddy', email: 'karthik.reddy@drdl.drdo.in' }],
    subject: 'Integrated test readiness — review Friday 1100h',
    preview: 'Please bring the propulsion sub-system readiness sheet. Both open NCs must be closed before we proceed to the static firing window…',
    body: `Aarav,

Please bring the propulsion sub-system readiness sheet to Friday's review at 1100h in Conference Room A.

Both open non-conformances (NC-114, NC-118) must be closed before we clear the static firing window. Karthik will brief on range availability.

Regards,
Vikram Iyer
Technical Director`,
    date: now - 2 * H,
    attachments: [{ name: 'Readiness_Checklist_v3.pdf', size: 389120, type: 'pdf' }],
  },
  {
    id: 2, folder: 'inbox', read: false, starred: true, important: false, label: 'Projects',
    from: { name: 'Sneha Kulkarni', email: 'sneha.kulkarni@drdl.drdo.in' },
    to: [{ name: 'Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' }],
    cc: [{ name: 'Priya Rao', email: 'priya.rao@drdl.drdo.in' }],
    subject: 'Composite casing — thermal cycling results (Run 14)',
    preview: 'Thermal cycling is complete. Margins look healthy across all runs. Full dataset attached for your review ahead of the design freeze…',
    body: `Hi Aarav,

Thermal cycling for the composite casing is complete. Margins look healthy across all 14 runs — peak delamination well within the acceptance band.

Full dataset attached. I'd like your sign-off before the design freeze on the 28th.

Sneha`,
    date: now - 26 * H,
    attachments: [
      { name: 'ThermalCycling_Run14.xlsx', size: 1468006, type: 'xlsx' },
      { name: 'Casing_CrossSection.png', size: 842300, type: 'image' },
    ],
  },
  {
    id: 3, folder: 'inbox', read: true, starred: false, important: true, label: 'Admin',
    from: { name: 'Meera Joshi', email: 'meera.joshi@drdl.drdo.in' },
    to: [{ name: 'Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' }],
    cc: [],
    subject: 'Procurement: vendor quotes for vacuum chamber seals',
    preview: 'Three sealed quotes received against indent IND-2026-0442. Comparative statement attached; kindly confirm the technical shortlist…',
    body: `Sir,

Three sealed quotes have been received against indent IND-2026-0442 (vacuum chamber seals). The comparative statement is attached.

Kindly confirm the technical shortlist so we can place the order this quarter.

Meera Joshi
Procurement & Contracts`,
    date: now - 30 * H,
    attachments: [{ name: 'Comparative_Statement_0442.pdf', size: 256120, type: 'pdf' }],
  },
  {
    id: 4, folder: 'inbox', read: true, starred: false, important: false, label: 'Projects',
    from: { name: 'Dr. Priya Rao', email: 'priya.rao@drdl.drdo.in' },
    to: [{ name: 'Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' }],
    cc: [],
    subject: 'Guidance loop — telemetry sync with propulsion timeline',
    preview: 'Sharing the updated guidance timing diagram. Need a 30-min sync to align the ignition sequence with the navigation handover…',
    body: `Aarav,

Sharing the updated guidance timing diagram. We need a 30-minute sync to align the ignition sequence with the navigation handover point.

Are you free Thursday afternoon?

Priya`,
    date: now - 49 * H,
    attachments: [],
  },
  {
    id: 5, folder: 'inbox', read: true, starred: false, important: false, label: null,
    from: { name: 'HR & Establishment', email: 'fatima.sheikh@drdl.drdo.in' },
    to: [{ name: 'All Scientists', email: 'all-sci@drdl.drdo.in' }],
    cc: [],
    subject: 'Annual APAR self-appraisal window now open',
    preview: 'The self-appraisal window for the current reporting period is open until the 30th. Please complete all heads in the portal…',
    body: `Dear Colleague,

The APAR self-appraisal window for the current reporting period is now open until the 30th.

Please complete all heads in the establishment portal and forward to your reporting officer.

Fatima Sheikh
Section Officer, HR & Establishment`,
    date: now - 72 * H,
    attachments: [],
  },
  {
    id: 6, folder: 'inbox', read: true, starred: false, important: false, label: null,
    from: { name: 'Sandeep Verma', email: 'sandeep.verma@drdl.drdo.in' },
    to: [{ name: 'Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' }],
    cc: [],
    subject: 'Scheduled maintenance: intranet mail relay, Sat 0200–0400h',
    preview: 'The internal mail relay will be down for maintenance this Saturday between 0200 and 0400h. Queued mail will deliver after the window…',
    body: `All,

The internal mail relay will be down for scheduled maintenance this Saturday between 0200 and 0400h.

Mail sent during the window will be queued and delivered once the relay is back. No action required.

Sandeep Verma
Cyber & Networks`,
    date: now - 96 * H,
    attachments: [],
  },
  {
    id: 7, folder: 'spam', read: false, starred: false, important: false, label: null,
    from: { name: 'Conference Invites', email: 'promo@external-confs.example' },
    to: [{ name: 'Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' }],
    cc: [],
    subject: 'You are SELECTED as keynote speaker — confirm now',
    preview: 'Congratulations! Confirm your slot by paying the registration fee today and secure your place among global leaders…',
    body: `Congratulations!

You have been SELECTED as a keynote speaker. Confirm your slot by paying the registration fee today.

[This message was flagged by the intranet gateway as external and unverified.]`,
    date: now - 70 * H,
    attachments: [],
  },
  {
    id: 8, folder: 'sent', read: true, starred: false, important: false, label: 'Trials',
    from: { name: 'Dr. Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' },
    to: [{ name: 'Vikram Iyer', email: 'vikram.iyer@drdl.drdo.in' }],
    cc: [],
    subject: 'Re: Integrated test readiness — review Friday 1100h',
    preview: 'Sir, noted. Readiness sheet is ready; both NCs will be closed by Thursday EOD. Will confirm range slot with Karthik…',
    body: `Sir,

Noted. The readiness sheet is ready; both NCs (NC-114, NC-118) will be closed by Thursday EOD.

I'll confirm the range slot with Karthik and revert.

Aarav`,
    date: now - 1 * H,
    attachments: [],
  },
  {
    id: 9, folder: 'sent', read: true, starred: false, important: false, label: 'Projects',
    from: { name: 'Dr. Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' },
    to: [{ name: 'Sneha Kulkarni', email: 'sneha.kulkarni@drdl.drdo.in' }],
    cc: [],
    subject: 'Casing dataset — sign-off',
    preview: 'Sneha, reviewed Run 14. Numbers look good. Approved for design freeze. One note on the aft flange tolerance…',
    body: `Sneha,

Reviewed Run 14. Numbers look good — approved for the design freeze.

One note: please tighten the aft flange tolerance call-out to ±0.05 mm on the next drawing revision.

Aarav`,
    date: now - 20 * H,
    attachments: [],
  },
  {
    id: 10, folder: 'drafts', read: true, starred: false, important: false, label: null,
    from: { name: 'Dr. Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' },
    to: [{ name: 'Lt. Col. R. Khanna', email: 'r.khanna@drdl.drdo.in' }],
    cc: [],
    subject: 'Trials window — request for range allocation',
    preview: 'Draft — Sir, requesting range allocation for the static firing trials in the first week of next month…',
    body: `Sir,

Requesting range allocation for the static firing trials in the first week of next month. Tentative dates and safety annex to follow.

[Draft — not sent]`,
    date: now - 5 * H,
    attachments: [],
  },
  {
    id: 11, folder: 'scheduled', read: true, starred: false, important: false, label: 'Admin',
    from: { name: 'Dr. Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' },
    to: [{ name: 'All Propulsion', email: 'propulsion@drdl.drdo.in' }],
    cc: [],
    subject: 'Monthly division review — agenda',
    preview: 'Scheduled to send Mon 0900h. Agenda for the monthly propulsion division review and pending action items…',
    body: `Team,

Agenda for the monthly division review:
1. NC closure status
2. Vendor seal procurement
3. Trials window planning

[Scheduled — Monday 0900h]`,
    date: now + 40 * H,
    attachments: [{ name: 'Division_Review_Agenda.pdf', size: 142000, type: 'pdf' }],
  },
  {
    id: 12, folder: 'snoozed', read: true, starred: false, important: false, label: null,
    from: { name: 'Dr. N. Subramanian', email: 'n.subramanian@drdl.drdo.in' },
    to: [{ name: 'Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' }],
    cc: [],
    subject: 'Aero-thermal coupling note for review',
    preview: 'Snoozed until tomorrow. Sharing a short note on aero-thermal coupling at the nozzle throat for your comments…',
    body: `Aarav,

Sharing a short note on aero-thermal coupling at the nozzle throat. Your comments would help before we finalise the CFD case matrix.

N. Subramanian`,
    date: now - 8 * H,
    attachments: [{ name: 'AeroThermal_Note.pdf', size: 318000, type: 'pdf' }],
  },
  {
    id: 13, folder: 'trash', read: true, starred: false, important: false, label: null,
    from: { name: 'Cafeteria', email: 'cafeteria@drdl.drdo.in' },
    to: [{ name: 'All Staff', email: 'all@drdl.drdo.in' }],
    cc: [],
    subject: 'This week’s lunch menu',
    preview: 'Deleted — the weekly cafeteria menu and timings for the main and annexe blocks…',
    body: `This week's cafeteria menu is attached. Service timings: 1230–1430h, main and annexe blocks.`,
    date: now - 120 * H,
    attachments: [],
  },
  {
    id: 14, folder: 'inbox', read: true, starred: true, important: false, label: 'Procurement',
    from: { name: 'Rohan Desai', email: 'rohan.desai@drdl.drdo.in' },
    to: [{ name: 'Aarav Mehta', email: 'aarav.mehta@drdl.drdo.in' }],
    cc: [{ name: 'Anjali Nair', email: 'anjali.nair@drdl.drdo.in' }],
    subject: 'Integration bench — wiring harness drawings (Rev C)',
    preview: 'Uploaded Rev C of the harness drawings to the shared store. Flagged two connectors for QA review before we proceed…',
    body: `Aarav,

Uploaded Rev C of the wiring harness drawings to the shared store. I've flagged two connectors (J7, J12) for QA review before we proceed to the integration bench.

Drawings attached.

Rohan`,
    date: now - 52 * H,
    attachments: [
      { name: 'Harness_RevC.pdf', size: 2204000, type: 'pdf' },
      { name: 'Connector_Schedule.xlsx', size: 88000, type: 'xlsx' },
    ],
  },
]

export function byId(id) {
  return messages.find((m) => String(m.id) === String(id))
}
