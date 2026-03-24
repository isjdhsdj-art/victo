/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Home, 
  ScrollText, 
  Info, 
  Share2, 
  Users, 
  Youtube, 
  MessageCircle, 
  Twitter, 
  ExternalLink,
  ChevronDown,
  ShieldCheck
} from 'lucide-react';

// Assets
const BG_IMAGE = "https://cdn.discordapp.com/attachments/1482191794610503804/1485916937383841792/file_000000004ca87246a0eed85fd76fe214.png?ex=69c39b7c&is=69c249fc&hm=c4027fb962bc49bcf026a048f46af88ec6b322015532e9d33a7f8566f7811e8a&";
const LOGO_IMAGE = "https://cdn.discordapp.com/attachments/1482191794610503804/1485916936976990238/file_000000002284720abddd977a84ac1231.png?ex=69c39b7c&is=69c249fc&hm=31a630976b900e180d37234c6833702a3e1979ceaf616f9cb9cb51b1ae2ec963&";
const FOUNDERS_ICON = "https://cdn.discordapp.com/attachments/1482191794610503804/1485945355089743872/3135715.png?ex=69c3b5f4&is=69c26474&hm=b4e1d10c4744aec1bc47de0246f05c9c80c20e690fa814c67d1efee04f3d6df0&";
const JOKER_IMAGE = "https://cdn.discordapp.com/attachments/1482191794610503804/1485916518595428372/IMG_20260302_114805_165.webp?ex=69c39b19&is=69c24999&hm=2088717b46b4e88a3832f1731fc2ede62e2b0f4fd0721ef2869cd17f76469369&";
const PHARAOH_IMAGE = "https://cdn.discordapp.com/attachments/1482191794610503804/1485915737099997205/file_00000000d51872468fde329e150522eb.png?ex=69c39a5e&is=69c248de&hm=11eaa6eb8d5a422d910379fa95f19fa9f70b8f9ef17967b156cbb12727ed1f15&";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'القائمة الرئيسية', icon: <Home size={20} /> },
    { id: 'rules', label: 'القوانين', icon: <ScrollText size={20} /> },
    { id: 'about', label: 'شرح الكلان', icon: <Info size={20} /> },
    { id: 'socials', label: 'مواقعنا', icon: <Share2 size={20} /> },
    { id: 'founders', label: 'المؤوسسين', icon: <Users size={20} /> },
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-white" dir="rtl">
      {/* Background Image with Overlay */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"></div>
      </div>

      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md py-2 shadow-lg border-b border-red-900/30' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Right: Logo */}
          <div className="flex items-center gap-3">
            <img 
              src={LOGO_IMAGE} 
              alt="VEX Logo" 
              className="w-12 h-12 rounded-full border-2 border-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)]"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-bold transition-all hover:text-red-500 flex items-center gap-2 ${activeSection === item.id ? 'text-red-600 border-b-2 border-red-600 pb-1' : 'text-gray-300'}`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          {/* Left: Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-white hover:text-red-500 transition-colors"
            >
              {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 z-40 bg-black/95 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-2xl font-bold text-white hover:text-red-600 flex items-center gap-4 transition-colors"
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative z-10 pt-24 pb-20 px-4 max-w-5xl mx-auto">
        
        {/* Home Section */}
        <section id="home" className="min-h-[80vh] flex flex-col items-center justify-center text-center mb-32">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <img 
              src={LOGO_IMAGE} 
              alt="VEX Avatar" 
              className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-red-600 shadow-[0_0_50px_rgba(220,38,38,0.4)] mx-auto"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-red-600"
          >
            VEX TEAM
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl leading-relaxed font-medium"
          >
            كلان فيكس هو كلان كامل متكامل بكل شي يهدف لإنشاء صناع محتوي و مصممين و ممنتجين افضل ما يمكن و تطوريهم و هذا يعطي الفرحه لجميع الاعضاء
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 animate-bounce"
          >
            <ChevronDown size={40} className="text-red-600" />
          </motion.div>
        </section>

        {/* Rules Section */}
        <section id="rules" className="mb-32 scroll-mt-24">
          <SectionTitle title="القوانين" icon={<ScrollText className="text-red-600" />} />
          
          <div className="grid gap-8">
            <RuleCard title="⚙️ قوانين صناع المحتوي">
              <div className="space-y-4">
                <div>
                  <h4 className="text-red-500 font-bold mb-2">الالتزام والاحترافية</h4>
                  <ul className="list-disc list-inside text-gray-300 space-y-1 pr-4">
                    <li>التعامل باحترام مع جميع الاعضاء.</li>
                    <li>يمنع إساءة استخدام الشهره.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-red-500 font-bold mb-2">ارضاء المصممين و المنتجين</h4>
                  <ul className="list-disc list-inside text-gray-300 space-y-1 pr-4">
                    <li>يجب اعطاء هديه قدرها اقل شئ 70k كرديت للمصممين</li>
                    <li>يجب اعطاء هديه للممنتجين اقل شي 130k كريديت للمونتاج</li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-red-900/30">
                  <p className="text-yellow-500 text-sm font-bold">⚠️ ملاحظة: مخالفة هذه القوانين قد تؤدي إلى سحب الرتبة أو الإعفاء من صناعه محتوي بالكلان</p>
                </div>
              </div>
            </RuleCard>

            <RuleCard title="⚙️ قوانين إدارة السيرفر">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <RuleItem number="1" title="الالتزام والاحترافية" content="التعامل باحترام مع جميع الأعضاء. يمنع إساءة استخدام الصلاحيات." />
                  <RuleItem number="2" title="الصلاحيات" content="يمنع الكتم أو الطرد أو الحظر بدون سبب واضح. أي إجراء إداري يجب أن يكون مبررًا وقابلًا للمراجعة." />
                  <RuleItem number="3" title="الحياد" content="يمنع التحيّز أو تصفية الحسابات الشخصية. جميع الأعضاء سواسية أمام القوانين." />
                  <RuleItem number="4" title="التعاون الإداري" content="الالتزام بقرارات الإدارة العليا. أي خلاف إداري يُناقش داخليًا فقط." />
                </div>
                <div>
                  <RuleItem number="5" title="السرية" content="يمنع تسريب محادثات أو قرارات الإدارة. يمنع مشاركة صلاحيات أو معلومات خاصة." />
                  <RuleItem number="6" title="التواجد والمسؤولية" content="يجب التفاعل والمتابعة بقدر الإمكان. الإهمال المتكرر يعرض الإداري للمساءلة." />
                  <RuleItem number="7" title="التحذيرات والعقوبات" content="تطبيق العقوبات حسب النظام المتفق عليه. يمنع تجاوز المراحل إلا في الحالات القصوى." />
                  <div className="pt-4 border-t border-red-900/30 mt-4">
                    <p className="text-yellow-500 text-sm font-bold">⚠️ ملاحظة: مخالفة هذه القوانين قد تؤدي إلى سحب الرتبة أو الإعفاء من الإدارة</p>
                  </div>
                </div>
              </div>
            </RuleCard>

            <RuleCard title="⚖️ القواعد العامة والتعامل">
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-red-500 font-bold border-r-4 border-red-600 pr-3">أولاً: القواعد العامة</h4>
                    <ul className="space-y-3 text-gray-300">
                      <li className="flex gap-2"><span>•</span> الاحترام المتبادل: هو المبدأ الأساسي؛ يمنع منعاً باتاً استخدام الألفاظ الجارحة، المسيئة، أو الاستهزاء بالدول والمعتقدات.</li>
                      <li className="flex gap-2"><span>•</span> الخصوصية: أي خلاف يقع في "الخاص" (DM) لا تتدخل فيه الإدارة، وينطبق ذلك على الجميع (أعضاء وإداريين).</li>
                      <li className="flex gap-2"><span>•</span> الهوية الرقمية: يمنع استخدام أسماء غير لائقة أو انتحال شخصيات الطاقم الإداري (عقوبتها الحظر النهائي).</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-red-500 font-bold border-r-4 border-red-600 pr-3">💬 ثانياً: ضوابط المحادثات والنشر</h4>
                    <ul className="space-y-3 text-gray-300">
                      <li className="flex gap-2"><span>•</span> المحتوى اللائق: يمنع نشر أي محتوى مخل بالآداب أو خادش للحياء (عقوبتها الحظر النهائي).</li>
                      <li className="flex gap-2"><span>•</span> حدود النقاش: يمنع الخوض في الأمور السياسية أو الدينية منعاً باتاً لتجنب النزاعات.</li>
                      <li className="flex gap-2"><span>•</span> جودة النقاش: يجب الالتزام بضوابط النقاش البنّاء والابتعاد عن الجدال العقيم.</li>
                      <li className="flex gap-2"><span>•</span> التنظيم: يمنع الـ (Spam) أو تكرار الرسائل، كما يمنع نشر روابط السيرفرات الأخرى أو الإعلانات بكافة أشكالها.</li>
                    </ul>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-8 pt-6 border-t border-red-900/20">
                  <div className="space-y-4">
                    <h4 className="text-red-500 font-bold border-r-4 border-red-600 pr-3">🎙️ ثالثاً: القنوات الصوتية</h4>
                    <ul className="space-y-3 text-gray-300">
                      <li className="flex gap-2"><span>•</span> جودة الصوت: يجب استخدام مايكروفون واضح وغير مزعج. في حال وجود ضجيج، سيتم استبعاد العضو من الروم لحين حل المشكلة.</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-red-500 font-bold border-r-4 border-red-600 pr-3">🛠️ رابعاً: الإدارة والنظام</h4>
                    <ul className="space-y-3 text-gray-300">
                      <li className="flex gap-2"><span>•</span> الألقاب والرتب: يمنع تغيير الأدوار أو الألقاب دون إذن مسبق من الإدارة.</li>
                      <li className="flex gap-2"><span>•</span> المسؤولية المشتركة: نرجو الإبلاغ الفوري عن أي نشاط مشبوه أو مخالفة تلاحظها لمساعدة الإدارة في الحفاظ على أمن السيرفر.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </RuleCard>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="mb-32 scroll-mt-24">
          <SectionTitle title="شرح الكلان" icon={<Info className="text-red-600" />} />
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-gradient-to-br from-red-950/20 to-black border border-red-900/30 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-black mb-8 text-red-500">هنا مش مجرد كلان… هنا مصنع الإبداع الحقيقي 💥</h3>
              <p className="text-xl text-gray-200 leading-relaxed mb-8">
                VEX TEAM هو المكان اللي بيجمع أقوى اليوتيوبرز، الممنتجين، وصناع المحتوى، ومصممين الصور المصغرة في مكان واحد 🎬
                <br /><br />
                لو عندك شغف، عندك فكرة، وعندك طموح تكبر… فأنت في المكان الصح 🔴
                <br /><br />
                بنصنع محتوى يلفت، بنمنتج بإحتراف، وبنصمم صور تخطف العين قبل ما الفيديو يبدأ 👁️🔥
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mt-10">
                <AboutFeature icon="🎥" text="محتوى قوي" />
                <AboutFeature icon="✂️" text="مونتاج احترافي" />
                <AboutFeature icon="🖼️" text="ثامنيلات نار" />
                <AboutFeature icon="🚀" text="دعم وتطوير مستمر" />
              </div>

              <div className="mt-12 text-center">
                <p className="text-2xl font-black text-white">انضم لينا وخلي اسمك يلمع مع الكبار ⭐</p>
                <p className="text-3xl font-black text-red-600 mt-4">VEX TEAM… حيث يبدأ النجاح 🔴</p>
              </div>
            </div>
            {/* Decorative background logo */}
            <img 
              src={LOGO_IMAGE} 
              alt="" 
              className="absolute -bottom-20 -left-20 w-80 h-80 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </section>

        {/* Socials Section */}
        <section id="socials" className="mb-32 scroll-mt-24">
          <SectionTitle title="مواقعنا" icon={<Share2 className="text-red-600" />} />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <SocialLink href="https://tiktok.com/@vex.team.7" label="تيك توك" icon={<MessageCircle />} color="hover:bg-black" />
            <SocialLink href="https://x.com/VexTeam7" label="تويتر" icon={<Twitter />} color="hover:bg-blue-400" />
            <SocialLink href="https://whatsapp.com/channel/0029VbCZmac2UPB9rkQ9cP0c" label="واتساب" icon={<MessageCircle />} color="hover:bg-green-600" />
            <SocialLink href="https://discord.gg/xgNsDubRR" label="الديسكورد" icon={<MessageCircle />} color="hover:bg-indigo-600" />
            <SocialLink href="https://www.youtube.com/@VEXTEAM-7" label="اليوتيوب" icon={<Youtube />} color="hover:bg-red-600" />
          </div>
          <div className="mt-12 flex justify-center">
            <img 
              src={LOGO_IMAGE} 
              alt="VEX Logo" 
              className="w-32 h-32 opacity-50 hover:opacity-100 transition-opacity duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* Founders Section */}
        <section id="founders" className="mb-32 scroll-mt-24">
          <div className="flex flex-col items-center mb-12">
            <img 
              src={FOUNDERS_ICON} 
              alt="Founders Icon" 
              className="w-20 h-20 mb-4"
              referrerPolicy="no-referrer"
            />
            <div className="w-20 h-1 bg-red-600 mb-4"></div>
            <h2 className="text-4xl font-black">المؤوسسين</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <FounderCard 
              image={JOKER_IMAGE} 
              name="الجوكر" 
              role="اونر كلان VEX" 
              link="https://youtube.com/@am39amal?si=R3xZpetGI01gYjOr" 
            />
            <FounderCard 
              image={PHARAOH_IMAGE} 
              name="فرعون" 
              role="كو اونر" 
              link="https://www.youtube.com/@Fr3on999" 
            />
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-red-900/30 py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 font-bold">© {new Date().getFullYear()} VEX TEAM. جميع الحقوق محفوظة.</p>
          <p className="text-red-600 font-black mt-2 text-2xl tracking-[0.5em]">VEX</p>
        </div>
      </footer>
    </div>
  );
}

// Sub-components
function SectionTitle({ title, icon }: { title: string; icon: React.ReactNode }) {
  return (
    <motion.div 
      initial={{ x: -20, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true }}
      className="flex items-center gap-4 mb-12"
    >
      <div className="p-3 bg-red-600/10 rounded-2xl border border-red-600/20">
        {icon}
      </div>
      <h2 className="text-4xl font-black tracking-tight">{title}</h2>
      <div className="flex-1 h-px bg-gradient-to-l from-red-600/50 to-transparent"></div>
    </motion.div>
  );
}

function RuleCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      className="bg-black/40 border border-red-900/20 rounded-2xl p-6 md:p-8 hover:border-red-600/30 transition-colors"
    >
      <h3 className="text-2xl font-black mb-6 text-white border-r-4 border-red-600 pr-4">{title}</h3>
      {children}
    </motion.div>
  );
}

function RuleItem({ number, title, content }: { number: string; title: string; content: string }) {
  return (
    <div className="mb-6 last:mb-0">
      <div className="flex items-center gap-3 mb-2">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-red-600 text-white font-bold text-sm">{number}</span>
        <h4 className="font-bold text-red-500">{title}</h4>
      </div>
      <p className="text-gray-400 pr-11 leading-relaxed">{content}</p>
    </div>
  );
}

function AboutFeature({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
      <span className="text-3xl">{icon}</span>
      <span className="text-lg font-bold text-gray-200">{text}</span>
    </div>
  );
}

function SocialLink({ href, label, icon, color }: { href: string; label: string; icon: React.ReactNode; color: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -5 }}
      className={`flex flex-col items-center justify-center gap-3 p-6 bg-white/5 rounded-2xl border border-white/10 transition-all duration-300 ${color} group`}
    >
      <div className="text-gray-400 group-hover:text-white transition-colors">
        {React.cloneElement(icon as React.ReactElement, { size: 32 })}
      </div>
      <span className="font-bold text-sm">{label}</span>
      <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.a>
  );
}

function FounderCard({ image, name, role, link }: { image: string; name: string; role: string; link: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="flex flex-col items-center text-center group"
    >
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-red-600 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
        <img 
          src={image} 
          alt={name} 
          className="w-48 h-48 rounded-2xl object-cover border-2 border-red-900/50 group-hover:border-red-600 transition-colors shadow-2xl"
          referrerPolicy="no-referrer"
        />
      </div>
      <h3 className="text-2xl font-black mb-1">{name}</h3>
      <p className="text-red-500 font-bold mb-4">{role}</p>
      <a 
        href={link} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full font-bold transition-colors shadow-lg shadow-red-900/20"
      >
        <Youtube size={18} />
        قناة اليوتيوب
      </a>
    </motion.div>
  );
}
