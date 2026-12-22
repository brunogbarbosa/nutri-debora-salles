export const site = {
  name: "Débora Salles",
  profession: "Nutricionista",
  title: "Débora Salles | Nutricionista na Vila da Serra",
  phone: "5531998897119",
  displayPhone: "+55 (31) 99889-7119",
  instagram: "https://www.instagram.com/deborasallesnutri/",
  instagramHandle: "@deborasallesnutri",
  description:
    "Débora Salles, nutricionista especialista em saúde da mulher e fertilidade, com atendimento na Vila da Serra, Nova Lima/MG. Agendamento pelo WhatsApp.",
};

export function whatsappLink(
  message = "Olá, Débora! Gostaria de agendar uma consulta de nutrição. Quais horários estão disponíveis?",
) {
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}
