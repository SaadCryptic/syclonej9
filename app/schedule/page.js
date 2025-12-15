export default function Schedule() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black py-24 px-8">
      
      {/* Back Button */}
      <div className="w-full max-w-5xl mb-10">
        <a href="/" className="text-emerald-600 hover:underline flex items-center gap-2">
          &larr; Back to Home
        </a>
      </div>

      <div className="w-full max-w-5xl">
        <h1 className="text-4xl font-bold text-black dark:text-white mb-6">Class Schedule</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl">
          Join our high-intensity group sessions. No booking required for Gold and Platinum members.
        </p>
        
        {/* Schedule Grid */}
        <div className="grid gap-6 md:grid-cols-2">
            {/* M/W/F Schedule */}
            {['Monday', 'Wednesday', 'Friday'].map((day) => (
                <div key={day} className="p-6 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 hover:border-emerald-300 transition-colors">
                    <h2 className="text-2xl font-bold text-emerald-500 mb-4 border-b border-zinc-100 dark:border-zinc-800 pb-2">{day}</h2>
                    <ul className="space-y-4 text-zinc-600 dark:text-zinc-400">
                        <li className="flex justify-between items-center group">
                            <div>
                                <span className="font-bold text-black dark:text-white block">HIIT Bootcamp</span>
                                <span className="text-xs uppercase tracking-wide opacity-70">06:00 AM - 07:00 AM</span>
                            </div>
                            <span className="text-sm font-medium bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30 transition-colors">Coach Sarah</span>
                        </li>
                        <li className="flex justify-between items-center group">
                            <div>
                                <span className="font-bold text-black dark:text-white block">Powerlifting 101</span>
                                <span className="text-xs uppercase tracking-wide opacity-70">05:00 PM - 06:30 PM</span>
                            </div>
                            <span className="text-sm font-medium bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30 transition-colors">Coach Mike</span>
                        </li>
                        <li className="flex justify-between items-center group">
                            <div>
                                <span className="font-bold text-black dark:text-white block">Yoga Flow</span>
                                <span className="text-xs uppercase tracking-wide opacity-70">07:00 PM - 08:00 PM</span>
                            </div>
                            <span className="text-sm font-medium bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30 transition-colors">Coach David</span>
                        </li>
                    </ul>
                </div>
            ))}

            {/* T/T/S Schedule */}
            {['Tuesday', 'Thursday', 'Saturday'].map((day) => (
                <div key={day} className="p-6 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 hover:border-emerald-300 transition-colors">
                    <h2 className="text-2xl font-bold text-emerald-500 mb-4 border-b border-zinc-100 dark:border-zinc-800 pb-2">{day}</h2>
                    <ul className="space-y-4 text-zinc-600 dark:text-zinc-400">
                        <li className="flex justify-between items-center group">
                            <div>
                                <span className="font-bold text-black dark:text-white block">Functional Strength</span>
                                <span className="text-xs uppercase tracking-wide opacity-70">08:00 AM - 09:30 AM</span>
                            </div>
                            <span className="text-sm font-medium bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30 transition-colors">Coach Sa'ad</span>
                        </li>
                        <li className="flex justify-between items-center group">
                            <div>
                                <span className="font-bold text-black dark:text-white block">Boxing & Cardio</span>
                                <span className="text-xs uppercase tracking-wide opacity-70">06:00 PM - 07:00 PM</span>
                            </div>
                            <span className="text-sm font-medium bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30 transition-colors">Coach Jessica</span>
                        </li>
                    </ul>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}