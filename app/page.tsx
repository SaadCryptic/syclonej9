"use client"; // <--- THIS LINE FIXES THE ERROR
import React from 'react';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-white dark:bg-black font-sans overflow-hidden">
      
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/logo.png" 
          alt="SycloneJ9 Background" 
          className="w-full h-full object-cover opacity-10 dark:opacity-20 blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-white/90 dark:from-black/80 dark:via-black/50 dark:to-black/90"></div>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center justify-between py-24 px-8 sm:items-start max-w-5xl mx-auto min-h-screen">
        
        {/* HEADER */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter text-black dark:text-white drop-shadow-md">
            SYCLONE<span className="text-emerald-500">J9</span>
          </span>
        </div>

        {/* HERO SECTION */}
        <div className="flex flex-col items-center gap-8 text-center sm:items-start sm:text-left mt-10 sm:mt-0">
          <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight text-black dark:text-zinc-50 sm:text-6xl drop-shadow-xl">
            Forge Your <span className="text-emerald-500">Vitality</span> today.
          </h1>
          <p className="max-w-lg text-lg leading-8 text-zinc-700 dark:text-zinc-300 font-medium">
            Stop waiting. Join the elite community of movers and lifters at SycloneJ9. 
            Open 24/7 with expert trainers ready to guide you.
          </p>
        </div>

        {/* --- HERE ARE THE BUTTON TAGS CHANGED TO LINK TAGS --- */}
        <div className="flex w-full flex-col gap-4 text-base font-medium sm:flex-row sm:w-auto mt-10 sm:mt-0">
          {/* Changed from <button onClick...> to <a href="/membership"> */}
          <a
            href="/membership"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-600 text-white px-8 hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-500/30 sm:w-auto"
          >
            Start Free Trial
          </a>
          
          {/* Changed from <button onClick...> to <a href="/schedule"> */}
          <a
            href="/schedule"
            className="flex h-12 w-full items-center justify-center rounded-full border border-black/10 bg-white/50 backdrop-blur-sm px-8 hover:bg-black/10 dark:border-white/10 dark:bg-black/50 dark:text-white dark:hover:bg-white/10 transition-all sm:w-auto"
          >
            View Schedule
          </a>
        </div>

        {/* --- HERE ARE THE GRID BUTTONS CHANGED TO LINK TAGS --- */}
        <div className="mb-32 grid text-center w-full lg:mb-0 lg:grid-cols-3 lg:text-left mt-20 gap-4">
          
          {/* Link to Equipment */}
          <a 
            href="/equipments"
            className="group rounded-xl border border-black/5 bg-white/60 dark:bg-black/60 dark:border-white/5 backdrop-blur-md px-5 py-4 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-left transition-all hover:scale-105 shadow-sm"
          >
            <h2 className="mb-3 text-2xl font-semibold text-black dark:text-white">
              Equipment <span className="inline-block transition-transform group-hover:translate-x-1">-&gt;</span>
            </h2>
            <p className="m-0 text-sm opacity-70 text-black dark:text-white">
              Click to view details about equipment.
            </p>
          </a>

          {/* Link to Trainers */}
          <a 
            href="/trainers"
            className="group rounded-xl border border-black/5 bg-white/60 dark:bg-black/60 dark:border-white/5 backdrop-blur-md px-5 py-4 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-left transition-all hover:scale-105 shadow-sm"
          >
            <h2 className="mb-3 text-2xl font-semibold text-black dark:text-white">
              Trainers <span className="inline-block transition-transform group-hover:translate-x-1">-&gt;</span>
            </h2>
            <p className="m-0 text-sm opacity-70 text-black dark:text-white">
              Click to view details about trainers.
            </p>
          </a>

          {/* Link to Membership */}
          <a 
            href="/membership"
            className="group rounded-xl border border-black/5 bg-white/60 dark:bg-black/60 dark:border-white/5 backdrop-blur-md px-5 py-4 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-left transition-all hover:scale-105 shadow-sm"
          >
            <h2 className="mb-3 text-2xl font-semibold text-black dark:text-white">
              Membership <span className="inline-block transition-transform group-hover:translate-x-1">-&gt;</span>
            </h2>
            <p className="m-0 text-sm opacity-70 text-black dark:text-white">
              Click to view details about membership.
            </p>
          </a>

        </div>
      </div>
    </div>
  );
}