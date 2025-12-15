export default function Membership() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black py-24 px-8">
      
      {/* Back Button */}
      <div className="w-full max-w-5xl mb-10">
        <a href="/" className="text-emerald-600 hover:underline flex items-center gap-2">
          &larr; Back to Home
        </a>
      </div>

      <div className="w-full max-w-5xl text-center">
        <h1 className="text-4xl font-bold text-black dark:text-white mb-6">Membership Plans</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-16 max-w-2xl mx-auto">
          No hidden fees. No long-term contracts. Just results. Choose the tier that fits your lifestyle.
        </p>
        
        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            
            {/* Plan 1: Student / Basic */}
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-200 dark:border-zinc-800 flex flex-col text-left relative overflow-hidden group hover:border-emerald-300 transition-colors">
                <h3 className="text-xl font-bold text-zinc-500 dark:text-zinc-400 mb-2">Student</h3>
                <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-bold text-black dark:text-white">₦15,000</span>
                    <span className="text-zinc-500">/mo</span>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                    Perfect for students and beginners looking for essential gym access.
                </p>
                <a href="#" className="w-full py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 font-bold text-black dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors mb-8 text-center block">
                    Choose Student
                </a>
                <div className="space-y-3">
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Includes:</p>
                    <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                        <li className="flex items-center gap-3"><span className="text-emerald-500">✓</span> Access 6AM - 10PM</li>
                        <li className="flex items-center gap-3"><span className="text-emerald-500">✓</span> Locker Room Access</li>
                        <li className="flex items-center gap-3"><span className="text-emerald-500">✓</span> Free WiFi</li>
                    </ul>
                </div>
            </div>

            {/* Plan 2: Gold / Standard (Highlighted) */}
            <div className="p-8 bg-emerald-600 rounded-3xl shadow-xl flex flex-col text-left relative transform md:-translate-y-4">
                <div className="absolute top-0 right-0 bg-black/20 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">POPULAR</div>
                <h3 className="text-xl font-bold text-emerald-100 mb-2">Gold Standard</h3>
                <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-bold text-white">₦25,000</span>
                    <span className="text-emerald-200">/mo</span>
                </div>
                <p className="text-sm text-emerald-50 mb-6">
                    Our most popular plan. Unrestricted access for the serious lifter.
                </p>
                <a href="#" className="w-full py-3 rounded-xl bg-white text-emerald-700 font-bold hover:bg-emerald-50 transition-colors mb-8 text-center block">
                    Choose Gold
                </a>
                <div className="space-y-3">
                    <p className="text-sm font-semibold text-white">Everything in Student, plus:</p>
                    <ul className="space-y-3 text-sm text-emerald-50">
                        <li className="flex items-center gap-3"><span>✓</span> 24/7 Keycard Access</li>
                        <li className="flex items-center gap-3"><span>✓</span> All Group Classes</li>
                        <li className="flex items-center gap-3"><span>✓</span> 1 Guest Pass / Month</li>
                        <li className="flex items-center gap-3"><span>✓</span> Sauna Access</li>
                    </ul>
                </div>
            </div>

            {/* Plan 3: Platinum / Elite */}
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-200 dark:border-zinc-800 flex flex-col text-left group hover:border-emerald-300 transition-colors">
                <h3 className="text-xl font-bold text-zinc-500 dark:text-zinc-400 mb-2">Platinum</h3>
                <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-bold text-black dark:text-white">₦45,000</span>
                    <span className="text-zinc-500">/mo</span>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                    The ultimate experience. Personal coaching and priority recovery.
                </p>
                <a href="#" className="w-full py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 font-bold text-black dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors mb-8 text-center block">
                    Choose Platinum
                </a>
                <div className="space-y-3">
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Everything in Gold, plus:</p>
                    <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                        <li className="flex items-center gap-3"><span className="text-emerald-500">✓</span> 2 Personal Training Sessions</li>
                        <li className="flex items-center gap-3"><span className="text-emerald-500">✓</span> Monthly Nutrition Plan</li>
                        <li className="flex items-center gap-3"><span className="text-emerald-500">✓</span> Private Locker</li>
                        <li className="flex items-center gap-3"><span className="text-emerald-500">✓</span> Towel Service</li>
                    </ul>
                </div>
            </div>

        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto text-left">
            <h2 className="text-2xl font-bold text-black dark:text-white mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
                <div className="pb-6 border-b border-zinc-200 dark:border-zinc-800">
                    <h3 className="font-semibold text-black dark:text-white mb-2">Can I freeze my membership?</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm">Yes, you can freeze your membership for up to 3 months per year for medical or travel reasons.</p>
                </div>
                <div className="pb-6 border-b border-zinc-200 dark:border-zinc-800">
                    <h3 className="font-semibold text-black dark:text-white mb-2">Is there a joining fee?</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm">We occasionally have promotions with $0 joining fee. Otherwise, there is a one-time registration fee of ₦5,000.</p>
                </div>
                <div className="pb-6 border-b border-zinc-200 dark:border-zinc-800">
                    <h3 className="font-semibold text-black dark:text-white mb-2">Can I drop in for a day?</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm">Absolutely. Day passes are available at the front desk for ₦2,000.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}