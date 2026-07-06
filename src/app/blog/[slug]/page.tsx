import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, User, ChevronRight, BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CLINIC_INFO, DOCTORS } from '@/lib/utils';
import { BLOG_POSTS } from '../page';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

function findPostBySlug(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = findPostBySlug(slug);

  if (!post) {
    return {
      title: `Article Not Found — ${CLINIC_INFO.name}`,
    };
  }

  return {
    title: `${post.title} | ${CLINIC_INFO.name} Health Blog`,
    description: post.excerpt,
  };
}

const POST_CONTENTS: Record<string, { content: string[]; tags: string[] }> = {
  'understanding-pcod-pcos': {
    content: [
      'Polycystic Ovarian Disease (PCOD) and Polycystic Ovarian Syndrome (PCOS) are highly prevalent hormonal disorders affecting reproductive-aged women, particularly in urban India. While PCOD is a condition where ovaries produce immature or partially mature eggs due to hormonal imbalance (often leading to cyst-like formations), PCOS is a metabolic disorder that involves broader endocrine dysfunction. Understanding the distinction is the first step toward effective clinical management.',
      'Common clinical signs include irregular menstrual cycles, heavy bleeding, delayed periods, or even complete absence of periods (amenorrhea). The hormonal imbalance typically features elevated levels of male hormones (androgens), which manifests physically as excess facial and body hair growth (hirsutism), severe adult acne, and male-pattern hair thinning. Metabolic indicators include rapid weight gain (especially abdominal obesity) and difficulty losing weight, driven largely by underlying insulin resistance.',
      'Medical management at Sireesha Nursing Home involves a dual approach focusing on metabolic stabilization and ovulation restoration. For women experiencing menstrual irregularities, cyclic hormone therapy or oral contraceptive pills are often prescribed to regulate cycles and protect the uterine lining. When infertility is a concern, ovulation induction medications such as Clomiphene or Letrozole are carefully administered under ultrasound guidance to encourage mature follicle development.',
      'Lifestyle modification remains the absolute cornerstone of long-term PCOD/PCOS therapy. A structured diet emphasizing low-glycemic-index whole foods, healthy fats, and lean proteins helps stabilize blood sugar and mitigate insulin resistance. Coupled with at least 150 minutes of moderate-intensity physical activity weekly, even a modest 5-10% reduction in body weight has been clinically proven to restore natural ovulation cycles, improve fertility potential, and lower cardiovascular risk factors.',
    ],
    tags: ['PCOD', 'PCOS', 'Womens Health', 'Fertility', 'Gynecology'],
  },
  'essential-nutrition-pregnancy': {
    content: [
      'Antenatal nutrition is one of the most critical factors determining maternal well-being and neonatal developmental outcomes. During pregnancy, a woman\'s body undergoes massive physiological changes that significantly raise micro-nutrient and macro-nutrient demands. A structured, trimester-wise nutrition plan is essential to support maternal health, placental function, and fetal organ development.',
      'Key micro-nutrients required include Folic Acid (essential in the first trimester to prevent neural tube defects like spina bifida), Iron (critical in the second and third trimesters to support red blood cell expansion and prevent gestational anemia), and Calcium (vital for fetal bone mineralization and preventing maternal bone density loss). Regular supplementation of these, combined with Vitamin D3 and Docosahexaenoic Acid (DHA) for fetal brain development, forms the baseline of clinical obstetric care.',
      'Macro-nutrient distribution should focus on high-quality proteins (lean poultry, dairy, pulses, paneer) to support maternal tissue growth and placental expansion. Complex carbohydrates such as oats, brown rice, and whole grains provide sustained energy release and essential dietary fiber, which mitigates gestational constipation. Healthy fats, particularly Omega-3 fatty acids from walnuts, flaxseeds, or fish oil, are crucial for fetal neural and visual development.',
      'Pregnant women must maintain strict food safety hygiene. Avoid raw or undercooked meats, unpasteurized dairy (which carry risk of Listeriosis), and excessive caffeine intake, which is linked to low birth weight. Staying hydrated with clean, filtered water, tender coconut water, and home-cooked soups helps maintain amniotic fluid volume and supports circulatory changes. Dr. Asma Tabassum designs individual meal charts tailored to clinical blood profiles.',
    ],
    tags: ['Pregnancy', 'Nutrition', 'Maternity Care', 'Dietetics', 'Obstetrics'],
  },
  'managing-diabetes-lifestyle': {
    content: [
      'Diabetes Mellitus is a chronic metabolic disorder characterized by elevated blood glucose levels, resulting from defects in insulin secretion, insulin action, or both. Managing diabetes successfully requires an integrated clinical protocol that extends far beyond daily oral hypoglycemic agents or insulin injections. Lifestyle modification is not merely supportive; it is a primary therapeutic intervention.',
      'Dietary management is centered on carbohydrate consistency and quality. Patients are advised to transition from simple refined sugars (white bread, white rice, sweets) to complex carbohydrates rich in dietary fiber. Foods with a low Glycemic Index (GI), such as whole wheat, legumes, green leafy vegetables, and whole fruits (in moderation), slow down glucose absorption, preventing sharp postprandial blood sugar spikes. Incorporating lean protein and healthy monounsaturated fats helps promote satiety.',
      'Physical activity plays a crucial role in enhancing insulin sensitivity at the skeletal muscle level. Regular aerobic exercise, such as brisk walking for 30 minutes at least five days a week, stimulates glucose uptake by muscle cells independent of insulin. Resistance training, when clinically safe, helps build muscle mass, which acts as a metabolic sink for excess glucose. Exercise also aids in blood pressure control and lipid profile improvement.',
      'Long-term glycaemic control requires strict adherence to self-monitoring of blood glucose (SMBG). Regular home glucose checks, coupled with three-monthly HbA1c tests, help evaluate therapeutic efficacy and guide treatment adjustments. Under the care of Dr. Ganga Kiran, patients receive personalized targets and metabolic coaching, preventing long-term diabetic complications such as neuropathy, retinopathy, and cardiovascular events.',
    ],
    tags: ['Diabetes', 'Diabetology', 'Endocrine Health', 'Lifestyle Medicine', 'Wellness'],
  },
  'benefits-laparoscopic-surgery': {
    content: [
      'Laparoscopic surgery, commonly referred to as keyhole or minimally invasive surgery, has revolutionized therapeutic interventions in general and gynecological surgery. Unlike conventional open surgery which requires long abdominal incisions to expose internal organs, laparoscopy utilizes a high-definition camera (laparoscope) and specialized instruments inserted through miniature incisions, typically measuring 5 to 10 millimeters.',
      'The clinical benefits of laparoscopy are substantial. Firstly, smaller incisions result in significantly less tissue trauma and muscle transection, which translates directly to reduced post-operative pain and minimized requirement for narcotic analgesics. Secondly, the laparoscope provides the surgeon with a magnified, high-resolution view of the anatomical field, allowing for precise dissection, minimal blood loss, and lower risk of wound contamination.',
      'For patients, the recovery pathway is remarkably accelerated. Most laparoscopic procedures, such as diagnostic fertility scans, appendectomy, or gallbladder removal, allow patients to be mobilized on the same day and discharged within 24 to 48 hours. The return to normal daily work activities is typically completed within 10 to 14 days, compared to the 4 to 6 weeks required after traditional open surgery. Minimal scar formation also offers cosmetic advantages.',
      'At Sireesha Nursing Home, our modern operation theatres are equipped with advanced laparoscopy towers and safety instrumentation. Dr. Ganga Sireesha (for gynecological surgeries) and Dr. A Nagendra Prasad (for general surgeries) have performed hundreds of laparoscopic procedures. Every surgical candidate undergoes detailed pre-operative evaluation to determine if a minimally invasive approach is appropriate for their condition.',
    ],
    tags: ['Laparoscopy', 'Keyhole Surgery', 'Appendectomy', 'Gynecology', 'General Surgery'],
  },
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = findPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const details = POST_CONTENTS[post.slug];
  const doctor = DOCTORS.find((d) => d.fullName === post.author);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Back Navigation ── */}
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-teal-600"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            Back to Blog
          </Link>
        </div>
      </div>

      {/* ── Article Layout ── */}
      <section className="py-10 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Main Content (Left) */}
            <article className="lg:col-span-8 space-y-6 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
              {/* Header metadata */}
              <div className="space-y-4">
                <Badge className="bg-teal-50 text-teal-700 border border-teal-200">
                  {post.category}
                </Badge>
                <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl md:text-4xl leading-tight">
                  {post.title}
                </h1>
                <div className="flex items-center gap-4 text-sm text-slate-500 pt-2">
                  <span className="flex items-center gap-1.5">
                    <User className="size-4 text-gray-400" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="size-4 text-gray-400" />
                    {post.date}
                  </span>
                </div>
              </div>

              <Separator />

              {/* Cover visual gradient */}
              <div className={`h-[240px] rounded-xl bg-gradient-to-r ${post.gradient} opacity-90 relative overflow-hidden flex items-center justify-center text-white`}>
                <BookOpen className="size-16 opacity-25" />
              </div>

              {/* Body Text */}
              <div className="space-y-5 text-slate-600 leading-relaxed text-base pt-4">
                {details?.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <Separator className="mt-8" />

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {details?.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-500 border border-slate-100"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </article>

            {/* Sidebar (Right) */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Author Card */}
              {doctor && (
                <Card className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white">
                  <div className="h-2 bg-teal-600" />
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="relative mx-auto size-24 overflow-hidden rounded-full border border-slate-100 shadow-sm bg-teal-50">
                      <Image
                        src={doctor.photoUrl}
                        alt={doctor.fullName}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">{doctor.fullName}</h4>
                      <p className="text-xs text-teal-600 font-semibold mt-0.5">{doctor.specialization}</p>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">{doctor.qualification}</p>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Consult with {doctor.fullName} directly at our Chanda Nagar clinic. Available for appointment bookings.
                    </p>
                    <div className="pt-2">
                      <Link href={`/doctors/${doctor.slug}`} className="block">
                        <Button className="w-full gap-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs py-4">
                          View Doctor Profile
                          <ChevronRight className="size-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Clinic Banner */}
              <Card className="border-0 shadow-lg rounded-2xl bg-gradient-to-br from-teal-700 to-teal-800 text-white p-6">
                <h3 className="font-bold text-lg">Sireesha Nursing Home</h3>
                <p className="text-xs text-teal-100 mt-2 leading-relaxed">
                  Providing quality multi-specialty care in Chanda Nagar, Hyderabad. In-house pharmacy and diagnostic imaging available.
                </p>
                <div className="mt-5 space-y-3">
                  <Link href="/appointments/book" className="block">
                    <Button className="w-full bg-white text-teal-800 hover:bg-teal-50 rounded-lg text-xs font-semibold py-4 shadow-md border-none">
                      Book Appointment
                    </Button>
                  </Link>
                </div>
              </Card>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
