const now = new Date()
const Y = now.getFullYear()
const M = now.getMonth()
const D = now.getDate()
const iso = (day) => `${Y}-${String(M + 1).padStart(2, '0')}-${String(Math.max(1, day)).padStart(2, '0')}`

export const eventTypes = {
  meeting: { label: 'Meeting', tone: 'aqua', color: '#64FFDA' },
  hearing: { label: 'Hearing', tone: 'amber', color: '#F0B429' },
  reminder: { label: 'Reminder', tone: 'sky', color: '#5BA8FF' },
  conference: { label: 'Conference', tone: 'violet', color: '#9D8DF1' },
}

export const events = [
  { id: 1, title: 'Propulsion division review', type: 'meeting', date: iso(D), start: '11:00', end: '12:00', location: 'Conference Room A', attendees: 8 },
  { id: 2, title: 'Tender appeal hearing', type: 'hearing', date: iso(D + 1), start: '11:00', end: '11:45', location: 'Procurement Board', attendees: 5 },
  { id: 3, title: 'Guidance ↔ propulsion sync', type: 'meeting', date: iso(D + 2), start: '15:00', end: '15:30', location: 'Avionics Lab', attendees: 4 },
  { id: 4, title: 'Design freeze — casing', type: 'reminder', date: iso(D + 3), start: '09:00', end: '09:15', location: '—', attendees: 1 },
  { id: 5, title: 'Materials symposium', type: 'conference', date: iso(D + 5), start: '10:00', end: '17:00', location: 'Auditorium', attendees: 60 },
  { id: 6, title: 'Static firing safety review', type: 'hearing', date: iso(D + 4), start: '14:30', end: '16:00', location: 'Trials Committee', attendees: 7 },
  { id: 7, title: 'QA connector review (J7/J12)', type: 'meeting', date: iso(Math.max(1, D - 1)), start: '10:30', end: '11:15', location: 'Integration Bench', attendees: 3 },
  { id: 8, title: 'Foundation Day parade', type: 'reminder', date: iso(D + 2), start: '09:30', end: '10:30', location: 'Main Lawn', attendees: 200 },
  { id: 9, title: 'Vendor demo — vacuum seals', type: 'meeting', date: iso(D + 7), start: '14:00', end: '15:00', location: 'Conference Room B', attendees: 6 },
]
