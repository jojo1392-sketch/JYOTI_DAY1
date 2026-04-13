import React, { useState } from "react";
import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Info, ShieldAlert, Wind, Menu, X } from "lucide-react";
import SafeSpaceChat from "./components/SafeSpaceChat";
import BreathingExercise from "./components/BreathingExercise";
import Resources from "./components/Resources";
import CrisisSupport from "./components/CrisisSupport";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: <Heart size={18} /> },
    { id: "chat", label: "Safe Space", icon: <MessageCircle size={18} /> },
    { id: "breathing", label: "Breathe", icon: <Wind size={18} /> },
    { id: "resources", label: "Resources", icon: <Info size={18} /> },
    { id: "crisis", label: "Crisis Support", icon: <ShieldAlert size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
                <Heart size={18} fill="currentColor" />
              </div>
              <span className="font-heading text-2xl font-bold tracking-tight text-stone-800">Serenity Haven</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? "secondary" : "ghost"}
                  onClick={() => setActiveTab(item.id)}
                  className={`rounded-full px-4 transition-all ${activeTab === item.id ? "text-primary font-medium" : "text-stone-500"}`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </Button>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-background border-b border-stone-200 p-4 space-y-2"
          >
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "secondary" : "ghost"}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMenuOpen(false);
                }}
                className="w-full justify-start rounded-xl"
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </Button>
            ))}
          </motion.div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === "home" && (
          <div className="space-y-20">
            {/* Hero Section */}
            <section className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary/60">Welcome to your sanctuary</span>
                  <h1 className="text-6xl md:text-8xl font-heading leading-tight mt-4 text-stone-900">
                    Find your <span className="italic text-primary">inner calm</span> today.
                  </h1>
                  <p className="text-xl text-stone-600 max-w-lg mt-6 leading-relaxed">
                    A gentle space designed to support you through depression and anxiety. You are not alone on this journey.
                  </p>
                  <div className="flex flex-wrap gap-4 mt-10">
                    <Button size="lg" className="rounded-full px-8 h-14 text-lg" onClick={() => setActiveTab("chat")}>
                      Talk to Serenity
                    </Button>
                    <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg border-stone-300" onClick={() => setActiveTab("breathing")}>
                      Start Breathing
                    </Button>
                  </div>
                </motion.div>
              </div>
              <div className="flex-1 relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative z-10 rounded-[3rem] overflow-hidden aspect-[4/5] shadow-2xl"
                >
                  <img 
                    src="https://picsum.photos/seed/serenity/800/1000" 
                    alt="Calm Environment" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent" />
                </motion.div>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-amber-100/50 rounded-full blur-3xl" />
              </div>
            </section>

            {/* Quick Actions */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-stone-100 rounded-3xl space-y-4 hover:bg-stone-200 transition-colors cursor-pointer" onClick={() => setActiveTab("chat")}>
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                  <MessageCircle size={24} />
                </div>
                <h3 className="text-2xl font-heading">Safe Space Chat</h3>
                <p className="text-stone-600 text-sm">An empathetic AI companion ready to listen without judgment, 24/7.</p>
              </div>
              <div className="p-8 bg-stone-100 rounded-3xl space-y-4 hover:bg-stone-200 transition-colors cursor-pointer" onClick={() => setActiveTab("breathing")}>
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                  <Wind size={24} />
                </div>
                <h3 className="text-2xl font-heading">Breathing Tools</h3>
                <p className="text-stone-600 text-sm">Simple, guided exercises to help you ground yourself during moments of panic.</p>
              </div>
              <div className="p-8 bg-stone-100 rounded-3xl space-y-4 hover:bg-stone-200 transition-colors cursor-pointer" onClick={() => setActiveTab("resources")}>
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                  <Info size={24} />
                </div>
                <h3 className="text-2xl font-heading">Knowledge Hub</h3>
                <p className="text-stone-600 text-sm">Educational resources to help you understand and manage your mental health.</p>
              </div>
            </section>
          </div>
        )}

        {activeTab === "chat" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-heading mb-2">Safe Space</h2>
              <p className="text-stone-500">Share what's on your mind. Serenity is here to listen.</p>
            </div>
            <SafeSpaceChat />
          </motion.div>
        )}

        {activeTab === "breathing" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-heading mb-2">Take a Moment</h2>
              <p className="text-stone-500">Just breathe. Follow the circle to find your rhythm.</p>
            </div>
            <BreathingExercise />
          </motion.div>
        )}

        {activeTab === "resources" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="mb-12">
              <h2 className="text-4xl font-heading mb-2">Learning & Growth</h2>
              <p className="text-stone-500">Understanding your mind is the first step toward healing.</p>
            </div>
            <Resources />
          </motion.div>
        )}

        {activeTab === "crisis" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-heading mb-2">Crisis Support</h2>
              <p className="text-stone-500">You don't have to carry this alone. Help is available right now.</p>
            </div>
            <CrisisSupport />
          </motion.div>
        )}
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <Heart size={12} fill="currentColor" />
            </div>
            <span className="font-heading text-xl font-bold text-stone-800">Serenity Haven</span>
          </div>
          <p className="text-stone-500 text-sm">© 2026 Serenity Haven. Built with care for mental health awareness.</p>
          <div className="flex gap-6">
            <a href="#" className="text-stone-400 hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="text-stone-400 hover:text-primary transition-colors">Terms</a>
            <a href="#" className="text-stone-400 hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
