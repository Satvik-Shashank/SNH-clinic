import { HistoryTimeline } from '@/components/about/history-timeline';
import { ProcessCircle } from '@/components/about/process-circle';
import { PatientJourney } from '@/components/home/patient-journey';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Simple Page Header */}
      <section className="bg-slate-900 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Us</h1>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto px-4">
          Discover the history, mission, and dedication behind Sireesha Nursing Home.
        </p>
      </section>

      {/* History Timeline */}
      <HistoryTimeline />

      {/* Process/Features Circle */}
      <ProcessCircle />

      {/* Patient Journey */}
      <PatientJourney />
    </div>
  );
}
