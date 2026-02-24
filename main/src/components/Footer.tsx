import { Link } from 'react-router-dom';
import { Hexagon } from 'lucide-react';

export function Footer() {
  const columns = [
    {
      title: 'Product',
      links: [
        { name: 'CustomerOS', path: '/modules' },
        { name: 'LeadOS', path: '/modules' },
        { name: 'SocialOS', path: '/modules' },
        { name: 'AnalyticsOS', path: '/modules' },
        { name: 'NexusCore', path: '/modules' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About', path: '/about' },
        { name: 'Blog', path: '/' },
        { name: 'Careers', path: '/about' },
        { name: 'Press', path: '/' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', path: '/' },
        { name: 'Terms of Service', path: '/' },
        { name: 'Security', path: '/product' },
      ],
    },
    {
      title: 'Contact',
      links: [
        { name: 'hello@nexusops.ai', path: '/' },
        { name: 'Twitter / X', path: '/' },
        { name: 'LinkedIn', path: '/' },
        { name: 'Discord', path: '/' },
      ],
    },
  ];

  return (
    <footer className="bg-[#060A10] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 lg:gap-16">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="relative">
                <Hexagon className="w-7 h-7 text-[#00E5FF]" strokeWidth={2} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full" />
                </div>
              </div>
              <span className="text-lg font-bold font-syne text-white">NexusOps</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Your Entire Back-Office. Automated. On Demand. Making enterprise-grade efficiency accessible to SMBs globally.
            </p>
          </div>
          {columns.map(col => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">© 2026 NexusOps. Built for the future of business.</p>
          <div className="flex gap-6">
            <span className="text-xs text-gray-600 hover:text-gray-400 cursor-pointer transition-colors">Privacy</span>
            <span className="text-xs text-gray-600 hover:text-gray-400 cursor-pointer transition-colors">Terms</span>
            <span className="text-xs text-gray-600 hover:text-gray-400 cursor-pointer transition-colors">Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
