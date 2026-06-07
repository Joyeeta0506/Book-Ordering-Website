import React from 'react';
import { Target, Users, BookOpen, ShieldCheck, Award, GraduationCap } from 'lucide-react';

const About = () => {
  const team = [
    { name: "Joyeeta Karmakar", reg: "2303097", section: "B", role: "Frontend Developer" },
    { name: "Jyoti Kushwaha", reg: "2303100", section: "C", role: "Database Designer" },
    { name: "Nikita Singh", reg: "2303154", section: "A", role: "Backend Logic" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-purple-50/50 to-white">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase">
            <Award size={14} /> Our Journey
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-tight tracking-tighter">
            We are redefining the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              Reading Experience
            </span>
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed italic">
            "A Project Synopsis of BOOK ORDERING SYSTEM – Submitted for the partial fulfillment of BCA (2023-2026)."
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -inset-4 bg-purple-100 rounded-[3rem] rotate-3 opacity-50"></div>
          <img 
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1000" 
            alt="Library" 
            className="relative z-10 rounded-[2.5rem] shadow-2xl h-[400px] w-full object-cover"
          />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-black text-gray-900">Our Story</h2>
          <p className="text-gray-600 leading-loose text-justify">
            The <b>Book Ordering System</b> is a web-based application designed to simplify and automate the process of ordering books online. In today’s digital world, we aim to provide an efficient platform where users can browse, select, and purchase books without the need to visit physical stores.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100">
                <h4 className="font-black text-purple-600 text-2xl">50k+</h4>
                <p className="text-xs text-gray-500 font-bold uppercase">Potential Readers</p>
            </div>
            <div className="p-4 bg-pink-50 rounded-2xl border border-pink-100">
                <h4 className="font-black text-pink-600 text-2xl">100%</h4>
                <p className="text-xs text-gray-500 font-bold uppercase">Digital Automation</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter">Core Objectives</h2>
            <div className="h-1 w-20 bg-purple-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Target className="text-purple-400" />, title: "Easy Accessibility", desc: "Allows users to search and order books from anywhere using the internet." },
              { icon: <BookOpen className="text-pink-400" />, title: "Record Management", desc: "Maintaining organized records of books and customers using structured databases." },
              { icon: <ShieldCheck className="text-indigo-400" />, title: "Data Security", desc: "Ensuring confidentiality through proper login authentication mechanisms." },
            ].map((obj, index) => (
              <div key={index} className="bg-gray-800/50 border border-gray-700 p-8 rounded-[2rem] hover:bg-gray-800 transition-all group">
                <div className="mb-4 group-hover:scale-110 transition-transform">{obj.icon}</div>
                <h3 className="text-white font-bold text-xl mb-3">{obj.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{obj.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-gray-900">Developed By</h2>
          <p className="text-purple-600 font-bold mt-2">BCA Academic Session 2023-2026</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {team.map((member, index) => (
            <div key={index} className="group relative bg-white border border-purple-50 p-8 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-purple-100 transition-all text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full mx-auto mb-6 flex items-center justify-center text-purple-600 font-black text-3xl shadow-inner">
                {member.name.charAt(0)}
              </div>
              <h3 className="text-xl font-black text-gray-800">{member.name}</h3>
              <p className="text-purple-500 text-sm font-bold mb-4">{member.role}</p>
              <div className="space-y-1 pt-4 border-t border-gray-50">
                <p className="text-xs text-gray-400 font-medium">Reg No: {member.reg}</p>
                <p className="text-xs text-gray-400 font-medium">Section: {member.section}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 pb-24">
        <div className="bg-purple-50 rounded-[3rem] p-10 flex flex-col md:flex-row items-center gap-8 border border-purple-100 shadow-xl shadow-purple-50/50">
          <div className="bg-white p-4 rounded-3xl shadow-sm">
            <GraduationCap size={48} className="text-purple-600" />
          </div>
          <div className="text-center md:text-left">
            <p className="text-xs font-black text-purple-400 uppercase tracking-widest mb-1">Under the Guidance of</p>
            <h3 className="text-2xl font-black text-gray-900">Ritesh Kumar Jha</h3>
            <p className="text-gray-500 font-medium italic">Assistant Professor (CS & IT)</p>
            <p className="text-gray-400 text-xs mt-2 font-bold uppercase">Netaji Subhas University, Jamshedpur</p>
          </div>
        </div>
      </section>

      <footer className="py-10 text-center border-t border-gray-100">
        <p className="text-gray-400 text-xs font-bold uppercase tracking-tighter">
          © 2026 BookVerse Project · All Rights Reserved
        </p>
      </footer>
    </div>
  );
};

export default About;