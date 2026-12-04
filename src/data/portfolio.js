import grabadorTranscripcionImg from "../assets/grabador-ia-transcripcion.webp";
import grabadorConfiguracionImg from "../assets/grabador-ia-configuracion.jpg";
import grabadorGrabandoImg from "../assets/grabador-ia-grabando.jpg";
import grabadorFinalizadoImg from "../assets/grabador-ia-finalizado.png";
import ragFaqTelegramImg from "../assets/rag-faq-telegram-widget.png";
import ragEnviosImg from "../assets/rag-faq-telegram-envios.webp";
import ragDevolucionesImg from "../assets/rag-faq-telegram-devoluciones.webp";
import ragRetrasoImg from "../assets/rag-faq-telegram-retraso.webp";
import asistenteWaRegistroImg from "../assets/asistente-whatsapp-registro.webp";
import asistenteWaRecordatorioImg from "../assets/asistente-whatsapp-recordatorio.webp";
import asistenteWaDashboardImg from "../assets/asistente-whatsapp-dashboard.png";
import asistenteWaTraspasoDashImg from "../assets/asistente-whatsapp-traspaso-dashboard.png";
import asistenteWaBarberiaPortadaImg from "../assets/asistente-whatsapp-barberia-portada.png";
import asistenteWaBarberia1Img from "../assets/asistente-whatsapp-barberia-1.jpg";
import asistenteWaBarberia2Img from "../assets/asistente-whatsapp-barberia-2.png";
import asistenteWaBarberia3Img from "../assets/asistente-whatsapp-barberia-3.webp";
import asistenteWaBarberia4Img from "../assets/asistente-whatsapp-barberia-4.webp";
import asistenteWaTraspaso1Img from "../assets/asistente-whatsapp-traspaso-1.webp";
import asistenteWaTraspaso2Img from "../assets/asistente-whatsapp-traspaso-2.webp";
import hcInicioImg from "../assets/autollenado-hc-1-inicio.png";
import hcComoFuncionaImg from "../assets/autollenado-hc-2-como-funciona.png";
import hcPrivacidadImg from "../assets/autollenado-hc-3-privacidad.png";
import hcOtrosSistemasImg from "../assets/autollenado-hc-4-otros-sistemas.png";

export const profile = {
  name: "Jose Ahumada",
  fullName: "Jose Luis Ahumada Navarro",
  role: "Full Stack · Asistentes de WhatsApp con IA",
  greet: "Hola, mi nombre es",
  blurb:
    "Construyo asistentes de WhatsApp con IA para negocios: agendan citas, registran clientes, envían recordatorios y pasan la conversación a una persona cuando hace falta. Sobre la API oficial de Meta, probados con número real.",
  location: "Medellín, Colombia",
  available: true,
  email: "ingeniero.jose.ahumada@gmail.com",
  phone: "+57 300 423 7458",
  stats: [
    { value: "1+", label: "Años con IA aplicada" },
    { value: "6", label: "Proyectos publicados" },
    { value: "WhatsApp", label: "API oficial de Meta" },
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/jose-ahumada-navarro/",
    github: "https://github.com/Joseberseker",
    whatsapp: "https://wa.me/573004237458",
  },
};

export const navItems = [
  { id: "inicio", label: "Inicio" },
  { id: "mis-proyectos", label: "Proyectos" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "experiencia", label: "Experiencia" },
  { id: "contacto", label: "Contacto" },
];

export const skills = [
  { id: 1, title: "Python", logo: "bx bxl-python", color: "#3776AB" },
  { id: 2, title: "TypeScript", logo: "bx bxl-typescript", color: "#3178C6" },
  { id: 3, title: "JavaScript", logo: "bx bxl-javascript", color: "#F7DF1E" },
  { id: 4, title: "React", logo: "bx bxl-react", color: "#00D8FF" },
  { id: 5, title: "Node.js", logo: "bx bxl-nodejs", color: "#339933" },
  { id: 6, title: "PostgreSQL", logo: "bx bxl-postgresql", color: "#336791" },
  { id: 7, title: "MongoDB", logo: "bx bxl-mongodb", color: "#4DB33D" },
  { id: 8, title: "Docker", logo: "bx bxl-docker", color: "#1D63ED" },
  { id: 9, title: "AWS", logo: "bx bxl-aws", color: "#FF9900" },
  { id: 10, title: "GitHub", logo: "bx bxl-github", color: "#E6F1FF" },
];

export const techTags = [
  "Python",
  "FastAPI",
  "NestJS",
  "TypeScript",
  "LangChain",
  "WhatsApp Cloud API",
  "Gemini",
  "RAG",
  "Supabase",
  "Wompi",
  "Webhooks",
  "AWS",
  "Docker",
  "PostgreSQL",
  "Redis",
  "React",
  "Telegram Bot API",
];

// category: "profesional" (para un cliente) o "personal"; Proyectos.jsx los agrupa así.
export const projectCategories = [
  { id: "profesional", label: "Profesionales", desc: "Productos hechos para clientes y en uso real." },
  { id: "personal", label: "Personales", desc: "Proyectos propios para explorar ideas y tecnologías." },
];

