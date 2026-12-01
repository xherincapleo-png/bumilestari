import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Check, X } from 'lucide-react';
import { EDUCATION_GUIDES, type EducationGuide, type ProductCategory } from '../data/content';

interface EducationSectionProps {
  onNavigateWithFilter: (sectionId: string, filter?: ProductCategory) => void;
}

export function EducationSection({ onNavigateWithFilter }: EducationSectionProps) {
  const [activeGuide, setActiveGuide] = useState<EducationGuide | null>(null);
  const [checkedHabits, setCheckedHabits] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeGuide) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveGuide(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeGuide]);

  const toggleHabit = (guideId: string, index: number) => {
    const key = `${guideId}-${index}`;
    setCheckedHabits((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getCompletedCount = (guide: EducationGuide) =>
    guide.checklist.reduce(
      (sum, _, idx) => sum + (checkedHabits[`${guide.id}-${idx}`] ? 1 : 0),
      0
    );

  return (
    <section id="edukasi" className="py-16 lg:py-24 bg-[#F4F1DE]/55 border-b border-[#1B4332]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#2D6A4F] mb-2">
            Bagian 01 · Edukasi Minim Sampah &amp; Keberlanjutan
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Tiga Langkah Dasar Menuju Gaya Hidup Minim Sampah
          </h2>
          <p className="text-base text-[#1B4332]/75 leading-relaxed">
            Pilih salah satu panduan di bawah ini untuk membaca langkah praktis yang langsung bisa diterapkan dari dapur dan ruang keluarga hari ini.
          </p>
        </div>

        {/* 3 Interactive Educational Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {EDUCATION_GUIDES.map((guide) => {
            const doneCount = getCompletedCount(guide);
            return (
              <article
                key={guide.id}
                onClick={() => setActiveGuide(guide)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveGuide(guide);
                  }
                }}
                aria-label={`Baca panduan lengkap: ${guide.title}`}
                className="group flex flex-col justify-between bg-[#F8F9FA] rounded-2xl border border-[#1B4332]/12 p-6 lg:p-7 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-[#52B788] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#1B4332]/65 mb-5">
                    <span>
                      {guide.category} · {guide.readTime}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#2D6A4F]">
                      {guide.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#1B4332] leading-snug mb-3 group-hover:text-[#2D6A4F] transition-colors">
                    {guide.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#1B4332]/75 leading-relaxed mb-6">
                    {guide.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#1B4332]/10 space-y-3">
                  <p className="text-xs font-medium text-[#2D6A4F]">
                    Dampak: {guide.impactHighlight}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] group-hover:text-[#2D6A4F] transition-colors">
                      <BookOpen className="w-4 h-4 text-[#52B788]" aria-hidden="true" />
                      <span>Baca Panduan</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>

                    {doneCount > 0 && (
                      <span className="font-mono tabular-nums text-xs text-[#2D6A4F]">
                        {doneCount}/{guide.checklist.length} aksi
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Guide Modal */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#132F23]/65 backdrop-blur-xs"
          onClick={() => setActiveGuide(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#F8F9FA] rounded-2xl border border-[#1B4332]/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-[#F8F9FA]/95 backdrop-blur-sm border-b border-[#1B4332]/10">
              <div>
                <p className="text-xs font-medium text-[#2D6A4F] mb-1">
                  Panduan {activeGuide.number} · {activeGuide.category} · {activeGuide.readTime}
                </p>
                <h3
                  id="guide-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#1B4332] leading-tight"
                >
                  {activeGuide.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Tutup panduan"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#1B4332]/70 hover:text-[#1B4332] hover:bg-[#F4F1DE] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-6 py-6 space-y-6">
              <p className="text-sm sm:text-base text-[#1B4332]/85 leading-relaxed">
                {activeGuide.intro}
              </p>

              {/* Highlighted Impact Summary */}
              <div className="rounded-xl bg-[#F4F1DE] px-4 py-3.5 text-sm text-[#1B4332] flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium">Estimasi dampak rutin:</span>
                <span className="font-mono tabular-nums font-semibold text-[#2D6A4F]">
                  {activeGuide.impactHighlight}
                </span>
              </div>

              {/* Structured Steps */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-[#1B4332]">
                  Langkah Praktis di Rumah
                </h4>
                <div className="divide-y divide-[#1B4332]/10 border-y border-[#1B4332]/10">
                  {activeGuide.steps.map((step) => (
                    <div key={step.heading} className="py-3.5">
                      <p className="text-sm font-semibold text-[#1B4332] mb-1">
                        {step.heading}
                      </p>
                      <p className="text-sm text-[#1B4332]/75 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Habit Checklist */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#1B4332]">
                    Daftar Aksi Harian Anda
                  </h4>
                  <span className="font-mono tabular-nums text-xs text-[#2D6A4F]">
                    {getCompletedCount(activeGuide)}/{activeGuide.checklist.length} selesai
                  </span>
                </div>
                <div className="space-y-2">
                  {activeGuide.checklist.map((item, idx) => {
                    const checked = Boolean(checkedHabits[`${activeGuide.id}-${idx}`]);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleHabit(activeGuide.id, idx)}
                        className={`w-full flex items-start gap-3 text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#E8F5EE] border-[#52B788]/50 text-[#1B4332]'
                            : 'bg-white border-[#1B4332]/12 text-[#1B4332]/85 hover:border-[#52B788]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#1B4332] text-[#F8F9FA]'
                              : 'border border-[#1B4332]/30 bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                        </span>
                        <span
                          className={`text-sm leading-snug ${
                            checked ? 'line-through text-[#1B4332]/65' : ''
                          }`}
                        >
                          {item}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  className="px-4 py-2.5 min-h-[42px] rounded-xl border border-[#1B4332]/15 text-sm font-medium text-[#1B4332] hover:bg-[#F4F1DE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Tutup Panduan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const action = activeGuide.recommendedAction;
                    setActiveGuide(null);
                    onNavigateWithFilter(action.targetSection, action.catalogFilter);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-xl bg-[#1B4332] text-[#F8F9FA] text-sm font-semibold hover:bg-[#132F23] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{activeGuide.recommendedAction.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
