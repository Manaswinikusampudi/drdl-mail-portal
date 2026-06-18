const H = 3600 * 1000
const now = Date.now()

export const initialNotifications = [
  { id: 'n1', type: 'mail', title: 'New mail from Vikram Iyer', body: 'Integrated test readiness — review Friday 1100h', time: now - 2 * H, read: false },
  { id: 'n2', type: 'calendar', title: 'Meeting in 1 hour', body: 'Propulsion division review · Conference Room A', time: now - 1 * H, read: false },
  { id: 'n3', type: 'task', title: 'Task due today', body: 'Close NC-114 & NC-118', time: now - 3 * H, read: false },
  { id: 'n4', type: 'security', title: 'Credential rotation reminder', body: 'Rotate your intranet password before month-end', time: now - 20 * H, read: true },
  { id: 'n5', type: 'mail', title: 'Sneha Kulkarni shared a dataset', body: 'Composite casing — thermal cycling results (Run 14)', time: now - 26 * H, read: true },
  { id: 'n6', type: 'system', title: 'Scheduled maintenance', body: 'Mail relay down Sat 0200–0400h', time: now - 40 * H, read: true },
]

export const notifTone = { mail: 'aqua', calendar: 'sky', task: 'amber', security: 'violet', system: 'muted' }
