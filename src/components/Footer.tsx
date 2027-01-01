import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { CGR_BRAND } from "@/lib/cgr-data";

export function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-12 text-sm text-[#4B5563] dark:border-[#1E242C] dark:bg-[#000204] dark:text-[#8F98A3]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 overflow-hidden rounded-full border border-[#E2E8F0] bg-white dark:border-[#1E242C]">
              <Image
                src={assetPath("/images/logo-cgr.webp")}
                alt="Logo CGR Construtora"
                fill
                sizes="36px"
                className="object-contain p-1"
              />
            </div>
            <p className="font-display text-lg font-bold tracking-[0.16em] text-[#000204] dark:text-white">
              {CGR_BRAND.name.toUpperCase()}
            </p>
          </div>
          <p className="mt-2 text-xs">{CGR_BRAND.address}</p>
          <p className="mt-1 text-xs">
            {CGR_BRAND.email} • WhatsApp: {CGR_BRAND.whatsappDisplay}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs">
          <a
            href="#historia"
            className="hover:text-[#B97A14] dark:hover:text-[#E5A93C]"
          >
            Sobre a CGR
          </a>
          <a
            href="#especialidades"
            className="hover:text-[#B97A14] dark:hover:text-[#E5A93C]"
          >
            Soluções
          </a>
          <a
            href="#obras"
            className="hover:text-[#B97A14] dark:hover:text-[#E5A93C]"
          >
            Nossas Obras
          </a>
          <a
            href="#metodo-cgr"
            className="hover:text-[#B97A14] dark:hover:text-[#E5A93C]"
          >
            Método CGR
          </a>
          <a
            href="#duvidas"
            className="hover:text-[#B97A14] dark:hover:text-[#E5A93C]"
          >
            Dúvidas
          </a>
          <a
            href="#contato"
            className="hover:text-[#B97A14] dark:hover:text-[#E5A93C]"
          >
            Contato
          </a>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-7xl border-t border-[#E2E8F0] px-6 pt-6 text-xs opacity-75 dark:border-[#1E242C]">
        © 2026 {CGR_BRAND.name}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
