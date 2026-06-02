import React from 'react';
import { Code, Folder, Globe, Database, HelpCircle, ChevronRight } from 'lucide-react';

const Home = () => {
  const cards = [
    {
      title: 'DSA',
      desc: 'Master Data Structures and Algorithms conceptually.',
      icon: <Code className="w-5 h-5 text-violet-500" />,
      iconBg: 'rgba(139, 92, 246, 0.1)'
    },
    {
      title: 'Operating Systems',
      desc: 'Master core OS concepts: processes, threads, memory management, and file systems.',
      icon: <Folder className="w-5 h-5 text-blue-500" />,
      iconBg: 'rgba(59, 130, 246, 0.1)'
    },
    {
      title: 'Computer Networks',
      desc: 'Explore TCP/IP, OSI layers, protocols, routing, and network security basics.',
      icon: <Globe className="w-5 h-5 text-emerald-500" />,
      iconBg: 'rgba(16, 185, 129, 0.1)'
    },
    {
      title: 'DBMS',
      desc: 'Learn relational database systems, SQL, normalization, indexing, and transactions.',
      icon: <Database className="w-5 h-5 text-teal-500" />,
      iconBg: 'rgba(20, 184, 166, 0.1)'
    }
  ];

  return (
    <div className="page-container bg-home">
      <h1 className="page-heading">HOME PAGE</h1>
      <p className="page-subtitle">It's a marathon to be endured, not a race to be sprinted. — Mohit Pant</p>
      
      <div className="page-content-wrapper">
        {cards.map((card, i) => (
          <div key={i} className="demo-card">
            <div className="card-info">
              <div className="card-icon-container" style={{ backgroundColor: card.iconBg }}>
                {card.icon}
              </div>
              <div>
                <h3 className="card-title">{card.title}</h3>
                <p className="card-desc">{card.desc}</p>
              </div>
            </div>
            <ChevronRight className="card-arrow w-5 h-5" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
