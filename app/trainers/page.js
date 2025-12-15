import React from 'react';
export default function Trainers() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black py-24 px-8">
      
      {/* Back Button */}
      <div className="w-full max-w-5xl mb-10">
        <a href="/" className="text-emerald-600 hover:underline flex items-center gap-2">
          &larr; Back to Home
        </a>
      </div>

      <div className="w-full max-w-5xl">
        <h1 className="text-4xl font-bold text-black dark:text-white mb-6">Meet The Team</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl">
          Our certified personal trainers are here to help you crush your goals, whether you are a beginner or a pro athlete.
        </p>
        
        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Trainer 1 - CEO */}
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 flex flex-col items-center text-center relative overflow-hidden">
                {/* Optional subtle background accent for CEO */}
                <div className="absolute top-0 w-full h-2 bg-emerald-500"></div>
                
                <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-4xl mb-4 border-2 border-emerald-500">
                  👑
                </div>
                <h2 className="text-xl font-bold text-black dark:text-white mb-1">Sa'ad Jamiu Olarewaju</h2>
                <span className="text-emerald-500 text-sm font-bold uppercase tracking-wide mb-4">CEO & Head Coach</span>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                   The visionary behind SycloneJ9. Renowned for functional hypertrophy and athletic development, building physiques that perform as good as they look.
                </p>
            </div>

            {/* Trainer 2 */}
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-4xl mb-4 border-2 border-emerald-500">
                  👨‍✈️
                </div>
                <h2 className="text-xl font-bold text-black dark:text-white mb-1">Mike "The Hammer"</h2>
                <span className="text-emerald-500 text-sm font-bold uppercase tracking-wide mb-4">Senior Strength Coach</span>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  Specializes in powerlifting and strength conditioning. If you want to move heavy weight safely, Mike is your guy.
                </p>
            </div>

            {/* Trainer 3 */}
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-4xl mb-4 border-2 border-emerald-500">
                  🤸‍♀️
                </div>
                <h2 className="text-xl font-bold text-black dark:text-white mb-1">Sarah Jenkins</h2>
                <span className="text-emerald-500 text-sm font-bold uppercase tracking-wide mb-4">HIIT & Mobility</span>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                   High energy and fast-paced. Sarah runs the 6 AM bootcamp classes that will leave you sweating and smiling.
                </p>
            </div>

            {/* Trainer 4 */}
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-4xl mb-4 border-2 border-emerald-500">
                  🧘‍♂️
                </div>
                <h2 className="text-xl font-bold text-black dark:text-white mb-1">David Chen</h2>
                <span className="text-emerald-500 text-sm font-bold uppercase tracking-wide mb-4">Yoga & Recovery</span>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  Focuses on injury prevention, flexibility, and recovery. Perfect for rest days or improving your range of motion.
                </p>
            </div>

             {/* Trainer 5 */}
             <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-4xl mb-4 border-2 border-emerald-500">
                  🥊
                </div>
                <h2 className="text-xl font-bold text-black dark:text-white mb-1">Jessica Jones</h2>
                <span className="text-emerald-500 text-sm font-bold uppercase tracking-wide mb-4">Boxing & Cardio</span>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  Former amateur boxer. Her classes teach discipline, technique, and cardiovascular endurance.
                </p>
            </div>

            {/* Trainer 6 */}
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-4xl mb-4 border-2 border-emerald-500">
                  🥗
                </div>
                <h2 className="text-xl font-bold text-black dark:text-white mb-1">Dr. Emily Stone</h2>
                <span className="text-emerald-500 text-sm font-bold uppercase tracking-wide mb-4">Nutritionist</span>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  Abs are made in the kitchen. Emily helps you build a sustainable meal plan that fuels your workouts.
                </p>
            </div>

        </div>
      </div>
    </div>
  );
}