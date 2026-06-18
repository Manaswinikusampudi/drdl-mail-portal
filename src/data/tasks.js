export const initialTasks = {
  pending: [
    { id: 't1', title: 'Close NC-114 & NC-118', desc: 'Final disposition notes for both propulsion non-conformances.', due: 'Thu', priority: 'high', assignee: 'Aarav Mehta', tags: ['Trials'] },
    { id: 't2', title: 'Confirm range slot with Karthik', desc: 'Lock static firing window with Flight Test.', due: 'Fri', priority: 'high', assignee: 'Aarav Mehta', tags: ['Trials'] },
    { id: 't3', title: 'Review aero-thermal note', desc: 'Comments on nozzle-throat coupling before CFD matrix.', due: 'Mon', priority: 'low', assignee: 'Aarav Mehta', tags: ['Aero'] },
  ],
  progress: [
    { id: 't4', title: 'Technical shortlist — seal vendors', desc: 'Evaluate three sealed quotes against IND-2026-0442.', due: 'Wed', priority: 'medium', assignee: 'Meera Joshi', tags: ['Procurement'] },
    { id: 't5', title: 'Harness Rev C — QA sign-off', desc: 'Clear connectors J7 and J12 for integration bench.', due: 'Thu', priority: 'medium', assignee: 'Anjali Nair', tags: ['QA'] },
  ],
  done: [
    { id: 't6', title: 'Approve casing dataset (Run 14)', desc: 'Sign-off issued for design freeze.', due: 'Done', priority: 'medium', assignee: 'Aarav Mehta', tags: ['Materials'] },
    { id: 't7', title: 'Circulate division review agenda', desc: 'Agenda drafted and scheduled.', due: 'Done', priority: 'low', assignee: 'Aarav Mehta', tags: ['Admin'] },
  ],
}

export const priorityTone = { high: 'amber', medium: 'sky', low: 'muted' }
export const columnMeta = [
  { key: 'pending', label: 'Pending' },
  { key: 'progress', label: 'In progress' },
  { key: 'done', label: 'Completed' },
]
