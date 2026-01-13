import React from "react";
import {
  HelpCircle,
  PhoneCall,
  MessageCircle,
  Mail,
  FileText,
  ShieldAlert,
  Clock,
  Upload,
  Lock,
  BookOpen,
  Download,
} from "lucide-react";

const HelpView = () => {
  const helpTopics = [
    {
      q: "How to report a cyber incident?",
      a: "Navigate to Complaints section and click 'New Complaint'. Fill the multi-step form with incident details, evidence, and submit for AI analysis.",
      category: "Reporting",
      icon: <FileText className="text-blue-400" />,
    },
    {
      q: "What types of threats can I report?",
      a: "Phishing attacks, malware infections, data breaches, social engineering, suspicious activities, network intrusions, and any cybersecurity concerns.",
      category: "Threats",
      icon: <ShieldAlert className="text-red-400" />,
    },
    {
      q: "How long does incident analysis take?",
      a: "AI analysis typically completes within 2-4 hours. Complex cases may require 24 hours. You'll receive real-time status updates.",
      category: "Timeline",
      icon: <Clock className="text-yellow-400" />,
    },
    {
      q: "What evidence should I provide?",
      a: "Screenshots, email headers, suspicious links, file samples, log files, and detailed descriptions of the incident with timestamps.",
      category: "Evidence",
      icon: <Upload className="text-green-400" />,
    },
    {
      q: "How to contact CERT-Army directly?",
      a: "Use the emergency hotline for critical incidents. For non-urgent matters, file through the portal for proper tracking and documentation.",
      category: "Contact",
      icon: <PhoneCall className="text-purple-400" />,
    },
    {
      q: "What security measures protect my data?",
      a: "End-to-end encryption, military-grade security protocols, role-based access control, and compliance with defence data protection standards.",
      category: "Security",
      icon: <Lock className="text-cyan-400" />,
    },
  ];

  const quickGuides = [
    {
      title: "Reporting Guide",
      icon: <FileText size={30} className="text-blue-400" />,
      description: "Step-by-step incident reporting",
    },
    {
      title: "Security Protocols",
      icon: <ShieldAlert size={30} className="text-green-400" />,
      description: "OPSEC and safety guidelines",
    },
    {
      title: "Download Resources",
      icon: <Download size={30} className="text-yellow-400" />,
      description: "Training materials & templates",
    },
    {
      title: "Training Modules",
      icon: <BookOpen size={30} className="text-purple-400" />,
      description: "Cybersecurity courses",
    },
  ];

  return (
    <div className="font-grot">
      <h3 className="text-4xl font-michroma text-center mb-10 text-white flex items-center justify-center gap-3">
        <HelpCircle size={36} /> Help & Support Center
      </h3>

      {/* Emergency Contacts */}
      <div className="grid grid-cols-3 gap-5 mb-8">
        <div className="bg-gradient-to-r from-red-600 to-red-800 p-6 rounded-xl text-white text-center hover:scale-105 transition-transform">
          <PhoneCall size={40} className="mx-auto mb-3" />
          <h4 className="font-bold text-lg mb-2">Emergency Hotline</h4>
          <p className="text-sm opacity-90 mb-3">24/7 Critical Support</p>
          <p className="text-xl font-michroma">+1-800-CERT-HELP</p>
          <p className="text-xs mt-2 opacity-80">
            Immediate response for critical threats
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 rounded-xl text-white text-center hover:scale-105 transition-transform">
          <MessageCircle size={40} className="mx-auto mb-3" />
          <h4 className="font-bold text-lg mb-2">Live Chat</h4>
          <p className="text-sm opacity-90 mb-3">Instant Support</p>
          <p className="text-xl font-michroma">Available 24/7</p>
          <p className="text-xs mt-2 opacity-80">
            Real-time assistance with experts
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-green-800 p-6 rounded-xl text-white text-center hover:scale-105 transition-transform">
          <Mail size={40} className="mx-auto mb-3" />
          <h4 className="font-bold text-lg mb-2">Email Support</h4>
          <p className="text-sm opacity-90 mb-3">Detailed Assistance</p>
          <p className="text-xl font-michroma">support@cert.defence.mil</p>
          <p className="text-xs mt-2 opacity-80">Response within 4 hours</p>
        </div>
      </div>

      {/* Knowledge Base */}
      <div className="mb-8">
        <h4 className="text-2xl font-michroma text-white mb-6 flex items-center gap-2">
          <BookOpen size={24} /> Knowledge Base
        </h4>
        <div className="grid grid-cols-2 gap-5">
          {helpTopics.map((topic, index) => (
            <div
              key={index}
              className="p-5 rounded-xl shadow-lg text-white bg-[#171717] border border-white/10 hover:bg-white/5 transition-all"
            >
              <div className="flex items-start gap-3 mb-3">
                {topic.icon}
                <span className="text-sm bg-blue-600 px-2 py-1 rounded">
                  {topic.category}
                </span>
              </div>
              <p className="font-bold text-lg mb-2">{topic.q}</p>
              <p className="text-white/80 text-sm leading-relaxed">{topic.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Guides */}
      <div className="mb-8">
        <h4 className="text-2xl font-michroma text-white mb-6">Quick Guides</h4>
        <div className="grid grid-cols-4 gap-4">
          {quickGuides.map((guide, index) => (
            <div
              key={index}
              className="bg-[#171717] p-5 rounded-xl border border-white/10 text-center cursor-pointer hover:bg-white/5 transition-all group"
            >
              <div className="flex justify-center mb-3 group-hover:scale-110 transition-transform">
                {guide.icon}
              </div>
              <p className="text-white font-grot font-bold mb-1">
                {guide.title}
              </p>
              <p className="text-white/60 text-sm">{guide.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-[#171717] p-6 rounded-xl border border-white/10">
        <h4 className="text-2xl font-michroma text-white mb-4">
          Frequently Asked Questions
        </h4>
        <div className="space-y-4">
          <div className="border-b border-white/10 pb-4">
            <p className="text-white font-grot font-bold mb-2">
              Is my data secure?
            </p>
            <p className="text-white/70 text-sm">
              All data is encrypted with military-grade security protocols and
              stored in secure defence servers.
            </p>
          </div>
          <div className="border-b border-white/10 pb-4">
            <p className="text-white font-grot font-bold mb-2">
              What's the response time?
            </p>
            <p className="text-white/70 text-sm">
              Critical threats: &lt;30 minutes, High priority: 2-4 hours,
              Normal: 24 hours.
            </p>
          </div>
          <div className="border-b border-white/10 pb-4">
            <p className="text-white font-grot font-bold mb-2">
              Can I report anonymously?
            </p>
            <p className="text-white/70 text-sm">
              For operational security, all reports require authentication but
              your identity is protected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpView;
