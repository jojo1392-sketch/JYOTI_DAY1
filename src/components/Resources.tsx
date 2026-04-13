import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BookOpen, Heart, Shield, Activity } from "lucide-react";

export default function Resources() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-stone-200 shadow-sm">
          <CardHeader>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Activity size={24} />
            </div>
            <CardTitle className="font-heading text-2xl">Understanding Anxiety</CardTitle>
            <CardDescription>Common symptoms and coping strategies.</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>What is Anxiety?</AccordionTrigger>
                <AccordionContent>
                  Anxiety is your body's natural response to stress. It's a feeling of fear or apprehension about what's to come. While occasional anxiety is normal, persistent and overwhelming feelings may indicate an anxiety disorder.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Grounding Techniques</AccordionTrigger>
                <AccordionContent>
                  Try the 5-4-3-2-1 technique: Acknowledge 5 things you see, 4 things you can touch, 3 things you hear, 2 things you can smell, and 1 thing you can taste.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <Card className="border-stone-200 shadow-sm">
          <CardHeader>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <Heart size={24} />
            </div>
            <CardTitle className="font-heading text-2xl">Navigating Depression</CardTitle>
            <CardDescription>Finding light in the darkness.</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Signs of Depression</AccordionTrigger>
                <AccordionContent>
                  Depression can manifest as persistent sadness, loss of interest in activities, changes in appetite or sleep, and feelings of worthlessness. It's a medical condition that requires patience and support.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Small Steps Forward</AccordionTrigger>
                <AccordionContent>
                  On difficult days, focus on small victories: getting out of bed, drinking water, or stepping outside for a few minutes. Be gentle with yourself.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </div>

      <div className="bg-stone-800 text-stone-50 p-8 rounded-3xl">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 space-y-4">
            <h3 className="text-3xl font-heading">Self-Care Library</h3>
            <p className="text-stone-300">
              Explore our curated collection of mindfulness guides, journaling prompts, and professional resources to help you on your journey.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm bg-stone-700 px-4 py-2 rounded-full">
                <BookOpen size={16} />
                <span>Mindfulness Guides</span>
              </div>
              <div className="flex items-center gap-2 text-sm bg-stone-700 px-4 py-2 rounded-full">
                <Shield size={16} />
                <span>Privacy First</span>
              </div>
            </div>
          </div>
          <div className="w-full md:w-64 aspect-square bg-stone-700 rounded-2xl flex items-center justify-center overflow-hidden">
             <img 
              src="https://picsum.photos/seed/nature/400/400" 
              alt="Calming Nature" 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
             />
          </div>
        </div>
      </div>
    </div>
  );
}
