import React, { useState } from 'react';
import { Sun, Moon, Save } from 'lucide-react';
import { ASSETS } from '../data/mockData';
import { Avatar, Card, PageHeader, cn } from '../components/ui/Primitives';

interface SettingsPageProps {
  isDark: boolean;
  onToggleTheme: (nextDark: boolean) => void;
  onNotify: (title: string, description?: string) => void;
}

export function SettingsPage({
  isDark,
  onToggleTheme,
  onNotify,
}: SettingsPageProps) {
  const [tab, setTab] = useState<'profile' | 'appearance' | 'notifications' | 'workspace'>('profile');
  const [fullName, setFullName] = useState('Dr. Elena Vance');
  const [role, setRole] = useState('Principal Investigator');
  const [institution, setInstitution] = useState('Institute for Computational Materials');
  const [notifSettings, setNotifSettings] = useState({
    agentHandoffs: true,
    teamMentions: true,
    weeklyDigest: false,
    validationAlerts: true,
  });

  const tabs = [
    { id: 'profile' as const, label: 'Profile' },
    { id: 'appearance' as const, label: 'Appearance' },
    { id: 'notifications' as const, label: 'Notifications' },
    { id: 'workspace' as const, label: 'Workspace' },
  ];

  return (
    <div className="space-y-6 animate-page-in max-w-4xl">
      <PageHeader
        title="Settings"
        subtitle="Configure researcher profile, theme appearance, notification preferences, and default workspace formats."
      />

      <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-[#111827]">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              'rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer',
              tab === item.id
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <Card className="p-6 space-y-5">
          <div className="flex items-center gap-4">
            <Avatar
              src={ASSETS.leadAvatar}
              initials="EV"
              name="Dr. Elena Vance"
              size="lg"
            />
            <div>
              <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {fullName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                e.vance@researchai.org
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Role
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Institution / Lab
            </label>
            <input
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => onNotify('Profile updated', 'Saved locally for this demonstration session.')}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              Save Changes
            </button>
          </div>
        </Card>
      )}

      {tab === 'appearance' && (
        <Card className="p-6 space-y-4">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Interface Theme
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Switch between the deep navy research command center and high-contrast light laboratory view.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 pt-2">
            <button
              type="button"
              onClick={() => onToggleTheme(true)}
              className={cn(
                'flex items-center gap-3 rounded-xl border p-4 text-left transition-colors cursor-pointer',
                isDark
                  ? 'border-blue-500 bg-blue-500/10'
                  : 'border-slate-200 hover:border-slate-300'
              )}
            >
              <Moon className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Dark Navy
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  #080B16 canvas · #111827 cards
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => onToggleTheme(false)}
              className={cn(
                'flex items-center gap-3 rounded-xl border p-4 text-left transition-colors cursor-pointer',
                !isDark
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-slate-700 hover:border-slate-600'
              )}
            >
              <Sun className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Light Lab
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  #F4F6FA canvas · crisp white cards
                </p>
              </div>
            </button>
          </div>
        </Card>
      )}

      {tab === 'notifications' && (
        <Card className="p-6 divide-y divide-slate-100 dark:divide-slate-800/80">
          {[
            { key: 'agentHandoffs' as const, label: 'Agent handoff updates', desc: 'Alert when an agent completes a workflow stage handoff.' },
            { key: 'teamMentions' as const, label: 'Team comments & mentions', desc: 'Notify when collaborators post in active discussions.' },
            { key: 'validationAlerts' as const, label: 'Statistical validation checks', desc: 'Surface normality or variance warnings automatically.' },
            { key: 'weeklyDigest' as const, label: 'Weekly research summary', desc: 'Compile project progress digest every Monday morning.' },
          ].map((item) => {
            const enabled = notifSettings[item.key];
            return (
              <div key={item.key} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {item.label}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  onClick={() =>
                    setNotifSettings((prev) => ({
                      ...prev,
                      [item.key]: !prev[item.key],
                    }))
                  }
                  className={cn(
                    'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer',
                    enabled ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'
                  )}
                >
                  <span
                    className={cn(
                      'inline-block h-4 w-4 rounded-full bg-white transition-transform',
                      enabled ? 'translate-x-6' : 'translate-x-1'
                    )}
                  />
                </button>
              </div>
            );
          })}
        </Card>
      )}

      {tab === 'workspace' && (
        <Card className="p-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Default Citation Style
              </label>
              <select className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100">
                <option>APA 7th Edition</option>
                <option>IEEE</option>
                <option>Nature</option>
                <option>Chicago</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Significance Threshold (α)
              </label>
              <select className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100">
                <option>0.05</option>
                <option>0.01</option>
                <option>0.001</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => onNotify('Workspace defaults saved', 'Preferences updated locally.')}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Save Defaults
            </button>
          </div>
        </Card>
      )}
    </div>
  );
}
