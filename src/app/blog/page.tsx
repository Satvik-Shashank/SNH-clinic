import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Calendar, User, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CLINIC_INFO } from '@/lib/utils';

export const metadata: Metadata = {
  title: `Health Blog | ${CLINIC_INFO.name}`,
  description: `Read articles and insights on pregnancy care, women's health, diabetes management, surgical treatments, and nutrition, written by our specialist doctors.`,
};

export const BLOG_POSTS = [
  {
    slug: 'understanding-pcod-pcos',
    title: 'Understanding PCOD/PCOS: Symptoms, Causes & Treatment',
    excerpt:
      'Polycystic Ovarian Syndrome affects millions of women worldwide. Learn about the early warning signs, clinical causes, and how structured lifestyle and medical management can help.',
    author: 'Dr. Ganga Sireesha',
    role: 'Gynecologist & Obstetrician',
    category: 'Women\'s Health',
    date: 'July 5, 2026',
    gradient: 'from-pink-500 to-rose-400',
  },
  {
    slug: 'essential-nutrition-pregnancy',
    title: 'Essential Nutrition During Pregnancy: A Complete Guide',
    excerpt:
      'Healthy maternal nutrition is vital for fetal growth. Discover the key micro-nutrients, daily food planning advice, and what foods to avoid during pregnancy.',
    author: 'Dr. Asma Tabassum',
    role: 'Clinical Nutritionist & Dietitian',
    category: 'Nutrition',
    date: 'June 28, 2026',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    slug: 'managing-diabetes-lifestyle',
    title: 'Managing Diabetes: Lifestyle Changes That Work',
    excerpt:
      'Diabetes management requires more than just medicines. Explore practical lifestyle modifications, physical activity targets, and glycemic index dietary adjustments.',
    author: 'Dr. Ganga Kiran',
    role: 'General Physician',
    category: 'Diabetes',
    date: 'June 15, 2026',
    gradient: 'from-teal-500 to-emerald-400',
  },
  {
    slug: 'benefits-laparoscopic-surgery',
    title: 'Benefits of Laparoscopic Surgery Over Traditional Surgery',
    excerpt:
      'Minimally invasive keyhole surgery has transformed modern therapeutics. Learn why laparoscopy offers smaller scars, reduced pain, and significantly faster recovery times.',
    author: 'Dr. A Nagendra Prasad',
    role: 'General Surgeon',
    category: 'Surgery',
    date: 'May 30, 2026',
    gradient: 'from-blue-500 to-indigo-600',
  },
] as const;

export default function BlogListingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-teal-700 via-teal-600 to-teal-800 py-16 md:py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm mb-5">
            <BookOpen className="size-7" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Health Blog
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-teal-100">
            Expert health insights and advice written by the specialists at Sireesha Nursing Home.
          </p>
        </div>
      </section>

      {/* ── Blog Grid ── */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <Card
                key={post.slug}
                className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white flex flex-col hover:-translate-y-1 transition-transform duration-300"
              >
                {/* Visual Header */}
                <div className={`h-[160px] bg-gradient-to-r ${post.gradient} relative p-6 flex flex-col justify-end text-white`}>
                  <Badge className="absolute top-4 left-4 bg-white/20 hover:bg-white/30 text-white border-none text-xs">
                    {post.category}
                  </Badge>
                  <div className="flex items-center gap-1.5 text-xs text-white/80 mt-2">
                    <Calendar className="size-3.5" />
                    {post.date}
                  </div>
                </div>

                {/* Content */}
                <CardContent className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-slate-900 leading-snug group-hover:text-teal-600">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-6">
                    {/* Author */}
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-8 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                        <User className="size-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{post.author}</p>
                        <p className="text-[10px] text-slate-400 font-medium">{post.role}</p>
                      </div>
                    </div>

                    <Link href={`/blog/${post.slug}`}>
                      <Button className="gap-1 text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 hover:text-teal-800 border-none rounded-lg px-4 py-2">
                        Read Article
                        <ArrowRight className="size-3.5" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
