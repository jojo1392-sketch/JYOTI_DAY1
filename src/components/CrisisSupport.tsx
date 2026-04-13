import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MessageSquare, Globe, AlertTriangle } from "lucide-react";

export default function CrisisSupport() {
  const resources = [
    {
      name: "988 Suicide & Crisis Lifeline",
      description: "Available 24/7 in English and Spanish.",
      contact: "988",
      type: "Call or Text",
      icon: <Phone className="text-red-500" />,
      link: "tel:988"
    },
    {
      name: "Crisis Text Line",
      description: "Text HOME to 741741 to connect with a Crisis Counselor.",
      contact: "741741",
      type: "Text",
      icon: <MessageSquare className="text-blue-500" />,
      link: "sms:741741&body=HOME"
    },
    {
      name: "The Trevor Project",
      description: "Crisis support for LGBTQ young people.",
      contact: "1-866-488-7386",
      type: "Call or Text",
      icon: <Globe className="text-purple-500" />,
      link: "https://www.thetrevorproject.org/get-help/"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-red-50 border border-red-100 p-6 rounded-3xl flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 shrink-0">
          <AlertTriangle size={24} />
        </div>
        <div>
          <h3 className="text-xl font-heading text-red-900 font-bold">Immediate Help Needed?</h3>
          <p className="text-red-700 text-sm mt-1">
            If you or someone you know is in immediate danger, please call emergency services (911 in the US) or go to the nearest emergency room.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {resources.map((res, i) => (
          <Card key={i} className="border-stone-200 hover:border-red-200 transition-colors shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-stone-50 rounded-lg">
                  {res.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 bg-stone-100 px-2 py-1 rounded">
                  {res.type}
                </span>
              </div>
              <CardTitle className="text-lg mt-4 font-heading">{res.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-stone-500 mb-4">{res.description}</p>
              <a 
                href={res.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors w-full"
              >
                {res.contact}
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