export const projects = [
  {
    id: 2,
    category: "profesional",
    name: "Auto-Llenado HC",
    status: "En producción",
    stack: ["Chrome Extension", "JavaScript", "Supabase", "PostgreSQL", "Deno", "Wompi"],
    desc: "Extensión de Chrome por suscripción para médicos: llena la historia clínica a partir de una nota con etiquetas, 100% en el navegador. Login con Google, licencias con RLS y RPC en Supabase, pagos con Wompi vía webhook y mapa de campos servido desde el servidor.",
    accent: "#2563eb",
    icon: "bx bx-plus-medical",
    image: hcInicioImg,
    images: [hcInicioImg, hcComoFuncionaImg, hcPrivacidadImg, hcOtrosSistemasImg],
    link: "https://hc-autofill.netlify.app",
    linkLabel: "Ver sitio",
  },
  {
    id: 5,
    category: "personal",
    name: "Asistente Virtual por WhatsApp: agenda de citas para una barbería",
    status: "Funcionando",
    stack: ["Python", "FastAPI", "WhatsApp Cloud API", "Gemini", "PostgreSQL"],
    desc: "El cliente agenda su cita tocando opciones: sede, servicio con precio, día y hora libre por barbero, con botones y listas nativas de WhatsApp. La disponibilidad se calcula en código, la base impide dobles reservas y cada cita envía recordatorios 24 h y 1 h antes. Corre sobre la misma plataforma multinegocio, en otro número.",
    accent: "#25d366",
    icon: "bx bx-cut",
    image: asistenteWaBarberiaPortadaImg,
    images: [asistenteWaBarberiaPortadaImg, asistenteWaBarberia1Img, asistenteWaBarberia2Img, asistenteWaBarberia3Img, asistenteWaBarberia4Img],
    // ids de YouTube (Shorts verticales por defecto): van después de la última captura
    videos: ["dWz-LcqPYKk"],
    link: "https://github.com/Joseberseker/whatsapp-asistente-ia",
  },
  {
    id: 4,
    category: "personal",
    name: "Asistente Virtual por WhatsApp: atención híbrida (IA + asesor humano)",
    status: "Funcionando",
    stack: ["Python", "FastAPI", "WhatsApp Cloud API", "Gemini", "React", "PostgreSQL"],
    desc: "Cuando el cliente pide un asesor o algo que el bot no resuelve, la IA pasa la conversación a una persona y deja de responder. El asesor contesta desde un panel web en el mismo chat de WhatsApp y luego se la devuelve al bot, respetando la ventana de 24 h de Meta. Probado con número real.",
    accent: "#25d366",
    icon: "bx bx-support",
    image: asistenteWaTraspasoDashImg,
    images: [asistenteWaTraspasoDashImg, asistenteWaTraspaso1Img, asistenteWaTraspaso2Img],
    videos: ["hGasUR9B_LQ", { id: "3B5ESAFRhuQ", horizontal: true }],
    link: "https://github.com/Joseberseker/whatsapp-asistente-ia",
  },
  {
    id: 3,
    category: "personal",
    name: "Asistente Virtual por WhatsApp: registro y recordatorios",
    status: "Funcionando",
    stack: ["Python", "FastAPI", "WhatsApp Cloud API", "Gemini", "Supabase", "PostgreSQL"],
    desc: "Asistente por WhatsApp sobre la API oficial de Meta, con número real. Registra a cada cliente con botones y listas interactivas (autorización de datos, documento, nombre y correo) y crea recordatorios en lenguaje natural que llegan a la hora exacta. Plataforma multinegocio: cada negocio tiene su número, su personalidad y sus módulos.",
    accent: "#25d366",
    icon: "bx bxl-whatsapp",
    image: asistenteWaDashboardImg,
    images: [asistenteWaDashboardImg, asistenteWaRegistroImg, asistenteWaRecordatorioImg],
    videos: ["MnlCXd3MUSQ"],
    link: "https://github.com/Joseberseker/whatsapp-asistente-ia",
  },
  {
    id: 0,
    category: "personal",
    name: "Grabador de Pantalla con IA",
    status: "Publicado",
    stack: ["JavaScript", "Chrome Extension", "WebCodecs", "Whisper"],
    desc: "Extensión de Chrome que graba pantalla, pestaña o ventana, convierte a MP4 en el propio equipo y transcribe el audio con Whisper local: sin backend ni subida de vídeo.",
    accent: "#2dd4bf",
    icon: "bx bx-camera-movie",
    image: grabadorTranscripcionImg,
    images: [grabadorTranscripcionImg, grabadorConfiguracionImg, grabadorGrabandoImg, grabadorFinalizadoImg],
    link: "https://github.com/Joseberseker/grabador-ia",
  },
  {
    id: 1,
    category: "personal",
    name: "Asistente FAQ con RAG (Telegram + Web)",
    status: "Publicado",
    stack: ["Python", "Ollama", "RAG", "Telegram Bot API", "Docker"],
    desc: "Asistente de soporte 100% local (Ollama + Chroma, sin APIs pagas) para un e-commerce: responde por Telegram y por un widget de chat embebible, siempre citando la fuente y con guardrail anti-alucinación.",
    accent: "#2dd4bf",
    icon: "bx bxl-telegram",
    image: ragEnviosImg,
    images: [ragEnviosImg, ragDevolucionesImg, ragRetrasoImg, ragFaqTelegramImg],
    videos: ["ZvT97UK4b9k"],
    link: "https://github.com/Joseberseker/rag-faq-telegram",
  },
];

export const experience = [
  {
    id: 1,
    position: "Desarrollador FullStack",
    company: "Capital Pocket (Pocki)",
    desc: "Flujos inteligentes en WhatsApp (Flows) para recargas, pagos y servicios; soluciones LLM/RAG; NestJS + webhooks; infraestructura AWS (ECS, RDS, S3) y dashboards operativos.",
    cycle: "Oct 2025 — Presente",
    meta: "Medellín · Remoto/Presencial",
  },
  {
    id: 2,
    position: "Ingeniero de Datos Junior",
    company: "ISES Soluciones Especializadas",
    desc: "Pipelines ETL, dashboards de BI, soporte a modelos de IA y automatización bajo SCRUM.",
    cycle: "Oct 2024 — Ene 2025",
    meta: "Colombia",
  },
];
