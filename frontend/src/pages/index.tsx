import React from 'react';
import Head from 'next/head';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Head>
        <title>m2mLogger | Industrial IoT & Remote Monitoring</title>
        <meta name="description" content="End-to-end industrial IoT remote monitoring solutions. Hardware and Cloud platforms for Environment, Solar, and Cold Storage." />
      </Head>

      {/* Navigation (Streamlined Information Architecture) */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 font-bold text-2xl text-blue-800">
              m2mLogger
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
              <a href="#hardware" className="hover:text-blue-600">Hardware</a>
              <a href="#software-clouds" className="hover:text-blue-600">Software Clouds</a>
              <a href="#industry" className="hover:text-blue-600">Industry Solutions</a>
              <a href="#resources" className="hover:text-blue-600">Resources</a>
            </div>
            <div className="flex">
              <button className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 transition">
                Request a Demo
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section: Visualizing the End-to-End Ecosystem */}
      <section className="relative bg-white pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            
            {/* Hero Copy */}
            <div className="mb-12 lg:mb-0">
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
                <span className="block">Industrial IoT Solutions</span>
                <span className="block text-blue-600">For Your Enterprise</span>
              </h1>
              <p className="mt-3 max-w-md mx-auto text-lg text-slate-500 sm:text-xl md:mt-5 md:max-w-3xl lg:mx-0">
                End-to-end remote monitoring. From field-ready LogPRO® data loggers to real-time analytics on the EnviroFRONT® cloud. 
              </p>
              
              {/* High-Conversion CTAs */}
              <div className="mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
                <button className="w-full sm:w-auto flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg">
                  Request a Demo
                </button>
                <button className="w-full sm:w-auto mt-3 sm:mt-0 flex items-center justify-center px-8 py-3 border border-slate-300 text-base font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 md:py-4 md:text-lg">
                  Download Technical Specs
                </button>
              </div>
            </div>

            {/* Hero Image: Hardware + Dashboard Mockup side-by-side */}
            <div className="relative">
              <div className="bg-slate-200 rounded-xl shadow-2xl overflow-hidden border border-slate-300 aspect-w-16 aspect-h-9 flex items-center justify-center relative">
                {/* PLACEHOLDER FOR STATIC IMAGE MOCKUP 
                  This is where you place the high-quality photo of the LogPRO hardware 
                  sitting next to the EnviroFRONT software dashboard.
                */}
                <div className="text-center p-6">
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Static Mockup Area</p>
                  <p className="text-slate-600 mt-2">Insert 3D Render of LogPRO Hardware + EnviroFRONT UI Mockup Here</p>
                </div>
                <img 
                  src="/api/placeholder/800/600" 
                  alt="LogPRO Data Logger positioned next to an EnviroFRONT cloud dashboard interface" 
                  className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-20"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Milestones Section */}
      <section className="bg-blue-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
            <div>
              <p className="text-4xl font-extrabold text-white">Made in India</p>
              <p className="mt-2 text-sm font-medium text-blue-200">Manufacturing Status</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-white">29+</p>
              <p className="mt-2 text-sm font-medium text-blue-200">Industries Served</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-white">53+</p>
              <p className="mt-2 text-sm font-medium text-blue-200">Deployed Sites</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-white">ISO</p>
              <p className="mt-2 text-sm font-medium text-blue-200">Certified Quality</p>
            </div>
          </div>
        </div>
      </section>

      {/* Software Clouds Section */}
      <section id="software-clouds" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900">Dedicated Software Clouds</h2>
            <p className="mt-4 text-lg text-slate-500">
              Purpose-built dashboards providing live data streams for instant anomaly detection and strict regulatory compliance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* EnviroFRONT */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-slate-200 hover:shadow-xl transition">
              <div className="h-48 bg-slate-200 relative flex items-center justify-center">
                <span className="text-slate-500 font-medium">EnviroFRONT Dashboard Mockup</span>
                <img src="/api/placeholder/400/300" alt="EnviroFRONT Mockup" className="absolute inset-0 w-full h-full object-cover opacity-30" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">EnviroFRONT®</h3>
                <p className="text-slate-600 mb-4 text-sm">Real-time environment & pollution monitoring platform. Built strictly for CPCB/SPCB regulatory compliance.</p>
                <a href="#" className="text-blue-600 font-semibold text-sm hover:underline">View Features &rarr;</a>
              </div>
            </div>

            {/* SolarFRONT */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-slate-200 hover:shadow-xl transition">
              <div className="h-48 bg-slate-200 relative flex items-center justify-center">
                <span className="text-slate-500 font-medium">SolarFRONT Dashboard Mockup</span>
                <img src="/api/placeholder/400/300" alt="SolarFRONT Mockup" className="absolute inset-0 w-full h-full object-cover opacity-30" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">SolarFRONT</h3>
                <p className="text-slate-600 mb-4 text-sm">Manage generation of Distributed Solar PV plants. Increase plant uptime and slash field visit man-hours.</p>
                <a href="#" className="text-blue-600 font-semibold text-sm hover:underline">View Features &rarr;</a>
              </div>
            </div>

            {/* OCEMS / WebFRONT */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-slate-200 hover:shadow-xl transition">
              <div className="h-48 bg-slate-200 relative flex items-center justify-center">
                <span className="text-slate-500 font-medium">WebFRONT Dashboard Mockup</span>
                <img src="/api/placeholder/400/300" alt="WebFRONT Mockup" className="absolute inset-0 w-full h-full object-cover opacity-30" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">WebFRONT</h3>
                <p className="text-slate-600 mb-4 text-sm">Versatile Machine-to-Machine cloud. Bring operational transparency to cold-storage and water treatment facilities.</p>
                <a href="#" className="text-blue-600 font-semibold text-sm hover:underline">View Features &rarr;</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / CTA Area */}
      <footer className="bg-slate-900 py-12 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Ready to bring your metrics online?</h2>
        <button className="bg-blue-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-500 transition">
          Contact Engineering Sales
        </button>
        <p className="mt-8 text-slate-400 text-sm">© 2026 m2mLogger. All rights reserved.</p>
      </footer>
    </div>
  );
}