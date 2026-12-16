export type AppView =
  | 'dashboard'
  | 'analysis'
  | 'chapters'
  | 'study-path'
  | 'linewise'
  | 'organic-lab'
  | 'bio-lab'
  | 'bio-vault'
  | 'notes'
  | 'revision'
  | 'pyq'
  | 'builder'
  | 'mistakes'
  | 'ai-notes'
  | 'my-notes'
  | 'bookmarks'
  | 'admin-add-questions'
  | 'admin-users'
  | 'admin-reports'
  | 'admin-api'
  | 'practice';

export type SyncState = 'local' | 'connecting' | 'syncing' | 'synced' | 'offline' | 'error';
