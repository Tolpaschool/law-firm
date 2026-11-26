import { motion } from "framer-motion";
import {
  Briefcase,
  FileSignature,
  MessageSquareText,
  Search,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import { useLanguage } from "../hooks/useLanguage";

const icons = [MessageSquareText, FileSignature, Briefcase, Search];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title={t.services.title} text={t.services.text} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((item, index) => {
            const Icon = icons[index];

            return (
              <Reveal key={item.title} delay={index * 0.1} className="h-full">
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.4 }}
                  className="h-full rounded-3xl border border-line bg-white p-8 transition-colors duration-500 hover:border-ink"
                >
                  <Icon size={32} strokeWidth={1.25} className="text-ink" />
                  <h3 className="mt-8 text-2xl">{item.title}</h3>
                  <p className="mt-3 text-muted">{item.text}</p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}