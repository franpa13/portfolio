import { SiWhatsapp } from "@icons-pack/react-simple-icons";

const WHATSAPP_NUMBER = "5493883330889";
const WHATSAPP_MESSAGE = "¡Hola Francisco! Vi tu portfolio y quiero consultarte por un proyecto.";

export const WhatsAppButton = () => {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribime por WhatsApp"
      className="group fixed bottom-6 right-3 lg:right-6 z-50 flex items-center"
    >
      {/* Etiqueta al pasar el mouse (escritorio) */}
      <span
        className="hidden lg:block mr-3 px-3 py-1.5 rounded-lg bg-[#161B22] border border-[#2D333B] text-sm text-gray-200 whitespace-nowrap
          opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none"
      >
        ¿Hablamos?
      </span>

      <span className="relative flex items-center justify-center w-10 h-10 rounded-full bg-[#25D366] text-white
        shadow-[0_6px_18px_rgba(37,211,102,0.3)] group-hover:scale-110 transition-transform">
        {/* Onda suave para llamar la atención sin molestar */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping [animation-duration:2.5s]" />
        <SiWhatsapp size={20} className="relative" />
      </span>
    </a>
  );
};
