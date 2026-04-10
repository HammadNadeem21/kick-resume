"use client";

import React, { useState } from "react";
import { 
  Check, 
  Zap, 
  Crown, 
  Rocket, 
  ArrowRight, 
  Star, 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  HelpCircle,
  Layers,
  ZapOff
} from "lucide-react";
import { pricingPlans, reviews } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";

const PricingPage = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  // Define a default Free plan if not present in the current data to balance the layout
  const allPlans = pricingPlans.length < 3 ? [
    {
      name: "Starter",
      description: "Essential tools for individual career growth",
      price: { monthly: 0, annual: 0 },
      icon: Zap,
      badge: "Free Forever",
      features: [
        "1 AI Resume Analysis / week",
        "Standard Resume Templates",
        "Basic ATS Optimization",
        "Public Resume URL",
        "Email Support"
      ],
      cta: "Get Started",
      popular: false
    },
    ...pricingPlans
  ] : pricingPlans;

  return (
    <div className="min-h-screen bg-[#fafbfc] relative overflow-hidden pb-32">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-blue-50/50 to-transparent -z-10 pointer-events-none" />
      
      {/* Floating accent shapes */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 left-[-5%] text-mySkyBlue/5 pointer-events-none -z-10"
      >
        <Zap size={300} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-60 right-[-2%] text-indigo-500/5 pointer-events-none -z-10"
      >
        <Crown size={250} />
      </motion.div>

      {/* Hero Section */}
      <section className="pt-24 pb-16 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            {/* <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100/50 text-indigo-600 text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-8 shadow-sm"
            >
              <Sparkles size={12} />
              Investment in Your Future
            </motion.span> */}
            
            <h1 className="text-5xl lg:text-7xl font-black mb-8 tracking-tight leading-[1.05]">
              <span className="bg-gradient-to-r from-mySkyBlue via-blue-600 to-indigo-600 bg-clip-text text-transparent" style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Simple, Transparent
              </span>
              <br />
              <span className="text-gray-900 drop-shadow-sm">Pricing Strategy</span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-medium mb-12">
              Choose the perfect tier to accelerate your career. Scale up or down as your professional needs evolve.
            </p>

            {/* Toggle Switch */}
            <div className="flex items-center gap-4 bg-white/50 backdrop-blur-md p-1.5 rounded-2xl border border-gray-200 shadow-xl shadow-blue-500/5 mb-8">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${!isAnnual ? "bg-mySkyBlue text-white shadow-lg shadow-blue-500/20" : "text-gray-400 hover:text-gray-600"}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 ${isAnnual ? "bg-mySkyBlue text-white shadow-lg shadow-blue-500/20" : "text-gray-400 hover:text-gray-600"}`}
              >
                Yearly
                <span className="bg-green-500 text-white text-[8px] px-2 py-0.5 rounded-full animate-pulse">Save 20%</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10">
            {allPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group relative bg-white border border-gray-200 shadow-2xl shadow-blue-500/5 rounded-[3rem] p-10 flex flex-col transition-all duration-500 hover:border-mySkyBlue/30 hover:-translate-y-2 ${plan.popular ? "ring-2 ring-mySkyBlue bg-gradient-to-b from-white to-blue-50/30" : ""}`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-mySkyBlue text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-xl shadow-blue-500/30">
                    Most Recommended
                  </div>
                )}
                
                {plan.badge && !plan.popular && (
                  <div className="absolute top-8 right-8 bg-indigo-50 text-indigo-500 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg">
                    {plan.badge}
                  </div>
                )}

                <div className="mb-10 flex items-center gap-4">
                  <div className={`p-4 rounded-2xl shadow-sm ${plan.popular ? "bg-mySkyBlue text-white" : "bg-blue-50 text-mySkyBlue"}`}>
                    <plan.icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">{plan.name}</h3>
                    <p className="text-[10px] font-black tracking-widest uppercase text-gray-400">Plan Description</p>
                  </div>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black text-gray-900 tracking-tighter">
                      ${isAnnual ? plan.price.annual : plan.price.monthly}
                    </span>
                    <span className="text-gray-400 font-bold">
                      /{isAnnual ? "year" : "mo"}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm font-medium mt-3 leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                <div className="space-y-5 flex-1 mb-10">
                  <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                    <Layers size={12} className="text-mySkyBlue" />
                    Core Infrastructure
                  </div>
                  <ul className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 group/item">
                        <div className="mt-1 p-0.5 bg-green-50 text-green-500 rounded-full transition-colors group-hover/item:bg-green-500 group-hover/item:text-white">
                          <Check size={12} strokeWidth={4} />
                        </div>
                        <span className="text-sm font-bold text-gray-600 group-hover/item:text-gray-900 transition-colors">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`w-full h-14 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all active:scale-[0.98] ${
                    plan.popular 
                      ? "bg-mySkyBlue text-white shadow-xl shadow-blue-500/30 hover:bg-sky-600" 
                      : "bg-gray-50 text-gray-900 border border-gray-100 hover:bg-white hover:border-mySkyBlue/30 hover:shadow-lg hover:shadow-blue-500/5 hover:text-mySkyBlue"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight size={18} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <span className="inline-flex items-center gap-2 bg-pink-50 text-pink-500 text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              <Heart size={12} fill="currentColor" />
              Success Stories
            </span>
            <h2 className="text-4xl lg:text-6xl font-black text-gray-900 tracking-tight leading-tight">
              Trusted by 50,000+ <br /> <span className="text-mySkyBlue">Rising Professionals</span>
            </h2>
          </motion.div>
        </div>

        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/70 backdrop-blur-xl border border-gray-200 p-10 rounded-[2.5rem] shadow-xl shadow-blue-500/5 relative group"
              >
                <div className="absolute top-10 right-10 text-gray-100 group-hover:text-mySkyBlue/10 transition-colors pointer-events-none">
                  <Star size={64} fill="currentColor" />
                </div>
                
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400" fill="currentColor" />
                  ))}
                </div>

                <blockquote className="text-lg font-bold text-gray-700 leading-relaxed mb-8 italic">
                  &quot;{review.content}&quot;
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-mySkyBlue to-indigo-600 rounded-full flex items-center justify-center text-white font-black">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 tracking-tight">{review.name}</h4>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      {review.role} @ {review.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white/30 relative">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 bg-blue-50 text-mySkyBlue text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              <HelpCircle size={12} />
              Support Central
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">Got Questions?</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Can I switch plans at any time?",
                a: "Absolutely. You can scale your plan up or down instantly. Any price differences will be automatically pro-rated or credited to your future cycles.",
              },
              {
                q: "Is there a free trial for premium features?",
                a: "Yes! Every standard signup includes 7 days of full Pro access to test-drive our advanced AI ranking and optimization tools.",
              },
              {
                q: "What payment infrastructure do you use?",
                a: "We partner with Stripe to ensure industrial-grade security. We accept all major cards, Apple Pay, and Google Pay worldwide.",
              },
              {
                q: "How does the cancelation process work?",
                a: "No hidden hurdles. You can cancel your subscription with a single click from your account dashboard. You'll retain access until the cycle expires.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white border border-gray-100 rounded-3xl p-8 hover:border-mySkyBlue/30 hover:shadow-xl hover:shadow-blue-500/5 transition-all cursor-default"
              >
                <h3 className="text-lg font-black text-gray-900 tracking-tight mb-3 flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-mySkyBlue rounded-full" />
                  {faq.q}
                </h3>
                <p className="text-gray-500 font-medium leading-relaxed pl-4.5">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="mt-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gray-900 rounded-[4rem] p-12 lg:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[40%] h-full bg-blue-500/10 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[40%] h-full bg-indigo-500/10 blur-[100px] pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight mb-8">
                Ready to secure your <br /> <span className="text-mySkyBlue">next big opportunity?</span>
              </h2>
              <p className="text-gray-400 text-lg font-medium mb-12">
                Join thousands of career-focused professionals who use AI TalentTune to outperform the competition.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="h-16 px-10 bg-mySkyBlue text-white font-black text-sm uppercase tracking-widest rounded-2xl shadow-2xl shadow-blue-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3">
                  Start Optimizing Now
                  <ArrowRight size={20} />
                </button>
                <div className="flex items-center gap-3 text-gray-500">
                  <ShieldCheck size={20} className="text-green-500" />
                  <span className="text-xs font-bold uppercase tracking-widest">No credit card required</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
