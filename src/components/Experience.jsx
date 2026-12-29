import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function Experience({ content }) {
  const [expandedId, setExpandedId] = useState('masar');
  const [hoveredId, setHoveredId] = useState(null);

  const toggleItem = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="w-full max-w-6xl mx-auto px-5 sm:px-8 md:px-12 py-20 sm:py-28 border-t border-[#080808]/15"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#080808]/18"
      >
        <div>
          <p className="font-ui text-[11.5px] uppercase tracking-[0.12em] text-[#555555] mb-2">
            {content.sectionLabel}
          </p>
          <h2 className="font-display-serif text-[36px] sm:text-[46px] leading-[1.08] font-semibold text-[#080808]">
            {content.sectionTitle}
          </h2>
        </div>
        <p className="font-ui text-[13px] text-[#555555]">{content.expandHint}</p>
      </motion.div>

      {/* Chronological Editorial List with Sam Cheng hover-blur focus effect (mouse only so touch never sticks blurred) */}
      <div
        className="divide-y divide-[#080808]/15"
        onPointerLeave={() => setHoveredId(null)}
      >
        {content.items.map((item, idx) => {
          const isOpen = expandedId === item.id;
          const isDimmed = hoveredId !== null && hoveredId !== item.id;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHoveredId(item.id);
              }}
              className={`transition-[filter,opacity] duration-300 ease-out ${
                isDimmed ? 'blur-[3px] opacity-35' : 'blur-0 opacity-100'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                className="group w-full text-start py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline cursor-pointer transition-colors hover:bg-[#080808]/[0.015] -mx-3 px-3 rounded-[6px]"
              >
                {/* Period */}
                <div className="md:col-span-3 font-ui text-[13px] text-[#555555]">
                  {item.period}
                </div>

                {/* Organization & Location */}
                <div className="md:col-span-4">
                  <h3 className="font-editorial text-[22px] sm:text-[24px] leading-snug text-[#080808] group-hover:text-[#0A2EFF] transition-colors">
                    {item.organization}
                  </h3>
                  <p className="font-ui text-[12px] text-[#555555] mt-0.5">
                    {item.location} · {item.type}
                  </p>
                </div>

                {/* Role Title & Expand Icon */}
                <div className="md:col-span-5 flex items-center justify-between gap-3 pt-1 md:pt-0">
                  <span className="font-ui text-[14.5px] text-[#080808]/90">
                    {item.role}
                  </span>
                  <span
                    className={`shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                      isOpen
                        ? 'border-[#0A2EFF] text-[#0A2EFF]'
                        : 'border-[#080808]/20 text-[#555555] group-hover:border-[#080808]/40 group-hover:text-[#080808]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </div>
              </button>

              {/* Expandable Responsibilities & Scope */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 pt-1 grid grid-cols-1 md:grid-cols-12 gap-6 font-ui">
                      <div className="hidden md:block md:col-span-3" />

                      <div className="md:col-span-9 space-y-5">
                        <p className="text-[14.5px] leading-[1.8] text-[#080808]/90">
                          {item.summary}
                        </p>

                        <div>
                          <p className="text-[11px] uppercase tracking-[0.12em] text-[#555555] mb-2.5">
                            {content.detailsTitle}
                          </p>
                          <ul className="space-y-2">
                            {item.responsibilities.map((resp, rIdx) => (
                              <li
                                key={rIdx}
                                className="flex items-start gap-2.5 text-[13.5px] leading-[1.75] text-[#555555]"
                              >
                                <span className="mt-2.5 w-1 h-1 rounded-full bg-[#0A2EFF] shrink-0" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {(item.products || item.stakeholders) && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-[#080808]/13">
                            {item.products && (
                              <div>
                                <p className="text-[11px] uppercase tracking-[0.12em] text-[#555555] mb-2">
                                  {content.productsTitle}
                                </p>
                                <p className="text-[13px] leading-[1.75] text-[#080808]/85">
                                  {item.products.join(' · ')}
                                </p>
                              </div>
                            )}
                            {item.stakeholders && (
                              <div>
                                <p className="text-[11px] uppercase tracking-[0.12em] text-[#555555] mb-2">
                                  {content.stakeholdersTitle}
                                </p>
                                <p className="text-[13px] leading-[1.75] text-[#080808]/85">
                                  {item.stakeholders.join(' · ')}
                                </p>
                              </div>
                            )}
                          </div>
                        )}

                        {item.note && (
                          <p className="text-[12.5px] text-[#555555] italic pt-2 border-t border-[#080808]/13">
                            * {item.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Core Capabilities Editorial Index */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mt-20 pt-12 border-t border-[#080808]/15"
      >
        <h3 className="font-editorial text-[26px] sm:text-[30px] text-[#080808] mb-8">
          {content.skillsTitle}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 font-ui">
          {content.skillGroups.map((group) => (
            <div key={group.name} className="pt-4 border-t border-[#080808]/20">
              <h4 className="text-[13.5px] font-medium text-[#080808] mb-3.5">
                {group.name}
              </h4>
              <ul className="space-y-2 text-[13px] leading-[1.65] text-[#555555]">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
