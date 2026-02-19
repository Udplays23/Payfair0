import { useState, useEffect } from 'react';
import { Plus, Users, DollarSign, Briefcase, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Job, Payment, Profile } from '../types';

export function EmployerDashboard() {
  const { profile, signOut } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [showCreateJob, setShowCreateJob] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [profile]);

  const fetchData = async () => {
    if (!profile) return;

    try {
      const [jobsRes, paymentsRes] = await Promise.all([
        supabase
          .from('jobs')
          .select('*')
          .eq('employer_id', profile.id)
          .order('created_at', { ascending: false }),
        supabase
          .from('payments')
          .select('*')
          .eq('employer_id', profile.id)
          .order('created_at', { ascending: false }),
      ]);

      if (jobsRes.data) setJobs(jobsRes.data);
      if (paymentsRes.data) setPayments(paymentsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalSpent = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const activeJobs = jobs.filter((j) => j.status === 'in_progress').length;
  const completedJobs = jobs.filter((j) => j.status === 'completed').length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
            PayFair
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="font-semibold text-gray-900">{profile?.full_name}</div>
              <div className="text-sm text-gray-600">Employer</div>
            </div>
            <button
              onClick={signOut}
              className="p-2 text-gray-600 hover:text-orange-600 transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Employer Dashboard</h1>
          <button
            onClick={() => setShowCreateJob(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
          >
            <Plus className="w-5 h-5" />
            Post New Job
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-600 text-sm">Total Jobs</div>
              <Briefcase className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{jobs.length}</div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-600 text-sm">Active Jobs</div>
              <Users className="w-5 h-5 text-orange-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{activeJobs}</div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-600 text-sm">Completed</div>
              <Briefcase className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{completedJobs}</div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-600 text-sm">Total Spent</div>
              <DollarSign className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">NPR {totalSpent.toFixed(0)}</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Jobs</h2>
            <div className="space-y-4">
              {jobs.length === 0 ? (
                <div className="bg-white p-6 rounded-xl text-center text-gray-600">
                  No jobs posted yet. Click "Post New Job" to get started.
                </div>
              ) : (
                jobs.map((job) => (
                  <JobCard key={job.id} job={job} onUpdate={fetchData} />
                ))
              )}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Payments</h2>
            <div className="space-y-3">
              {payments.length === 0 ? (
                <div className="bg-white p-6 rounded-xl text-center text-gray-600">
                  No payments yet
                </div>
              ) : (
                payments.slice(0, 10).map((payment) => (
                  <div key={payment.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
                    <div>
                      <div className="font-medium text-gray-900">NPR {payment.amount.toFixed(0)}</div>
                      <div className="text-sm text-gray-600">
                        {new Date(payment.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        payment.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {payment.status}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      {showCreateJob && <CreateJobModal onClose={() => setShowCreateJob(false)} onSuccess={fetchData} />}
    </div>
  );
}

function JobCard({ job, onUpdate }: { job: Job; onUpdate: () => void }) {
  const [workerProfile, setWorkerProfile] = useState<Profile | null>(null);

  useEffect(() => {
    if (job.worker_id) {
      fetchWorker();
    }
  }, [job.worker_id]);

  const fetchWorker = async () => {
    if (!job.worker_id) return;

    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', job.worker_id)
      .maybeSingle();

    if (data) setWorkerProfile(data);
  };

  const makePayment = async () => {
    const { data: timeEntries } = await supabase
      .from('time_entries')
      .select('*')
      .eq('job_id', job.id);

    if (!timeEntries || timeEntries.length === 0) {
      alert('No time entries found for this job');
      return;
    }

    const totalWageEarned = timeEntries.reduce((sum, entry) => sum + (entry.wage_earned || 0), 0);

    const { error } = await supabase.from('payments').insert({
      job_id: job.id,
      worker_id: job.worker_id,
      employer_id: job.employer_id,
      amount: totalWageEarned,
      status: 'completed',
      paid_at: new Date().toISOString(),
    });

    if (error) {
      console.error('Error creating payment:', error);
      return;
    }

    await supabase
      .from('jobs')
      .update({ status: 'completed', completed_at: new Date().toISOString() })
      .eq('id', job.id);

    onUpdate();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
        <div
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            job.status === 'open'
              ? 'bg-blue-100 text-blue-700'
              : job.status === 'in_progress'
              ? 'bg-yellow-100 text-yellow-700'
              : job.status === 'completed'
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-100 text-gray-700'
          }`}
        >
          {job.status.replace('_', ' ')}
        </div>
      </div>
      <p className="text-gray-600 mb-3">{job.description}</p>
      <div className="flex items-center justify-between text-sm">
        <div>
          <div className="text-gray-600">{job.location}</div>
          <div className="font-bold text-orange-600">NPR {job.hourly_rate}/hour</div>
        </div>
        {workerProfile && (
          <div className="text-right">
            <div className="font-medium text-gray-900">{workerProfile.full_name}</div>
            <div className="text-gray-600">{workerProfile.trade}</div>
          </div>
        )}
      </div>
      {job.status === 'in_progress' && job.worker_id && (
        <button
          onClick={makePayment}
          className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
        >
          Complete Job & Pay Worker
        </button>
      )}
    </div>
  );
}

function CreateJobModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const { profile } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tradeRequired, setTradeRequired] = useState('');
  const [location, setLocation] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [loading, setLoading] = useState(false);

  const trades = ['Mason', 'Carpenter', 'Electrician', 'Plumber', 'Painter', 'General Labor'];
  const locations = ['Kathmandu', 'Pokhara', 'Lalitpur', 'Bhaktapur', 'Biratnagar'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from('jobs').insert({
        employer_id: profile?.id,
        title,
        description,
        trade_required: tradeRequired,
        location,
        hourly_rate: parseFloat(hourlyRate),
        status: 'open',
      });

      if (error) throw error;
      onSuccess();
      onClose();
    } catch (error) {
      console.error('Error creating job:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
        >
          ×
        </button>

        <h2 className="text-3xl font-bold text-gray-900 mb-6">Post New Job</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Trade Required</label>
            <select
              value={tradeRequired}
              onChange={(e) => setTradeRequired(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
            >
              <option value="">Select trade</option>
              {trades.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
            >
              <option value="">Select location</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hourly Rate (NPR)
            </label>
            <input
              type="number"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
              min="0"
              step="1"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating...' : 'Post Job'}
          </button>
        </form>
      </div>
    </div>
  );
}
