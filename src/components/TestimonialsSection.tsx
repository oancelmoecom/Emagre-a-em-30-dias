import { useState } from 'react';
import { User } from 'lucide-react';
import { TESTIMONIALS } from '../data/landingContent';
import { InteractiveLoopTrack } from './InteractiveLoopTrack';
import { ScrollReveal } from './ScrollReveal';

export function TestimonialsSection() {
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  return (
    <section
      id="depoimentos"
      className="bg-[#F6F6F7] py-16 sm:py-24 text-[#080808] overflow-hidden"
      aria-labelledby="depoimentos-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#EF152D]">
            Experiências reais
          </p>
          <h2
            id="depoimentos-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#080808] text-balance"
          >
            Mulheres que decidiram começar!
          </h2>
          <p className="mt-3 text-base sm:text-lg leading-relaxed text-zinc-600">
            Conheça experiências de mulheres com o material e sua proposta de organização da rotina.
            Arraste para o lado para ler todos os relatos.
          </p>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={0.08}>
        <InteractiveLoopTrack
          items={TESTIMONIALS}
          ariaLabel="depoimentos de clientes"
          edgeFadeColor="#F6F6F7"
          controlsVariant="light"
          speedPxPerSec={36}
          getKey={(item, copyIdx, itemIdx) => `${item.id}-${copyIdx}-${itemIdx}`}
          renderItem={(item) => {
            const hasFailed = Boolean(failedAvatars[item.id]);
            return (
              <article className="flex h-full w-[285px] sm:w-[350px] shrink-0 flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-zinc-200 bg-zinc-100">
                      {hasFailed ? (
                        <div className="flex h-full w-full items-center justify-center text-zinc-500">
                          <User className="h-5 w-5" aria-hidden="true" />
                        </div>
                      ) : (
                        <img
                          src={item.avatarSrc}
                          alt={`Foto de perfil de ${item.name}`}
                          draggable={false}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedAvatars((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover object-top"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-[#080808] truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs font-medium text-[#EF152D] truncate">
                        {item.profession}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-zinc-700">“{item.quote}”</p>
                </div>
              </article>
            );
          }}
        />
      </ScrollReveal>
    </section>
  );
}
