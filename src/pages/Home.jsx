import React from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import SkillCard from "../components/SkillCard";

export default function Home() {
  const navigate = useNavigate();
  
  const { data: skills, isLoading } = useQuery({
    queryKey: ['skills'],
    queryFn: () => base44.entities.Skill.list(),
    initialData: [],
  });

  const handleSkillClick = (skill) => {
    navigate(createPageUrl("SkillDetail") + `?id=${skill.id}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200')] opacity-10 bg-cover bg-center" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-24">
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-amber-400" />
            <span className="text-amber-400 text-xs md:text-sm font-medium uppercase tracking-wider">
              Professional Services
            </span>
          </div>
          <h1 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight">
            Transform Your Vision
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400">
              Into Reality
            </span>
          </h1>
          <p className="text-base md:text-xl text-slate-300 max-w-2xl leading-relaxed">
            Explore my range of professional services and let's collaborate to bring your project to life.
          </p>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-16">
        <div className="mb-6 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-2 md:mb-4">
            My Services
          </h2>
          <p className="text-slate-600 text-sm md:text-lg">
            Select a service to learn more
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-48 md:h-64 w-full rounded-xl" />
              </div>
            ))}
          </div>
        ) : skills.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {skills.map((skill) => (
              <SkillCard 
                key={skill.id} 
                skill={skill} 
                onClick={handleSkillClick}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
            <p className="text-slate-500 text-lg">
              No services available yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}