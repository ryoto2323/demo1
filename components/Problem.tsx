import React from 'react';
import { SectionId } from '../constants';
import { ScrollReveal } from './ui/ScrollReveal';

export const Introduction: React.FC = () => {
  return (
    <section id={SectionId.CONCEPT} className="py-32 md:py-48 bg-transparent relative overflow-hidden">
      {/* Decorative Text */}
      <div className="absolute top-20 right-[-5%] text-[10rem] md:text-[12rem] font-serif text-[#E6DDD3]/15 pointer-events-none select-none z-0 rotate-90 mix-blend-multiply">
        Concept
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row gap-12 items-start md:items-end mb-32">
            <h2 className="text-3xl md:text-5xl font-mincho font-light text-text tracking-widest leading-loose md:w-1/2">
              <span className="block mb-6 text-xs font-eng tracking-widest text-accent uppercase">Brand Story</span>
              サロン選びに<br/>疲れてしまった<br/>あなたへ
            </h2>
            <p className="font-sans font-light text-text-light leading-loose tracking-relaxed text-base md:w-1/2 md:pb-4 border-l border-[#E6DDD3] pl-8">
              「また予約が取れない…」<br/>
              そんなストレスから、あなたを解放するために。<br/>
              Lumière Skinは生まれました。
            </p>
          </div>
        </ScrollReveal>
            
        <div className="max-w-4xl mx-auto space-y-20 mb-40">
           {/* Problems loop remains same as logic... */}
           <ScrollReveal delay={0.1} className="flex flex-col md:flex-row gap-6 md:gap-16 items-start border-t border-[#E6DDD3] pt-10">
               <div className="md:w-1/4 flex flex-row md:flex-col items-baseline md:items-start gap-4 md:gap-0">
                  <span className="font-eng text-5xl text-[#BFA588] font-light block mb-2 opacity-80">01</span>
                  <span className="font-mincho text-lg text-text tracking-widest">予約が取れない</span>
               </div>
               <div className="md:w-3/4">
                  <h3 className="font-mincho text-xl text-text mb-6 tracking-wide">キャンペーンで契約したのに…</h3>
                  <p className="font-sans font-light text-sm text-text-light leading-loose tracking-wide">
                     大型サロンによくある「契約後の予約難」。私たちは既存会員様の予約枠を最優先し、会員数を厳格に制限することで、この問題を根本から解決しました。
                  </p>
               </div>
           </ScrollReveal>

           <ScrollReveal delay={0.2} className="flex flex-col md:flex-row gap-6 md:gap-16 items-start border-t border-[#E6DDD3] pt-10">
               <div className="md:w-1/4 flex flex-row md:flex-col items-baseline md:items-start gap-4 md:gap-0">
                  <span className="font-eng text-5xl text-[#BFA588] font-light block mb-2 opacity-80">02</span>
                  <span className="font-mincho text-lg text-text tracking-widest">担当が毎回変わる</span>
               </div>
               <div className="md:w-3/4">
                  <h3 className="font-mincho text-xl text-text mb-6 tracking-wide">誰に相談すればいいの？</h3>
                  <p className="font-sans font-light text-sm text-text-light leading-loose tracking-wide">
                     流れ作業のような施術はいたしません。Lumière Skinは「完全専任担当制」。
                     卒業まで責任を持って伴走いたします。
                  </p>
               </div>
           </ScrollReveal>

           <ScrollReveal delay={0.3} className="flex flex-col md:flex-row gap-6 md:gap-16 items-start border-t border-[#E6DDD3] pt-10">
               <div className="md:w-1/4 flex flex-row md:flex-col items-baseline md:items-start gap-4 md:gap-0">
                  <span className="font-eng text-5xl text-[#BFA588] font-light block mb-2 opacity-80">03</span>
                  <span className="font-mincho text-lg text-text tracking-widest">痛みが怖い</span>
               </div>
               <div className="md:w-3/4">
                  <h3 className="font-mincho text-xl text-text mb-6 tracking-wide">痛くて通うのが辛い</h3>
                  <p className="font-sans font-light text-sm text-text-light leading-loose tracking-wide">
                     最新のSHR方式を採用し、温かいマッサージを受けているような感覚を実現。痛みに弱い方でもリラックスいただけます。
                  </p>
               </div>
           </ScrollReveal>
        </div>

        {/* Adjusted Text Layout for Mobile & Desktop - Updated based on request */}
        <div className="text-center md:text-left md:pl-[15%] space-y-12">
            <ScrollReveal className="space-y-3">
              <span className="block font-mincho text-sm md:text-base text-text-light tracking-[0.2em] opacity-80">
                私たちが大切にしているのは
              </span>
              <h3 className="text-[1.2rem] md:text-3xl font-mincho font-normal text-text tracking-widest leading-relaxed">
                <span className="inline-block md:inline relative">
                  流れ作業ではない
                  <span className="absolute bottom-1 left-0 w-full h-1.5 bg-main/20 -z-10"></span>
                </span>
                <span className="inline-block md:inline">一人ひとりに寄り添う脱毛</span>
              </h3>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2} className="font-sans font-light text-sm md:text-base text-text-light leading-loose tracking-[0.1em] md:tracking-[0.15em] pt-4">
              <span className="block md:inline">大型店にはできない</span><br className="md:hidden" />
              <span className="block md:inline md:ml-2">きめ細やかなおもてなしをお約束します。</span>
            </ScrollReveal>
        </div>
      </div>
    </section>
  );
};