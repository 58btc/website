import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Mail, DollarSign, CheckCircle, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkillDetail() {
  const navigate = useNavigate();
  const [skill, setSkill] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSkill = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const skillId = urlParams.get('id');
      
      if (!skillId) {
        navigate(createPageUrl("Home"));
        return;
      }

      try {
        const skills = await base44.entities.Skill.list();
        const foundSkill = skills.find(s => s.id === skillId);
        if (foundSkill) {
          setSkill(foundSkill);
        } else {
          navigate(createPageUrl("Home"));
        }
      } catch (error) {
        console.error("Error loading skill:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSkill();
  }, [navigate]);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-12">
        <Skeleton className="h-96 w-full rounded-2xl mb-8" />
        <Skeleton className="h-8 w-2/3 mb-4" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (!skill) {
    return null;
  }

  return (
    <div className="min-h-screen pb-16">
      {/* Hero Image Section */}
      <div className="relative h-96 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
        {skill.image_url ? (
          <img 
            src={skill.image_url} 
            alt={skill.title}
            className="w-full h-full object-cover opacity-50"
          />
        ) : (
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200')] bg-cover bg-center opacity-20" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-5xl mx-auto">
            <Button
              variant="ghost"
              className="text-white hover:bg-white/10 mb-4"
              onClick={() => navigate(createPageUrl("Home"))}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Services
            </Button>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {skill.title}
            </h1>
            <Badge className="bg-amber-500 hover:bg-amber-600 text-white border-0 text-base px-4 py-1">
              <DollarSign className="w-4 h-4 mr-1" />
              {skill.estimated_price}
            </Badge>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto px-6 mt-8">
        {skill.packages && skill.packages.length > 0 ? (
          /* Package-based layout */
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <CheckCircle className="w-7 h-7 text-green-600" />
                What You Get
              </h2>
              <p className="text-slate-600 text-lg">
                {skill.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {skill.packages.map((pkg, index) => (
                <Card key={index} className={`bg-white shadow-xl border-2 transition-all hover:shadow-2xl hover:-translate-y-2 ${
                  index === 1 ? 'border-amber-500 md:scale-105' : 'border-slate-200'
                }`}>
                  {index === 1 && (
                    <div className="bg-amber-500 text-white text-center py-2 font-semibold text-sm flex items-center justify-center gap-1">
                      <Sparkles className="w-4 h-4" />
                      Most Popular
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-2xl font-bold text-slate-900 mb-2">
                      {pkg.name}
                    </CardTitle>
                    <div className="text-4xl font-bold text-slate-900">
                      {pkg.price}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-700 leading-relaxed whitespace-pre-line text-sm">
                      {pkg.description}
                    </p>
                    <Button 
                      className="w-full mt-6 bg-slate-900 hover:bg-slate-800"
                      onClick={() => navigate(createPageUrl("Contact"))}
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Get a Quote
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        ) : (
          /* Original single-service layout */
          <Card className="bg-white shadow-2xl border-slate-200">
            <CardContent className="p-8 md:p-12">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  What You Get
                </h2>
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-700 text-lg leading-relaxed whitespace-pre-line">
                    {skill.description}
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50 p-6 rounded-xl">
                  <div>
                    <p className="text-slate-600 text-sm mb-1">Investment</p>
                    <p className="text-3xl font-bold text-slate-900">{skill.estimated_price}</p>
                  </div>
                  <Button 
                    size="lg"
                    className="bg-slate-900 hover:bg-slate-800 w-full sm:w-auto"
                    onClick={() => navigate(createPageUrl("Contact"))}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Get in Touch
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}