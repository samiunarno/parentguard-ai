import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Brain, Calendar, Users, ArrowRight, CheckCircle2, ScanLine, Lock, Star, ChevronRight, Check } from 'lucide-react';
import { useRef } from 'react';

export default function Landing() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 80, damping: 20 } },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20, rotateX: -90 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
  };

  const headline = "Secure logistics for your family.";

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] font-sans selection:bg-black selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E5E5E5]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-black" />
              <span className="text-[15px] font-semibold tracking-tight">ParentGuard</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-[13px] font-medium text-[#666666] hover:text-black transition-colors">Features</a>
              <a href="#how-it-works" className="text-[13px] font-medium text-[#666666] hover:text-black transition-colors">How it Works</a>
              <a href="#security" className="text-[13px] font-medium text-[#666666] hover:text-black transition-colors">Security</a>
              <a href="#pricing" className="text-[13px] font-medium text-[#666666] hover:text-black transition-colors">Pricing</a>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-[13px] font-medium text-[#666666] hover:text-black transition-colors hidden sm:block">Log in</Link>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/signup" className="inline-flex items-center justify-center px-4 py-2 text-[13px] font-medium text-white bg-black rounded-full hover:bg-[#333333] transition-colors">
                  Start Free Trial
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* 1. Hero Section */}
      <section ref={heroRef} className="relative pt-40 pb-24 lg:pt-56 lg:pb-32 px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <motion.div 
          className="text-center max-w-4xl mx-auto relative z-10"
          style={{ y: heroY, opacity: heroOpacity }}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#E5E5E5] text-[#666666] text-[11px] font-mono uppercase tracking-widest mb-8 shadow-sm">
            <span className="flex w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            System Online • v2.0
          </motion.div>
          
          <h1 className="text-6xl sm:text-7xl lg:text-[88px] font-medium text-black mb-8 leading-[0.95] tracking-tighter perspective-[1000px]">
            {headline.split(" ").map((word, i) => (
              <motion.span key={i} className="inline-block mr-[0.25em]" variants={wordVariants}>
                {word}
              </motion.span>
            ))}
          </h1>
          
          <motion.p variants={itemVariants} className="text-[17px] text-[#666666] mb-12 max-w-2xl mx-auto leading-relaxed">
            Turn paper chaos into digital order. AI-powered document scanning, smart task generation, and bank-grade security for your family's most important data.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link to="/signup" className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-[14px] font-medium text-white bg-black rounded-full hover:bg-[#333333] transition-colors shadow-md group">
                Start your 14-day free trial
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <a href="#demo" className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-[14px] font-medium text-black bg-white border border-[#E5E5E5] rounded-full hover:bg-[#F5F5F5] transition-colors shadow-sm">
                Watch Demo
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Social Proof / Logos (Marquee) */}
      <section className="py-12 border-y border-[#E5E5E5] bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center mb-8">
          <p className="text-[10px] font-mono text-[#999999] uppercase tracking-widest">Trusted by 50,000+ families and featured in</p>
        </div>
        <div className="relative flex overflow-x-hidden w-full">
          <div className="flex animate-marquee whitespace-nowrap items-center opacity-40 grayscale">
            {[...Array(2)].map((_, j) => (
              <div key={j} className="flex items-center gap-16 px-8">
                {['TechCrunch', 'The Wall Street Journal', 'Wired', 'Forbes', 'Fast Company'].map((logo, i) => (
                  <span key={`${j}-${i}`} className="text-xl font-semibold tracking-tight text-black mx-4">{logo}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Problem (Chaos) */}
      <section className="py-32 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 60, damping: 20 }}
          >
            <h2 className="text-4xl md:text-5xl font-medium text-black mb-6 leading-tight tracking-tighter">You have three jobs. <br/>Only one pays.</h2>
            <p className="text-[17px] text-[#666666] mb-8 leading-relaxed">
              Between managing the household, coordinating schedules, and keeping track of endless school forms, the mental load of parenting is overwhelming. It shouldn't be this hard.
            </p>
            <div className="space-y-4">
              {[
                "Lost permission slips in the bottom of backpacks.",
                "Missed soccer practice because of a schedule change.",
                "Miscommunication between co-parents or grandparents."
              ].map((problem, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3, type: "spring" }}
                  whileHover={{ x: 5, backgroundColor: "#F5F5F5" }}
                  className="flex items-start p-4 rounded-xl bg-white border border-[#E5E5E5] shadow-sm transition-colors cursor-default"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="w-5 h-5 rounded-full bg-[#FAFAFA] border border-[#E5E5E5] flex items-center justify-center text-[#999999] font-bold text-[10px]">✕</div>
                  </div>
                  <p className="ml-3 text-[14px] text-[#333333] leading-snug">{problem}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            className="relative h-[500px] rounded-2xl bg-[#F5F5F5] border border-[#E5E5E5] overflow-hidden flex items-center justify-center perspective-[1000px]"
            initial={{ opacity: 0, rotateY: 15, x: 40 }}
            whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise-pattern-with-subtle-cross-lines.png')] opacity-10"></div>
            <div className="w-full max-w-sm space-y-4 relative z-10 p-8">
              {/* Mock UI of chaos */}
              <motion.div 
                animate={{ y: [0, -5, 0], rotate: [-2, -3, -2] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="bg-white border border-[#E5E5E5] p-4 rounded-xl blur-[1px] opacity-60 shadow-sm"
              >
                <div className="h-3 bg-[#F0F0F0] rounded w-3/4 mb-2"></div>
                <div className="h-2 bg-[#F5F5F5] rounded w-1/2"></div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 5, 0], rotate: [1, 2, 1] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="bg-white border border-[#E5E5E5] p-5 rounded-xl shadow-xl z-20 relative"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="text-[#111111] font-mono text-[10px] uppercase tracking-wider">Missed Deadline</span>
                </div>
                <p className="text-[#111111] font-medium text-[15px]">Zoo Trip Permission Slip</p>
                <p className="text-[#666666] text-[13px] mt-1">Was due yesterday</p>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, -3, 0], rotate: [3, 4, 3] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 2 }}
                className="bg-white border border-[#E5E5E5] p-4 rounded-xl blur-[1px] opacity-50 shadow-sm"
              >
                <div className="h-3 bg-[#F0F0F0] rounded w-full mb-2"></div>
                <div className="h-2 bg-[#F5F5F5] rounded w-2/3"></div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Core Solution (AI Scanner) */}
      <section id="how-it-works" className="py-32 bg-white border-y border-[#E5E5E5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-medium mb-6 tracking-tighter">Turn paper chaos into digital order.</h2>
            <p className="text-[17px] text-[#666666]">Snap a photo of any school letter, medical form, or schedule. Our AI extracts the dates, tasks, and payments instantly.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 50, damping: 20 }}
              className="order-2 lg:order-1 relative"
            >
              <div className="relative bg-[#FAFAFA] border border-[#E5E5E5] rounded-2xl shadow-sm p-2 overflow-hidden">
                <div className="bg-white rounded-xl border border-[#F0F0F0] p-6 h-[400px] flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <ScanLine className="w-4 h-4 text-[#111111]" />
                      <span className="font-medium text-[13px] text-[#111111]">AI Scanner</span>
                    </div>
                    <div className="px-2 py-1 bg-[#F5F5F5] text-[#111111] text-[10px] font-mono rounded uppercase tracking-widest flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                      Processing
                    </div>
                  </div>
                  
                  <div className="flex-1 border border-dashed border-[#E5E5E5] rounded-lg bg-[#FAFAFA] flex items-center justify-center relative overflow-hidden group">
                    {/* Animated Scanning Line */}
                    <div className="absolute top-0 left-0 w-full h-px bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-scan z-20"></div>
                    
                    <div className="text-center p-6 relative z-10">
                      <motion.div 
                        animate={{ rotate: [1, -1, 1] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="w-40 h-56 bg-white border border-[#E5E5E5] shadow-sm mx-auto mb-4 p-4"
                      >
                        {/* Skeleton lines that "fill in" as it scans */}
                        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2 }} className="w-full h-1.5 bg-[#F0F0F0] mb-2"></motion.div>
                        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2, delay: 0.2 }} className="w-3/4 h-1.5 bg-[#F0F0F0] mb-4"></motion.div>
                        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2, delay: 0.4 }} className="w-full h-1.5 bg-[#F0F0F0] mb-2"></motion.div>
                        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2, delay: 0.6 }} className="w-full h-1.5 bg-[#F0F0F0] mb-2"></motion.div>
                        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2, delay: 0.8 }} className="w-5/6 h-1.5 bg-[#F0F0F0] mb-2"></motion.div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <div className="order-1 lg:order-2 space-y-8">
              {[
                { title: "1. Snap a photo", desc: "Use your phone to capture any physical document." },
                { title: "2. AI Extraction", desc: "Our vision models read the text, understand the context, and pull out action items." },
                { title: "3. Auto-Sync", desc: "Events are added to the calendar, tasks to the to-do list, and the document is archived." }
              ].map((step, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, type: "spring", stiffness: 70 }}
                  className="flex gap-5"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center text-[#111111] font-mono text-[11px]">
                    0{i + 1}
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#111111] mb-1">{step.title}</h3>
                    <p className="text-[14px] text-[#666666] leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bento Box Features */}
      <section id="features" className="py-32 px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-medium text-black mb-6 tracking-tighter">Everything in its right place.</h2>
          <p className="text-[17px] text-[#666666]">A unified dashboard designed specifically for the complexities of modern family life.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[280px]">
          {/* Feature 1: Calendar (Spans 2 cols) */}
          <motion.div 
            whileHover={{ y: -5, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="md:col-span-2 bg-white border border-[#E5E5E5] rounded-2xl p-8 flex flex-col justify-between group hover:border-[#CCCCCC] hover:shadow-xl transition-all duration-300"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5] flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                <Calendar className="w-5 h-5 text-inherit" />
              </div>
              <h3 className="text-[20px] font-medium text-black mb-2 tracking-tight">Shared Family Calendar</h3>
              <p className="text-[14px] text-[#666666] max-w-md leading-relaxed">Color-coded events per child. Everyone stays in sync, no matter whose house they are at.</p>
            </div>
            <div className="flex gap-2 mt-6">
              <span className="px-2.5 py-1 bg-[#F5F5F5] text-[#333333] text-[11px] font-mono uppercase tracking-widest rounded border border-[#E5E5E5]">Syncs with Google</span>
              <span className="px-2.5 py-1 bg-[#F5F5F5] text-[#333333] text-[11px] font-mono uppercase tracking-widest rounded border border-[#E5E5E5]">Syncs with Apple</span>
            </div>
          </motion.div>

          {/* Feature 2: Tasks */}
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-white border border-[#E5E5E5] rounded-2xl p-8 flex flex-col justify-between group hover:border-[#CCCCCC] hover:shadow-xl transition-all duration-300"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5] flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                <CheckCircle2 className="w-5 h-5 text-inherit" />
              </div>
              <h3 className="text-[20px] font-medium text-black mb-2 tracking-tight">Smart To-Do</h3>
              <p className="text-[14px] text-[#666666] leading-relaxed">Tasks are automatically prioritized based on deadlines.</p>
            </div>
          </motion.div>

          {/* Feature 3: Access Control */}
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-white border border-[#E5E5E5] rounded-2xl p-8 flex flex-col justify-between group hover:border-[#CCCCCC] hover:shadow-xl transition-all duration-300"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5] flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                <Users className="w-5 h-5 text-inherit" />
              </div>
              <h3 className="text-[20px] font-medium text-black mb-2 tracking-tight">Role-Based Access</h3>
              <p className="text-[14px] text-[#666666] leading-relaxed">Give grandparents view-only access, while co-parents get full edit rights.</p>
            </div>
          </motion.div>

          {/* Feature 4: Backpack (Spans 2 cols) */}
          <motion.div 
            whileHover={{ y: -5, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="md:col-span-2 bg-white border border-[#E5E5E5] rounded-2xl p-8 flex flex-col justify-between group hover:border-[#CCCCCC] hover:shadow-xl transition-all duration-300 relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5] flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                <Brain className="w-5 h-5 text-inherit" />
              </div>
              <h3 className="text-[20px] font-medium text-black mb-2 tracking-tight">Digital Backpack</h3>
              <p className="text-[14px] text-[#666666] max-w-md leading-relaxed">A searchable archive of every document, medical record, and permission slip you've ever scanned.</p>
            </div>
            <motion.div 
              className="absolute right-0 bottom-0 opacity-[0.03] transform translate-x-1/4 translate-y-1/4"
              whileHover={{ rotate: 5, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <Brain className="w-64 h-64" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-32 bg-white border-y border-[#E5E5E5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-medium mb-6 tracking-tighter">Don't just take our word for it.</h2>
            <p className="text-[17px] text-[#666666]">Join thousands of parents who have reclaimed their time and sanity.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Sarah Jenkins", role: "Mother of 3", text: "The AI scanner is literal magic. I take a picture of the school newsletter and my calendar is populated for the month." },
              { name: "David Chen", role: "Co-parent", text: "Managing custody schedules and shared expenses used to be a nightmare. ParentGuard keeps everything transparent and organized." },
              { name: "Emily Rodriguez", role: "Working Mom", text: "I finally feel like I'm not dropping the ball. The smart reminders for urgent tasks have saved me so many times." }
            ].map((testimonial, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, type: "spring", stiffness: 60 }}
                whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
                className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-2xl p-8 transition-all duration-300"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-black text-black" />)}
                </div>
                <p className="text-[14px] text-[#333333] mb-8 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#E5E5E5] flex items-center justify-center text-[#111111] font-mono text-[12px] shadow-sm">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-[13px] text-[#111111]">{testimonial.name}</h4>
                    <p className="text-[12px] text-[#666666]">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Security */}
      <section id="security" className="py-32 px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          className="bg-black rounded-3xl p-12 lg:p-20 flex flex-col lg:flex-row items-center gap-16 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle animated background gradient */}
          <motion.div 
            animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"
          />
          
          <div className="lg:w-1/2 relative z-10">
            <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-8">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-medium text-white mb-6 tracking-tighter">Fort Knox for your family data.</h2>
            <p className="text-[16px] text-[#999999] mb-8 leading-relaxed">
              We know you're storing sensitive information like medical records and schedules. We use bank-level AES-256 encryption. We never sell your data. You own it, always.
            </p>
            <ul className="space-y-4">
              {['End-to-end encryption in transit and at rest', 'SOC2 Type II Compliant infrastructure', 'Strict role-based access controls'].map((item, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="flex items-center gap-3 text-white text-[14px]"
                >
                  <Check className="w-4 h-4 text-[#666666]" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2 w-full relative z-10">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="aspect-square rounded-full border border-white/10 flex items-center justify-center relative"
            >
              <div className="absolute inset-10 rounded-full border border-white/5 flex items-center justify-center">
                <div className="absolute inset-10 rounded-full border border-white/5 flex items-center justify-center bg-white/5">
                  <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 40, ease: "linear" }}>
                    <ShieldCheck className="w-16 h-16 text-white/50" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 8. Final CTA */}
      <section className="py-32 bg-white border-t border-[#E5E5E5] text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 60, damping: 20 }}
          className="max-w-3xl mx-auto px-6 lg:px-8"
        >
          <h2 className="text-5xl md:text-6xl font-medium text-black mb-6 tracking-tighter">Ready to regain control?</h2>
          <p className="text-[18px] text-[#666666] mb-10">Join the thousands of parents who use ParentGuard to coordinate their families effortlessly.</p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
            <Link to="/signup" className="inline-flex items-center justify-center px-8 py-4 text-[15px] font-medium text-white bg-black rounded-full hover:bg-[#333333] transition-colors shadow-lg group">
              Start your 14-day free trial
              <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
          <p className="mt-6 text-[12px] text-[#999999] font-mono uppercase tracking-widest">No credit card required. Cancel anytime.</p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FAFAFA] text-[#666666] py-12 border-t border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#111111]" />
            <span className="text-[14px] font-semibold text-[#111111] tracking-tight">ParentGuard</span>
          </div>
          <div className="flex space-x-8 text-[13px] font-medium">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-black transition-colors">Contact Support</a>
          </div>
          <p className="text-[12px] font-mono">© 2026 ParentGuard. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
