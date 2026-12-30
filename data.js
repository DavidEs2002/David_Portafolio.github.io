export const contacto = {
  correo: 'pantojaestradad51@gmail.com',
  whatsapp: '573176155715',
  linkedin: '', // pega aquí el enlace de tu perfil
  github: '',
};
export const cv = ''; // guarda el PDF en public/cv.pdf y escribe '/cv.pdf'

export const proyectos = [
  { nombre: 'Conexión Digital ISP', url: 'https://conexiondigitalisp.com', texto: 'Sitio informativo de un proveedor de internet en Caldas.', img: '/capturas/conexiondigital.png' },
  { nombre: 'IK Services', url: 'https://ikservices.com.co', texto: 'Sitio para una consultora de ISP: regulación, conectividad y gestión empresarial.', img: '/capturas/ikservices.png' },
  { nombre: 'Proyecto 22', url: 'https://proyecto22.com.co', texto: 'Sitio para un proveedor de internet en Antioquia: planes y cobertura.', img: '/capturas/proyecto22.png' },
];

export const experiencia = [
  { cargo: 'Ingeniero de Sistemas y Soporte TI', lugar: 'iNariño · Pasto', fecha: 'Actualidad', logros: [
    'Diagnóstico de hardware, software y conectividad con análisis de causa raíz.',
    'Soporte especializado en iPhone, iPad y Mac.',
    'Asesoría a clientes y base de conocimiento de soluciones.' ] },
  { cargo: 'Ingeniero de datos', lugar: 'CGB SAS · Remoto', fecha: '10/2025 – 04/2026', logros: [
    'Aplicativo en VBA para evaluar cartera del sector solidario.',
    'Dashboards en Power BI sobre riesgo crediticio.',
    'Automatización y depuración de información financiera sensible.' ] },
  { cargo: 'Practicante de Ingeniería de Sistemas', lugar: 'Universidad CESMAG · Pasto', fecha: '02/2025 – 06/2025', logros: [
    'Rediseño de perfiles de 200 usuarios de dominio y 2.000 del aplicativo RUAH.',
    'Manual DRP, BIA y pruebas de continuidad de negocio.',
    'Alta disponibilidad con Acronis, Windows Server 2019 y Samba.' ] },
];

export const habilidades = {
  'Desarrollo': 'Python, JavaScript, TypeScript, React, Vue, Node.js, Django, HTML, CSS, Bootstrap',
  'Datos': 'SQL, NoSQL, Power BI, VBA, automatización',
  'DevOps': 'Git, Docker, Linux, Postman',
  'Seguridad': 'Burp Suite, Metasploit, Sqlmap, Wireshark, John the Ripper, Hashcat',
  'Continuidad y auditoría': 'BCP, DRP, BIA, RTO, GPO, análisis de riesgos',
  'Desarrollo con IA': 'Prompt engineering, SDD, TDD, vertical slicing, vibe coding con revisión',
};

export const areas = [
  ['Automatización y datos', 'Aplicativos en VBA, consolidación de información financiera y dashboards en Power BI para decidir sobre riesgo crediticio.', ['VBA','Power BI','SQL']],
  ['Desarrollo full stack', 'Sitios y aplicaciones web, entregados por incrementos pequeños que se pueden probar.', ['JavaScript','Python','React','Django']],
  ['Seguridad informática', 'Mínimo privilegio, segregación de roles, manejo de datos sensibles, pruebas y auditoría.', ['Burp Suite','Wireshark','GPO']],
  ['Continuidad de negocio', 'Manual DRP, ajuste del BIA, objetivos RTO, réplicas de alta disponibilidad y pruebas.', ['BCP/DRP','Acronis','Windows Server']],
  ['Desarrollo con IA', 'Prompts con contexto y criterios de aceptación; reviso y pruebo todo lo generado.', ['Prompt engineering','Vibe coding']],
  ['Soporte TI', 'Análisis de causa raíz, soporte a dispositivos Apple y documentación de soluciones.', ['iPhone','iPad','Mac']],
];
export const flujo = [
  ['Especifico', 'Requisitos, casos de uso y criterios de aceptación (SDD).'],
  ['Pruebo', 'Las pruebas salen de la especificación (TDD).'],
  ['Entrego', 'Funcionalidades completas en ciclos cortos (vertical slicing, Scrum/Kanban).'],
  ['Aseguro', 'Seguridad desde el diseño y validación de salidas de la IA.'],
];
