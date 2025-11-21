import React, { useEffect, useState } from 'react';

type Job = { id: number; title: string; company: string; location: string };

export default function JobRecommendations(): JSX.Element {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/jobs.json')
      .then((res) => {
        if (!res.ok) throw new Error('Network response not ok');
        return res.json();
      })
      .then((d) => setJobs(d.jobs || []))
      .catch((err) => {
        console.error('Failed to load jobs:', err);
        setJobs([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Job Recommendations</h1>

      {loading ? (
        <div>Loading job recommendations…</div>
      ) : jobs.length === 0 ? (
        <div>No job recommendations available.</div>
      ) : (
        <ul className="space-y-3">
          {jobs.map((j) => (
            <li key={j.id} className="p-4 border rounded shadow-sm">
              <div className="font-medium">{j.title}</div>
              <div className="text-sm text-gray-600">
                {j.company} — {j.location}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
