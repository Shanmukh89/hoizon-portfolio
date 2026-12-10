"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const QUESTIONS = [
  ["What happens on the call?", "We talk through your problem, how your team works today and what a useful first version would look like."],
  ["How much will it cost?", "It depends on the scope. We agree on the goal, timeline and budget in writing before we start building."],
  ["How long does a project take?", "It depends on what you need. You get a timeline with the plan."],
  ["Do you work with clients outside India?", "Yes. We work with startups and businesses worldwide."],
  ["What happens after launch?", "We can fix issues and improve the product as your business grows."],
  ["Can you work with the tools we already use?", "Yes. When your existing tools can do the job, we connect them. When you need something custom, we build it."],
  ["Who owns the finished work?", "You do. Once the project is complete, all custom work and files belong to your business."],
] as const;

export function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="contact-faq__list">
      {QUESTIONS.map(([question, answer], index) => {
        const isOpen = openIndex === index;
        const answerId = `contact-faq-answer-${index}`;
        return (
          <div className="contact-faq__item" key={question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className={`contact-faq__icon${isOpen ? " is-open" : ""}`}
                >
                  +
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={answerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: "hidden" }}
                >
                  <p>{answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
