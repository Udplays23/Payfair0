import { useState, useEffect } from 'react';
import { Clock, DollarSign, Briefcase, TrendingUp, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Job, TimeEntry, Payment, WageRate } from '../types';

export function WorkerDashboard() {
  const { profile, signOut } = useAuth();
  const [activeJobs, setActiveJobs] = useState<Job[]>([]);
  const [availableJobs, setAvailableJobs] = useState<Job[]>([]);
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [wageRates, setWageRates] = useState<WageRate[]>([]);
  const [activeTimeEntry, setActiveTimeEntry] = useState<TimeEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [profile]);

  const fetchData = async () => {
    if (!profile) return;

    try {
      const [jobsRes, timeEntriesRes, paymentsRes, wageRatesRes, activeTimeRes] = await Promise.all([
        supabase
          .from('jobs')
          .select('*')
          .or(`worker_id.eq.${profile.id},status.eq.open`)
          .order('created_at', { ascending: false }),
        supabase
          .from('time_entries')
          .select('*')
          .eq('worker_id', profile.id)
          .order('created_at', { ascending: false })
          .limit(10),
        supabase
          .from('payments')
          .select('*')
          .eq('worker_id', profile.id)
          .order('created_at', { ascending: false })
          .limit(10),
        supabase
          .from('wage_rates')
          .select('*')
          .eq('trade', profile.trade)
          .eq('location', profile.location),
        supabase
          .from('time_entries')
          .select('*')
          .eq('worker_id', profile.id)
          .is('clock_out', null)
          .maybeSingle(),
      ]);

      if (jobsRes.data) {
        setActiveJobs(jobsRes.data.filter((j) => j.worker_id === profile.id));
        setAvailableJobs(jobsRes.data.filter((j) => j.status === 'open' && j.worker_id === null));
      }
      if (timeEntriesRes.data) setTimeEntries(timeEntriesRes.data);
      if (paymentsRes.data) setPayments(paymentsRes.data);
      if (wageRatesRes.data) setWageRates(wageRatesRes.data);
      if (activeTimeRes.data) setActiveTimeEntry(activeTimeRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const acceptJob = async (jobId: string) => {
    try {
      const { error } = await supabase
        .from('jobs')
        .update({ worker_id: profile?.id, status: 'in_progress', started_at: new Date().toISOString() })
        .eq('id', jobId);

      if (error) throw error;
      await fetchData();
    } catch (error) {
      console.error('Error accepting job:', error);
    }
  };

  const clockIn = async (jobId: string) => {
    try {
      const { error } = await supabase.from('time_entries').insert({
        job_id: jobId,
        worker_id: profile?.id,
        clock_in: new Date().toISOString(),
      });

      if (error) throw error;
      await fetchData();
    } catch (error) {
      console.error('Error clocking in:', error);
    }
  };

  const clockOut = async () => {
    if (!activeTimeEntry) return;

    try {
      const clockOutTime = new Date();
      const clockInTime = new Date(activeTimeEntry.clock_in);
      const hoursWorked = (clockOutTime.getTime() - clockInTime.getTime()) / (1000 * 60 * 60);

      const job = activeJobs.find((j) => j.id === activeTimeEntry.job_id);
      const wageEarned = job ? hoursWorked * job.hourly_rate : 0;

      const { error } = await supabase
        .from('time_entries')
        .update({
          clock_out: clockOutTime.toISOString(),
          hours_worked: hoursWorked,
          wage_earned: wageEarned,
        })
        .eq('id', activeTimeEntry.id);

      if (error) throw error;
      await fetchData();
    } catch (error) {
      console.error('Error clocking out:', error);
    }
  };

  const totalEarnings = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const pendingEarnings = payments
    .filter((p) => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);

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
              <div className="text-sm text-gray-600">{profile?.trade}</div>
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
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-600 text-sm">Total Earnings</div>
              <DollarSign className="w-5 h-5 text-orange-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">NPR {totalEarnings.toFixed(0)}</div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-600 text-sm">Pending</div>
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">NPR {pendingEarnings.toFixed(0)}</div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-600 text-sm">Active Jobs</div>
              <Briefcase className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{activeJobs.length}</div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-600 text-sm">Avg Rate</div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">
              NPR {wageRates[0]?.avg_rate || 0}
            </div>
          </div>
        </div>

        {activeTimeEntry && (
          <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-semibold text-green-900 mb-1">
                  Currently Clocked In
                </div>
                <div className="text-green-700">
                  Started at {new Date(activeTimeEntry.clock_in).toLocaleTimeString()}
                </div>
              </div>
              <button
                onClick={clockOut}
                className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Clock Out
              </button>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Available Jobs</h2>
            <div className="space-y-4">
              {availableJobs.length === 0 ? (
                <div className="bg-white p-6 rounded-xl text-center text-gray-600">
                  No available jobs at the moment
                </div>
              ) : (
                availableJobs.map((job) => (
                  <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{job.title}</h3>
                    <p className="text-gray-600 mb-3">{job.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-gray-600">{job.location}</div>
                        <div className="text-lg font-bold text-orange-600">
                          NPR {job.hourly_rate}/hour
                        </div>
                      </div>
                      <button
                        onClick={() => acceptJob(job.id)}
                        className="px-4 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors"
                      >
                        Accept Job
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Active Jobs</h2>
            <div className="space-y-4">
              {activeJobs.length === 0 ? (
                <div className="bg-white p-6 rounded-xl text-center text-gray-600">
                  No active jobs
                </div>
              ) : (
                activeJobs.map((job) => (
                  <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{job.title}</h3>
                    <div className="text-sm text-gray-600 mb-3">{job.location}</div>
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-bold text-orange-600">
                        NPR {job.hourly_rate}/hour
                      </div>
                      {!activeTimeEntry && (
                        <button
                          onClick={() => clockIn(job.id)}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
                        >
                          Clock In
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Recent Payments</h2>
            <div className="space-y-3">
              {payments.length === 0 ? (
                <div className="bg-white p-6 rounded-xl text-center text-gray-600">
                  No payments yet
                </div>
              ) : (
                payments.slice(0, 5).map((payment) => (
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
    </div>
  );
}
