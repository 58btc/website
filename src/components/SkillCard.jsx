import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Code, Palette, Camera, Megaphone, PenTool, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const iconMap = {
  code: Code,
  design: Palette,
  photo: Camera,
  marketing: Megaphone,
  writing: PenTool,
  consulting: Wrench,
};

export default function SkillCard({ skill, onClick }) {
  const IconComponent = iconMap[skill.icon] || Code;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      <Card 
        className="cursor-pointer h-full bg-white hover:shadow-2xl transition-all duration-300 border-slate-200 group overflow-hidden"
        onClick={() => onClick(skill)}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-slate-100 to-transparent rounded-full -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <CardHeader className="pb-2 md:pb-4">
          <div className="flex items-center justify-between gap-3">
            <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-br from-slate-800 to-slate-600 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
              <IconComponent className="w-5 h-5 md:w-7 md:h-7 text-white" />
            </div>
            <Badge variant="secondary" className="bg-slate-100 text-slate-700 border-slate-200 text-xs">
              {skill.estimated_price}
            </Badge>
          </div>
          <CardTitle className="text-lg md:text-xl font-bold text-slate-900 mt-3 md:mt-4">
            {skill.title}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="pt-0">
          <p className="text-slate-600 leading-relaxed mb-3 text-sm md:text-base line-clamp-2">
            {skill.short_description}
          </p>
          <div className="flex items-center text-slate-900 font-medium group-hover:gap-2 gap-1 transition-all text-sm">
            Learn More 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}