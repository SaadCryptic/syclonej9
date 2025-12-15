export default function Equipment() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black py-24 px-8">
      
      {/* Back Button */}
      <div className="w-full max-w-5xl mb-10">
        <a href="/" className="text-emerald-600 hover:underline flex items-center gap-2">
          &larr; Back to Home
        </a>
      </div>

      <div className="w-full max-w-5xl">
        <h1 className="text-4xl font-bold text-black dark:text-white mb-6">Our Equipment</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl">
          We spare no expense. Train on the best Hammer Strength, Life Fitness, and Rogue equipment available.
        </p>
        
        {/* Equipment Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Category 1: Free Weights */}
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800">
                <div className="text-4xl mb-4">🏋️‍♂️</div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-2">Free Weights Area</h2>
                <ul className="space-y-2 text-zinc-600 dark:text-zinc-400 mt-4">
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Dumbbells up to 150 lbs</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> 6 Olympic Squat Racks</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Competition Bench Press</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Deadlift Platforms</li>
                </ul>
            </div>

            {/* Category 2: Machines */}
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800">
                <div className="text-4xl mb-4">⚙️</div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-2">Strength Machines</h2>
                <ul className="space-y-2 text-zinc-600 dark:text-zinc-400 mt-4">
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Hammer Strength Plate-Loaded</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Cable Crossover Stations</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Leg Press & Hack Squat</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Selectorized Circuits</li>
                </ul>
            </div>

            {/* Category 3: Cardio */}
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800">
                <div className="text-4xl mb-4">🏃‍♂️</div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-2">Cardio Zone</h2>
                <ul className="space-y-2 text-zinc-600 dark:text-zinc-400 mt-4">
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Life Fitness Treadmills</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> StairMasters</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Concept2 Rowers</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Assault Bikes</li>
                </ul>
            </div>

            {/* Category 4: Functional */}
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800">
                <div className="text-4xl mb-4">🔥</div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-2">Functional Turf</h2>
                <ul className="space-y-2 text-zinc-600 dark:text-zinc-400 mt-4">
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> 30-yard Sprint Turf</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Kettlebells & Medicine Balls</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Battle Ropes</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-500">•</span> Plyometric Boxes</li>
                </ul>
            </div>

        </div>
      </div>
    </div>
  );
}