import React from 'react'
import Counter from './Counter'

const Hero = () => {
  return (
       <section className="min-h-screen flex items-center bg-gradient-to-br from-dark to-dark2 px-6 md:px-10 py-20">
      <div className="grid md:grid-cols-2 gap-10 items-center w-full">

        {/* LEFT CONTENT */}
        <div>
          <span className="inline-block mb-4 px-2 py-1 text-sm border border-primary text-primary rounded-full">
            SYSTEM OPERATIONAL v2.4
          </span>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            FORGE YOUR <br />
            <span className="text-primary">CAREER PATH</span>
          </h1>

          <p className="mt-6 text-gray-400 max-w-xl">
            Beat ATS systems with AI-powered resume optimization.
            Get instant feedback, keyword analysis, and professional
            templates designed to land interviews.
          </p>

          <div className="mt-8 flex gap-4 flex-wrap">
            <button className="px-6 py-3 bg-primary text-gray-700 font-semibold rounded-lg neon-hover">
              ⚡ Initialize Builder
            </button>
            <button className="px-6 py-3 border border-primary text-primary rounded-lg neon-hover">
              System Specs
            </button>
          </div>

          {/* STATS */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-gray-400">

            <div>
              <p className="text-white font-bold text-xl">
                <Counter target={98} duration={1000} />%
              </p>
              <p>ATS Pass Rate</p>
            </div>

            <div>
              <p className="text-white font-bold text-xl">
                <Counter target={50} duration={1200} />K+
              </p>
              <p>Resumes Built</p>
            </div>

            <div>
              <p className="text-white font-bold text-xl">
                <Counter target={4.9} decimals={1} duration={800} /> / 5
              </p>
              <p>User Rating</p>
            </div>

            <div>
              <p className="text-white font-bold text-xl">
                &lt; <Counter target={2} duration={600} /> min
              </p>
              <p>Processing</p>
            </div>

          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="bg-dark2 p-8 rounded-2xl border border-gray-800 ">
          <p className="text-primary mb-4">LIVE ANALYSIS</p>

          <div className="flex items-center justify-center h-48">
            <div className="w-40 h-40 rounded-full border-8 border-primary flex items-center justify-center">
              <div className="text-center">
                <p className="text-4xl font-bold">
                  <Counter target={92} duration={900} />
                </p>
                <p className="text-xs text-gray-400">ATS SCORE</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400 text-sm">Keywords</p>
              <p className="text-primary font-semibold">24 / 28</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Format</p>
              <p className="text-pink-500 font-semibold">Perfect</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero