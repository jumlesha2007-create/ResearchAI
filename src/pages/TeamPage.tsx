import React, { useState } from 'react';
import { CheckSquare, Square, Send, MessageSquare, UserPlus } from 'lucide-react';
import {
  ActivityEvent,
  DiscussionMessage,
  TeamMember,
  TeamTask,
} from '../types';
import {
  Avatar,
  Card,
  PageHeader,
  SectionTitle,
  StatusText,
  cn,
} from '../components/ui/Primitives';

interface TeamPageProps {
  members: TeamMember[];
  tasks: TeamTask[];
  discussions: DiscussionMessage[];
  activities: ActivityEvent[];
  onToggleTask: (taskId: string) => void;
  onAddComment: (body: string) => void;
  onNotify: (title: string, description?: string) => void;
}

export function TeamPage({
  members,
  tasks,
  discussions,
  activities,
  onToggleTask,
  onAddComment,
  onNotify,
}: TeamPageProps) {
  const [comment, setComment] = useState('');

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onAddComment(comment.trim());
    setComment('');
    onNotify('Comment posted', 'Added to project discussion thread.');
  };

  return (
    <div className="space-y-6 animate-page-in">
      <PageHeader
        title="Team Management"
        subtitle="Coordinate investigators, track assigned research tasks, and exchange peer-review comments across projects."
        action={
          <button
            type="button"
            onClick={() =>
              onNotify(
                'Invite dialog preview',
                'Team invitations are simulated in this frontend demo.'
              )
            }
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-medium text-white shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Invite Member
          </button>
        }
      />

      {/* Team Members Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {members.map((member) => (
          <Card key={member.id} className="p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <Avatar
                src={member.avatar}
                initials={member.initials}
                name={member.name}
                size="lg"
              />
              <StatusText status={member.status} />
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {member.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">{member.role}</p>
              <p className="mt-0.5 text-[11px] text-slate-500">{member.department}</p>
            </div>
            <div className="border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 dark:border-slate-800/80 dark:text-slate-400 tabular-nums">
              {member.completedCount} / {member.assignedCount} tasks completed
            </div>
          </Card>
        ))}
      </div>

      {/* Tasks + Discussions + Feed */}
      <div className="grid gap-6 xl:grid-cols-12 items-start">
        {/* Assigned Tasks */}
        <Card className="xl:col-span-5 p-5 sm:p-6">
          <SectionTitle
            title="Assigned Research Tasks"
            subtitle={`${tasks.filter((t) => t.done).length} of ${tasks.length} completed`}
          />
          <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800/80">
            {tasks.map((task) => {
              const assignee = members.find((m) => m.id === task.assigneeId);
              return (
                <li key={task.id} className="py-3 first:pt-1 last:pb-0">
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    className="flex w-full items-start gap-3 text-left cursor-pointer group"
                  >
                    {task.done ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-500" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          'text-xs font-medium leading-snug',
                          task.done
                            ? 'line-through text-slate-400 dark:text-slate-500'
                            : 'text-slate-900 dark:text-slate-100'
                        )}
                      >
                        {task.title}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                        {assignee?.name ?? 'Team'} · {task.priority} · Due {task.due}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>

        {/* Project Discussions & Comments */}
        <Card className="xl:col-span-4 p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Project Discussions
            </h2>
          </div>

          <div className="space-y-4">
            {discussions.map((msg) => {
              const author = members.find((m) => m.id === msg.authorId);
              return (
                <div
                  key={msg.id}
                  className="border-b border-slate-100 pb-3.5 last:border-none last:pb-0 dark:border-slate-800/80"
                >
                  <div className="flex items-center gap-2.5">
                    <Avatar
                      src={author?.avatar}
                      initials={author?.initials ?? 'EV'}
                      name={author?.name ?? 'Researcher'}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {author?.name ?? 'Dr. Elena Vance'}
                      </p>
                      <p className="text-[11px] text-slate-500 tabular-nums">
                        {msg.timestamp} · {msg.replies} replies
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {msg.body}
                  </p>
                </div>
              );
            })}
          </div>

          <form onSubmit={handlePost} className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex gap-2">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
            />
            <button
              type="submit"
              aria-label="Post comment"
              className="rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </Card>

        {/* Activity Feed */}
        <Card className="xl:col-span-3 p-5 sm:p-6">
          <SectionTitle
            title="Activity Feed"
            subtitle="Recent lab events"
          />
          <ol className="mt-4 space-y-3.5">
            {activities.map((ev) => (
              <li key={ev.id} className="text-xs leading-relaxed">
                <p className="text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {ev.actor}
                  </span>{' '}
                  {ev.action}{' '}
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    {ev.subject}
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                  {ev.timestamp}
                </p>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </div>
  );
}
