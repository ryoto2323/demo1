import React from 'react';
import { SectionId, STAFF_LIST } from '../constants';
import { ScrollReveal } from './ui/ScrollReveal';
import { Award } from 'lucide-react';

export const Staff: React.FC = () => {
  return (
    <section id={SectionId.STAFF} className="py-32 md:py-48 bg-transparent">
      <div className="container mx-auto px-6 md:px-12">
        <ScrollReveal>
          <div className="text-center mb-32 md:mb-40">
            <span className="font-eng text-accent tracking-[0.3em] text-xs block mb-8 uppercase">Expertise</span>
            <h2 className="text-[1.35rem] md:text-5xl font-mincho font-light text-text tracking-widest mb-10 leading-relaxed md:leading-loose">
              プロフェッショナルの矜持
            </h2>
            <p className="font-sans font-light text-sm md:text-base text-text-light max-w-2xl mx-auto leading-loose tracking-relaxed opacity-80">
              私たちは、単に毛を減らす技術者ではありません。<br className="hidden md:block"/>
              あなたの肌の美しさを最大化する美肌のパートナーです。
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-24 md:gap-48 max-w-6xl mx-auto">
          {STAFF_LIST.map((staff, idx) => (
            <ScrollReveal key={staff.id} delay={idx * 0.2}>
              <div className="group flex flex-col items-center">
                <div className="relative w-full max-w-[320px] md:max-w-[360px] mb-16 md:mb-20">
                  <div className={`absolute -inset-4 md:-inset-6 border border-accent/20 z-0 ${idx % 2 === 0 ? 'translate-x-4 translate-y-4' : '-translate-x-4 translate-y-4'}`}></div>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl shadow-main/5 z-10">
                    <img 
                      src={staff.image} 
                      alt={staff.name} 
                      className="w-full h-full object-cover grayscale-[0.1]"
                    />
                  </div>
                </div>
                
                <div className="text-center max-w-sm px-4">
                  <span className="font-eng text-accent text-xs tracking-widest block mb-4 uppercase font-medium">{staff.role}</span>
                  <h3 className="font-mincho text-xl md:text-3xl text-text mb-8 tracking-[0.2em]">{staff.name}</h3>
                  <div className="w-10 h-[0.5px] bg-accent/40 mx-auto mb-8"></div>
                  <p className="font-sans font-light text-xs md:text-sm leading-loose text-text-light opacity-80">
                    {staff.message}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};