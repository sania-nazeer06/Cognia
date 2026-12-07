import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CaregiverSidebar } from '../components/layout/CaregiverSidebar';
import { CaregiverHeader } from '../components/layout/CaregiverHeader';
import { AccessibilityBar } from '../components/common/AccessibilityBar';
import { MaterialIcon } from '../components/common/MaterialIcon';
import { useCognia } from '../context/CogniaContext';

export const CaregiverDashboard: React.FC = () => {
  const { t } = useTranslation();
  const {
    routineSchedule,
    toggleRoutineStatus,
    caregiverNotes,
    addCaregiverNote,
    devices,
  } = useCognia();

  const [newNoteContent, setNewNoteContent] = useState('');
  const [newNoteMood, setNewNoteMood] = useState<'Peaceful' | 'Active' | 'Gentle' | 'Needs Rest'>('Peaceful');
  const [showAddNote, setShowAddNote] = useState(false);

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteContent.trim()) return;
    addCaregiverNote(newNoteContent.trim(), newNoteMood);
    setNewNoteContent('');
    setShowAddNote(false);
  };

  const getRoutineInfo = (id: string, fallbackTitle: string, fallbackDetail: string) => {
    switch (id) {
      case 'r1':
        return {
          title: t('caregiver.routines_data.waking'),
          detail: t('caregiver.routines_data.waking_detail'),
        };
      case 'r2':
        return {
          title: t('caregiver.routines_data.breakfast'),
          detail: t('caregiver.routines_data.breakfast_detail'),
        };
      case 'r3':
        return {
          title: t('caregiver.routines_data.mind_game'),
          detail: t('caregiver.routines_data.mind_game_detail'),
        };
      case 'r4':
        return {
          title: t('caregiver.routines_data.tea'),
          detail: t('caregiver.routines_data.tea_detail'),
        };
      case 'r5':
        return {
          title: t('caregiver.routines_data.walk'),
          detail: t('caregiver.routines_data.walk_detail'),
        };
      case 'r6':
        return {
          title: t('caregiver.routines_data.medication'),
          detail: t('caregiver.routines_data.medication_detail'),
        };
      default:
        return { title: fallbackTitle, detail: fallbackDetail };
    }
  };

  const completedRoutines = routineSchedule.filter((r) => r.status === 'completed').length;
  const adherenceRate = Math.round((completedRoutines / routineSchedule.length) * 100);

  return (
    <div className="min-h-screen bg-surface">
      <AccessibilityBar />
      <CaregiverSidebar />
      <CaregiverHeader />

      <div className="md:pl-72 pt-18">
        <main className="w-full px-4 sm:px-6 md:px-gutter py-8 max-w-7xl mx-auto">
          {/* TOP PATIENT PROFILE BANNER */}
          <section className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-md border border-outline-variant/30 mb-8 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Senior Photo & Identity */}
              <div className="lg:col-span-7 flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shadow-md border-2 border-surface-container-lowest shrink-0">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDennNK2Zsg4shJu1cHW3Hho3O_s6bf3rP9xLpf7rKHlo28F20p2axppCGliq9SWLre6nKqk-ud7fKREHRZBzt2fGTwvq0g9bJK5fDBPA_CSwUbsR3CBWxqkSYyD2Zhn5G3EDuDGwiMcSVh1WyFTWLUhP_avhboSLXSAePdsypEjTEtzxVbK-ajDwIPnfdOLUz08AOM83KzsFtxBvWaskspTQwwmOtwG9gNyuHX-Y"
                    alt="Warm portrait of Meera Raman in Bengaluru"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-1.5 right-1.5 w-4 h-4 rounded-full bg-secondary ring-2 ring-surface-container-lowest" />
                </div>

                <div className="text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-secondary text-xs font-bold uppercase mb-1">
                    <MaterialIcon name="elderly" size={16} />
                    <span>{t('caregiver.active_senior_circle')}</span>
                  </div>
                  <h1 className="font-headline text-headline-lg text-on-surface font-bold">
                    {t('caregiver.patient_name')}
                  </h1>
                  <p className="font-sans text-body-sm text-on-surface-variant mt-0.5">
                    {t('caregiver.patient_sub')}
                  </p>

                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-surface-container text-xs font-semibold text-primary">
                      <MaterialIcon name="schedule" size={16} /> {t('caregiver.last_active')}
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-secondary-container/60 text-xs font-semibold text-secondary">
                      <MaterialIcon name="favorite" size={16} /> {t('caregiver.peaceful_rhythm')}
                    </span>
                    <NavLink
                      to="/elder"
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors shadow-2xs"
                    >
                      <MaterialIcon name="visibility" size={16} /> {t('caregiver.senior_view')}
                    </NavLink>
                  </div>
                </div>
              </div>

              {/* Vitals & Cognitive Stability Cards */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-semibold text-secondary">
                    <span>{t('caregiver.routine_adherence')}</span>
                    <MaterialIcon name="insights" size={18} />
                  </div>
                  <div className="my-2">
                    <div className="font-sans text-2xl font-bold text-primary">{adherenceRate}%</div>
                    <div className="text-xs text-on-surface-variant">
                      {t('caregiver.completed_today', { completed: completedRoutines, total: routineSchedule.length })}
                    </div>
                  </div>
                  <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                    <div className="bg-primary h-full rounded-full" style={{ width: `${adherenceRate}%` }} />
                  </div>
                </div>

                <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-semibold text-secondary">
                    <span>{t('caregiver.mind_game_focus')}</span>
                    <MaterialIcon name="psychology" size={18} />
                  </div>
                  <div className="my-2">
                    <div className="font-sans text-2xl font-bold text-secondary">
                      {t('caregiver.focus_steady')}
                    </div>
                    <div className="text-xs text-on-surface-variant">
                      {t('caregiver.focus_sub')}
                    </div>
                  </div>
                  <div className="text-[11px] text-primary font-bold">
                    {t('caregiver.unpressured_100')}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* TELEMETRY & MESH NETWORK STATUS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-3 bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/30">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <MaterialIcon name="hub" size={22} className="text-primary" />
                  <h3 className="font-sans text-sm font-bold text-on-surface uppercase tracking-wider">
                    {t('caregiver.mesh_title')}
                  </h3>
                </div>
                <span className="text-xs text-secondary font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  {t('caregiver.mesh_sub')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {devices.map((dev) => (
                  <div key={dev.id} className="p-4 rounded-xl bg-surface-container-low flex items-center justify-between">
                    <div>
                      <div className="font-sans text-sm font-bold text-on-surface">{dev.name}</div>
                      <div className="text-xs text-on-surface-variant">{dev.location}</div>
                      <div className="text-[11px] text-outline mt-1">Battery: {dev.battery} • {dev.lastPing}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
                      {dev.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ROUTINE SCHEDULE & CAREGIVER NOTES SPLIT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* LEFT: TODAY'S ROUTINE REMINDERS (7 Columns) */}
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-6 shadow-md border border-outline-variant/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center">
                      <MaterialIcon name="event_available" size={24} />
                    </div>
                    <div>
                      <h3 className="font-headline text-headline-sm text-on-surface font-semibold">
                        {t('caregiver.routines_title')}
                      </h3>
                      <p className="font-sans text-xs text-on-surface-variant">
                        {t('caregiver.routines_sub')}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-primary px-3 py-1 rounded-full bg-surface-container">
                    {t('caregiver.routines_complete_pill', { completed: completedRoutines, total: routineSchedule.length })}
                  </span>
                </div>

                {/* Routine List */}
                <div className="flex flex-col gap-3">
                  {routineSchedule.map((routine) => {
                    const info = getRoutineInfo(routine.id, routine.title, routine.detail);
                    return (
                      <div
                        key={routine.id}
                        className={`p-4 rounded-xl flex items-center justify-between transition-all border ${
                          routine.status === 'completed'
                            ? 'bg-surface-container-low/60 border-outline-variant/20'
                            : 'bg-surface-container-lowest border-outline-variant/40 hover:bg-surface-container-low'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                              routine.status === 'completed'
                                ? 'bg-secondary-container text-on-secondary-container'
                                : 'bg-primary-fixed text-on-primary-fixed-variant'
                            }`}
                          >
                            <MaterialIcon name={routine.icon} size={22} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-sans text-xs font-bold text-secondary">
                                {routine.time}
                              </span>
                              <span className="text-[10px] px-2 py-0.2 rounded-full bg-surface-container text-outline font-medium">
                                {routine.category}
                              </span>
                            </div>
                            <div
                              className={`font-sans text-sm font-bold ${
                                routine.status === 'completed'
                                  ? 'line-through text-on-surface-variant'
                                  : 'text-on-surface'
                              }`}
                            >
                              {info.title}
                            </div>
                            <div className="text-xs text-on-surface-variant mt-0.5">{info.detail}</div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleRoutineStatus(routine.id)}
                          className={`p-2.5 rounded-xl transition-colors cursor-pointer shrink-0 ${
                            routine.status === 'completed'
                              ? 'bg-secondary text-on-secondary'
                              : 'bg-surface-container hover:bg-secondary-container text-outline'
                          }`}
                          title="Toggle Routine Completion"
                        >
                          <MaterialIcon name="check" size={20} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-surface-container-high flex items-center justify-between text-xs text-on-surface-variant flex-wrap gap-2">
                <span>{t('caregiver.sync_silent_note')}</span>
                <span className="text-primary font-bold cursor-pointer hover:underline">
                  {t('caregiver.add_task')}
                </span>
              </div>
            </div>

            {/* RIGHT: CAREGIVER NOTES & OBSERVATIONS (5 Columns) */}
            <div className="lg:col-span-5 bg-surface-container-lowest rounded-2xl p-6 shadow-md border border-outline-variant/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed font-bold flex items-center justify-center">
                      <MaterialIcon name="forum" size={24} />
                    </div>
                    <div>
                      <h3 className="font-headline text-headline-sm text-on-surface font-semibold">
                        {t('caregiver.care_circle_notes')}
                      </h3>
                      <p className="font-sans text-xs text-on-surface-variant">
                        {t('caregiver.family_observations')}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAddNote(!showAddNote)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-colors cursor-pointer"
                  >
                    <MaterialIcon name={showAddNote ? 'close' : 'add'} size={18} />
                    <span>{showAddNote ? t('common.cancel') : t('caregiver.add_note_btn')}</span>
                  </button>
                </div>

                {/* ADD NOTE FORM */}
                {showAddNote && (
                  <form onSubmit={handleCreateNote} className="mb-6 p-4 rounded-xl bg-surface-container-low border border-outline-variant/40 animate-fade-in">
                    <label className="block text-xs font-bold text-on-surface-variant mb-2">
                      {t('caregiver.record_observation')}
                    </label>
                    <textarea
                      rows={3}
                      value={newNoteContent}
                      onChange={(e) => setNewNoteContent(e.target.value)}
                      placeholder={t('caregiver.placeholder_note')}
                      className="w-full p-3 rounded-xl border border-outline-variant bg-surface-container-lowest text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary mb-3"
                    />

                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-1.5 text-xs">
                        <span className="font-bold text-on-surface-variant">{t('caregiver.mood_label')}</span>
                        {(['Peaceful', 'Active', 'Gentle', 'Needs Rest'] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setNewNoteMood(m)}
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                              newNoteMood === m
                                ? 'bg-secondary text-on-secondary'
                                : 'bg-surface-container text-on-surface-variant'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>

                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container cursor-pointer"
                      >
                        {t('caregiver.save_note_btn')}
                      </button>
                    </div>
                  </form>
                )}

                {/* NOTES FEED */}
                <div className="flex flex-col gap-4">
                  {caregiverNotes.map((note) => (
                    <div
                      key={note.id}
                      className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div>
                          <span className="font-bold text-on-surface">{note.author}</span>
                          <span className="text-on-surface-variant ml-1.5">({note.role})</span>
                        </div>
                        <span className="text-[11px] text-outline">{note.timestamp}</span>
                      </div>

                      <p className="font-sans text-xs text-on-surface leading-relaxed">
                        {note.content}
                      </p>

                      {note.moodTag && (
                        <div className="flex justify-start">
                          <span className="px-2 py-0.5 rounded-full bg-secondary-container text-secondary text-[10px] font-bold">
                            {t('caregiver.mood_label')} {note.moodTag}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-surface-container-high text-center">
                <span className="text-xs text-outline">
                  {t('caregiver.privacy_footer')}
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
