import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ArrowRight, ArrowLeft, ArrowRight as ArrowRightIcon, Facebook, Instagram, Youtube } from 'lucide-react';

const UPDATES = [
  {
    id: 1,
    image: '/images/cardiology_lab.png',
    date: 'Recent Reel',
    category: 'High-Risk Pregnancy',
    title: 'Managing Complications in High-Risk Pregnancies',
    excerpt: 'Dr. G. Sireesha shares her 22+ years of expertise on identifying and managing risks during pregnancy to ensure a safe delivery for both mother and child.',
  },
  {
    id: 2,
    image: '/images/surgery_team.png',
    date: 'Recent Reel',
    category: 'Laparoscopy',
    title: 'Understanding Minimally Invasive Gynecological Surgery',
    excerpt: 'A quick breakdown of how advanced laparoscopic techniques lead to faster recovery times and less postoperative discomfort for women’s health issues.',
  },
  {
    id: 3,
    image: '/images/pediatric_care.png',
    date: 'Recent Reel',
    category: 'Fertility',
    title: 'Navigating Your Fertility Journey with Expert Care',
    excerpt: 'Expert advice from our leading Fertility Consultant on lifestyle changes and medical interventions to support your path to parenthood.',
  }
];

export function BlogPreview() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-sm font-bold tracking-wider text-blue-700">
              Expert Insights & Reels
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mt-2 mb-4">
              Tips from Dr. Sireesha's Desk
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Stay updated with the latest women's health insights, pregnancy tips, and fertility advice straight from Dr. Ganga Sireesha's official Instagram.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://www.facebook.com/sireeshanursinghome" target="_blank" rel="noopener noreferrer" className="size-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-colors">
                <Facebook className="size-4" />
              </a>
              <a href="https://www.instagram.com/dr_sireesha_gynaecologist/reels/" target="_blank" rel="noopener noreferrer" className="size-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-pink-600 hover:text-white transition-colors">
                <Instagram className="size-4" />
              </a>
              <a href="https://www.youtube.com/channel/UCe968Cm8aez4x-SQwxpIvww" target="_blank" rel="noopener noreferrer" className="size-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-red-600 hover:text-white transition-colors">
                <Youtube className="size-4" />
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <button className="size-12 rounded-full border border-pink-500 text-pink-500 flex items-center justify-center hover:bg-pink-50 transition-colors">
              <ArrowLeft className="size-5" />
            </button>
            <button className="size-12 rounded-full border border-pink-500 text-pink-500 flex items-center justify-center hover:bg-pink-50 transition-colors">
              <ArrowRightIcon className="size-5" />
            </button>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {UPDATES.map((update) => (
            <div key={update.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group border border-slate-100 flex flex-col">
              
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={update.image} 
                  alt={update.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              
              <div className="p-8 pt-0 relative flex-1 flex flex-col">
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-t-xl -mt-5 relative z-10 w-max shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
                  <Calendar className="size-4 text-slate-400" />
                  <span className="text-xs font-bold text-slate-700">{update.date}</span>
                </div>

                <div className="mt-6 mb-4">
                  <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg">
                    {update.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 leading-tight mb-4 group-hover:text-blue-600 transition-colors">
                  {update.title}
                </h3>
                
                <p className="text-sm text-slate-500 leading-relaxed mb-8 flex-1">
                  {update.excerpt}
                </p>

                <div className="mt-auto border-t border-slate-100 pt-6">
                  <Link href="https://www.instagram.com/dr_sireesha_gynaecologist/reels/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">
                    Watch on Instagram <ArrowRight className="size-4 ml-2" />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
