"use client";

import { ArrowUpRight, Check, ChevronDown, Loader2 } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  buildLeadMessage,
  buildWhatsAppUrl,
  FAQS,
  QUALIFICATION_OPTIONS,
} from "@/lib/cgr-data";
import { trackEvent } from "@/lib/observability";

interface PremiumSelectProps {
  id: string;
  label: string;
  value: string;
  options: readonly string[];
  placeholder?: string;
  onChange: (value: string) => void;
}

function PremiumSelect({
  id,
  label,
  value,
  options,
  placeholder,
  onChange,
}: PremiumSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold tracking-wide text-[#000204] dark:text-[#F4F5F6]"
      >
        {label}
      </label>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-left text-base transition-all sm:text-sm dark:bg-[#000204] ${
          open
            ? "border-[#B97A14] ring-2 ring-[#B97A14]/15 dark:border-[#E5A93C] dark:ring-[#E5A93C]/15"
            : "border-[#D1D5DB] hover:border-[#9CA3AF] dark:border-[#1E242C] dark:hover:border-[#334155]"
        }`}
      >
        <span
          className={
            value
              ? "truncate text-[#000204] dark:text-[#F4F5F6]"
              : "truncate text-[#6B7280] dark:text-[#8F98A3]/70"
          }
        >
          {value || placeholder || "Selecione uma opção"}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#B97A14] transition-transform duration-200 dark:text-[#E5A93C] ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-labelledby={id}
          className="absolute right-0 left-0 z-30 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-xl shadow-black/10 dark:border-[#1E242C] dark:bg-[#0B0E13] dark:shadow-black/50"
        >
          {placeholder && (
            <button
              type="button"
              role="option"
              aria-selected={value === ""}
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
              className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                value === ""
                  ? "bg-[#B97A14]/10 font-semibold text-[#B97A14] dark:bg-[#E5A93C]/15 dark:text-[#E5A93C]"
                  : "text-[#6B7280] hover:bg-[#F8FAFC] dark:text-[#8F98A3] dark:hover:bg-[#1A2028]"
              }`}
            >
              <span>{placeholder}</span>
              {value === "" && <Check className="h-3.5 w-3.5 shrink-0" />}
            </button>
          )}
          {options.map((opt) => {
            const selected = value === opt;
            return (
              <button
                key={opt}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  selected
                    ? "bg-[#B97A14]/10 font-semibold text-[#B97A14] dark:bg-[#E5A93C]/15 dark:text-[#E5A93C]"
                    : "text-[#000204] hover:bg-[#F8FAFC] dark:text-[#F4F5F6] dark:hover:bg-[#1A2028]"
                }`}
              >
                <span>{opt}</span>
                {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function FaqAndContact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState<string>(
    QUALIFICATION_OPTIONS.cidades[0],
  );
  const [outraCidade, setOutraCidade] = useState("");
  const [interesse, setInteresse] = useState<string>(
    QUALIFICATION_OPTIONS.interesses[0],
  );
  const [etapa, setEtapa] = useState<string>(QUALIFICATION_OPTIONS.etapas[0]);
  const [viabilizacao, setViabilizacao] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const msg = buildLeadMessage({
      nome,
      cidade,
      outraCidade,
      interesse,
      etapa,
      viabilizacao,
    });
    trackEvent("lead_form_submit", { cidade, interesse, etapa });

    window.setTimeout(() => {
      setSubmitting(false);
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    }, 350);
  };

  const inputClassName =
    "w-full rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-base text-[#000204] placeholder:text-[#6B7280] transition-colors hover:border-[#9CA3AF] focus:border-[#B97A14] focus:ring-2 focus:ring-[#B97A14]/15 focus:outline-none sm:text-sm dark:border-[#1E242C] dark:bg-[#000204] dark:text-[#F4F5F6] dark:placeholder:text-[#8F98A3]/60 dark:hover:border-[#334155] dark:focus:border-[#E5A93C] dark:focus:ring-[#E5A93C]/15";

  return (
    <section
      id="duvidas"
      className="bg-white py-20 text-[#000204] lg:py-28 dark:bg-[#000204] dark:text-[#F4F5F6]"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
            Perguntas Diretas
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
            Dúvidas antes de fechar o investimento.
          </h2>

          <div className="mt-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] dark:divide-[#1E242C] dark:border-[#1E242C]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-semibold transition-colors hover:text-[#B97A14] dark:hover:text-[#E5A93C]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#B97A14] transition-transform duration-300 dark:text-[#E5A93C] ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-sm leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div id="contato" className="lg:col-span-7">
          <div className="overflow-visible rounded-2xl border border-[#E2E8F0] border-t-2 border-t-[#B97A14] bg-[#F8FAFC] p-7 shadow-lg shadow-black/[0.03] sm:p-9 dark:border-[#1E242C] dark:border-t-[#E5A93C] dark:bg-[#0B0E13] dark:shadow-black/30">
            <div className="border-b border-[#E2E8F0] pb-6 dark:border-[#1E242C]">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
                VAMOS CONVERSAR SOBRE SEU PROJETO
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                Grandes projetos começam com uma conversa.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
                Conte-nos um pouco sobre seus planos. Nossa equipe está
                preparada para ajudar você a dar o próximo passo.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="lead-nome"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#000204] dark:text-[#F4F5F6]"
                  >
                    Seu nome
                  </label>
                  <input
                    id="lead-nome"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Como podemos chamar você?"
                    className={inputClassName}
                  />
                </div>

                <PremiumSelect
                  id="lead-cidade"
                  label="Cidade do empreendimento"
                  value={cidade}
                  options={QUALIFICATION_OPTIONS.cidades}
                  onChange={setCidade}
                />
              </div>

              {cidade === "Outra cidade (informar)" && (
                <div>
                  <label
                    htmlFor="lead-outra-cidade"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#000204] dark:text-[#F4F5F6]"
                  >
                    Informe a cidade
                  </label>
                  <input
                    id="lead-outra-cidade"
                    type="text"
                    required
                    value={outraCidade}
                    onChange={(e) => setOutraCidade(e.target.value)}
                    placeholder="Ex.: Marechal Cândido Rondon/PR"
                    className={inputClassName}
                  />
                </div>
              )}

              <PremiumSelect
                id="lead-interesse"
                label="Qual é o seu interesse?"
                value={interesse}
                options={QUALIFICATION_OPTIONS.interesses}
                onChange={setInteresse}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <PremiumSelect
                  id="lead-etapa"
                  label="Em qual etapa você está?"
                  value={etapa}
                  options={QUALIFICATION_OPTIONS.etapas}
                  onChange={setEtapa}
                />

                <PremiumSelect
                  id="lead-viabilizacao"
                  label="Como pretende viabilizar o projeto? (Opcional)"
                  value={viabilizacao}
                  placeholder="Selecione uma opção"
                  options={QUALIFICATION_OPTIONS.viabilizacao}
                  onChange={setViabilizacao}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                data-cursor-label="Enviar"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#000204] px-6 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-[#0B0E13] hover:shadow-lg disabled:opacity-70 dark:bg-[#E5A93C] dark:text-[#000204] dark:hover:bg-[#F5B94B]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Preparando atendimento...</span>
                  </>
                ) : (
                  <>
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366] dark:text-[#000204]" />
                    <span>Enviar mensagem no WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-[#6B7280] dark:text-[#8F98A3]">
                Atendimento personalizado, sem compromisso.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
