import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { notifications } from '../data/notifications';

export default function NotificationsList() {
  return (
    <main className="min-h-screen bg-slate-50 py-12">
      <SEO 
        title="CBDT Notification Today, Circulars & Press Releases | KarSeva"
        description="Latest CBDT notifications, circulars, press releases & Income Tax portal updates for 2026. Official PDF links & plain-English summaries by KarSeva CAs."
        keywords="CBDT notification today, CBDT press release today, CBDT notification and circulars, Income Tax notifications 2026, ITR filing updates India, KarSeva"
        url="https://karseva.in/notifications"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#1D3557] mb-3">CBDT Notifications, Circulars &amp; Income Tax Updates (2026)</h1>
        <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
          Plain-English summaries of official Income Tax Department press releases, CBDT circulars, ITR utility releases, and due date extensions — with direct official PDF links.
        </p>
        <div className="flex flex-wrap gap-3 mb-8 text-sm">
          <Link to="/itr-filing-last-date-extension-india" className="text-[#1D3557] font-semibold underline hover:text-[#FFB400]">
            Check ITR Due Dates &amp; Late Fees
          </Link>
          <span className="text-slate-300">|</span>
          <Link to="/gst-registration-services-jaipur" className="text-[#1D3557] font-semibold underline hover:text-[#FFB400]">
            GST Registration Jaipur (₹1,499)
          </Link>
        </div>
        <div className="space-y-6">
          {notifications.map((n) => (
            <div key={n.slug} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
              <h2 className="text-xl font-semibold text-[#1D3557] mb-2">{n.title}</h2>
              <p className="text-slate-500 text-sm mb-4">{n.date}</p>
              <p className="text-slate-700 mb-4">{n.description}</p>
              <Link to={`/notifications/${n.slug}`} className="text-[#FFB400] font-semibold hover:underline">Read more</Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
