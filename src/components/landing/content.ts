// Enlaces, planes y preguntas de la landing de createam.cloud.
// Se cobran en el ERP y en OnTurn: aquí solo se muestran, así que tienen que
// coincidir con lo configurado en el ERP (Plataforma › Planes).

export const LINKS = {
  catalogRegister: '/catalogo-digital',
  // Las tiendas se administran en el ERP: /ingresar lleva a su ingreso.
  catalogLogin: '/ingresar',
  // La app del ERP vive en cyberposapp.createam.cloud aunque el sitio ya no diga
  // «CyberPOS»: no cambiar el dominio al renombrar (erpapp… no existe y da 404).
  cyberposRegister: 'https://cyberposapp.createam.cloud/auth/register',
  cyberposLogin: 'https://cyberposapp.createam.cloud/auth/login',
  onturnRegister: 'https://beta.onturn.app/registrar-negocio',
  onturnLogin: 'https://beta.onturn.app/panel',
  // Programa de Aliados: la solicitud y el portal del aliado viven en el ERP.
  allyJoin: 'https://cyberposapp.createam.cloud/aliados/unete',
  allyHome: 'https://cyberposapp.createam.cloud/app/aliado',
  // Consulta de comprobantes para quien compró en un negocio que usa el ERP de Createam:
  // /comprobantes redirige a la página del ERP.
  invoiceLookup: '/comprobantes',
  whatsapp: 'https://wa.me/51945111310',
  email: 'mailto:hola@createam.io',
  custom: 'https://createam.io',
};

export const CONTACT = {
  phone: '+51 945 111 310',
  email: 'hola@createam.io',
};

/**
 * Oferta por tiempo limitado. Apagada, la web muestra solo el precio de cada
 * plan. Encendida, los planes con precio de oferta (segundo dato de `offer`)
 * muestran el regular tachado, el cupo y el plazo, que se cumplen tal como se
 * publican (Código de Consumo, art. 14).
 */
export const OPENING_OFFER: { active: boolean; slots: number; until: string; keepMonths: number } = {
  active: false,
  // Se completan al encenderla
  slots: 0,
  until: '',
  keepMonths: 0,
};

/** Precio que se muestra: el regular o, con la oferta encendida, el de oferta con el regular tachado. */
function offer(regular: string, opening?: string): { price: string; regular?: string } {
  return OPENING_OFFER.active && opening ? { price: opening, regular } : { price: regular };
}

/** Desde cuánto cuesta al mes, con IGV, un plan armado a la medida. */
export const CUSTOM_PLAN_FROM = 'S/ 59.90';

export interface LandingPlan {
  name: string;
  /** Precio que se paga hoy, con IGV */
  price: string;
  /** Para quién es, en una línea */
  audience?: string;
  /**
   * Precio regular, que se muestra tachado. Solo si de verdad se ofreció a ese
   * precio antes de la oferta: tachar otro número (por ejemplo, el promedio del
   * mercado) es publicidad engañosa (Indecopi, Res. 186-2021/CCD).
   */
  regular?: string;
  /** Lo que más se mira al comparar: comprobantes, usuarios… */
  limits?: string;
  highlighted?: boolean;
  features: string[];
}

export const CYBERPOS_PLANS: LandingPlan[] = [
  {
    name: 'Gratis',
    price: 'S/ 0',
    audience: 'Para probar y ordenar tus ventas',
    limits: '1 usuario · 1 caja',
    features: ['Punto de venta con ticket', 'Inventario simple o agenda de servicios', 'Eliges Productos o Servicios', 'Gratis hasta por 1 año'],
  },
  {
    name: 'Emprendedor',
    ...offer('S/ 49'),
    audience: 'Para empezar a dar boletas y facturas',
    limits: '300 comprobantes al mes · 1 usuario · 1 caja',
    features: ['Punto de venta, ventas e inventario', 'Facturación electrónica SUNAT', '1 almacén'],
  },
  {
    name: 'Mype',
    ...offer('S/ 99'),
    audience: 'Para un negocio con equipo',
    limits: '2,000 comprobantes al mes · 3 usuarios · 5 cajas',
    highlighted: true,
    features: ['Todo lo de Emprendedor', 'Compras, proveedores y finanzas', 'Contabilidad', 'Reportes avanzados', '2 almacenes'],
  },
  {
    name: 'Empresarial',
    ...offer('S/ 199.90'),
    audience: 'Para varios locales o servicio técnico',
    limits: '10,000 comprobantes al mes · 10 usuarios · 20 cajas',
    features: ['Todo lo de Mype', 'Órdenes de servicio, agenda y garantías', 'Acceso por API para integraciones', '10 almacenes'],
  },
];

/** Tabla «Compara los planes» del ERP: una fila por dato, en el orden de CYBERPOS_PLANS. */
export const PLAN_COMPARISON: { label: string; values: (string | boolean)[] }[] = [
  { label: 'Punto de venta e inventario', values: [true, true, true, true] },
  { label: 'Boletas y facturas SUNAT', values: [false, '300 al mes', '2,000 al mes', '10,000 al mes'] },
  { label: 'Usuarios', values: ['1', '1', '3', '10'] },
  { label: 'Cajas', values: ['1', '1', '5', '20'] },
  { label: 'Almacenes', values: ['Inventario simple', '1', '2', '10'] },
  { label: 'Compras, proveedores y finanzas', values: [false, false, true, true] },
  { label: 'Contabilidad', values: [false, false, true, true] },
  { label: 'Órdenes de servicio y garantías', values: [false, false, false, true] },
  { label: 'Acceso por API', values: [false, false, false, true] },
  { label: 'Guías de remisión', values: [false, 'Adicional', 'Adicional', 'Adicional'] },
  { label: 'CRM, proyectos y fabricación a medida', values: [false, 'Adicional', 'Adicional', 'Adicional'] },
];

/**
 * Lo que se agrega a cualquier plan y se cotiza aparte. Todo se activa por plan
 * en el ERP (Plataforma › Planes).
 */
export const PLAN_ADDONS = [
  'Gestión de proyectos',
  'Gestión de compras',
  'Cotizaciones',
  'Guías de remisión',
  'CRM con WhatsApp e Instagram',
  'Fabricación a medida',
  'Inteligencia artificial',
  'Más usuarios',
  'Más almacenes',
];

/**
 * Referencia de mercado: precio mensual con IGV publicado por otros sistemas de
 * venta con facturación electrónica en Perú. Actualizar fecha y rangos juntos.
 */
export const MARKET_REFERENCE = {
  date: '30 de diciembre de 2026',
  vendors: 6,
  rows: [
    { level: 'Plan de entrada', market: 'S/ 34 a 189', plan: 'Emprendedor' },
    { level: 'Plan intermedio', market: 'S/ 58 a 233', plan: 'Mype' },
    { level: 'Plan más completo', market: 'S/ 99 a 390', plan: 'Empresarial' },
  ],
};

/** Precio vigente de un plan del ERP, para los textos que lo mencionan. */
export function erpPrice(name: 'Emprendedor' | 'Mype' | 'Empresarial'): string {
  return CYBERPOS_PLANS.find((plan) => plan.name === name)?.price ?? '';
}

export const RESTAURANT_PLANS: LandingPlan[] = [
  {
    name: 'Restaurante',
    ...offer('S/ 99'),
    audience: 'Para atender mesas sin perder comandas',
    features: ['Salón con zonas y mesas en vivo', 'Comandas desde celular, tablet o caja', 'Comanda impresa en cocina y barra', 'Caja y comprobantes SUNAT'],
  },
  {
    name: 'Restaurante Inteligente',
    ...offer('S/ 169'),
    audience: 'Para cambiar el papel por pantallas',
    highlighted: true,
    features: ['Todo lo del plan Restaurante', 'Pantalla de cocina por estación', 'Pantallas interactivas en las mesas', 'Hasta 20 pantallas de mesa conectadas'],
  },
];

/** Precios del sitio para Catálogo Digital. Los límites de cada plan salen de src/lib/plans.ts. */
export const CATALOG_PLANS: Record<'starter' | 'pro', { price: string; regular?: string; yearly: string }> = {
  starter: { ...offer('S/ 29.90'), yearly: 'S/ 299' },
  pro: { ...offer('S/ 59.90'), yearly: 'S/ 599' },
};

/**
 * Lo que un negocio que empezó con Catálogo Digital puede sumar después, en la
 * misma cuenta del ERP: su tienda vive dentro del ERP, así que crece sin
 * cambiar de sistema ni migrar sus productos. Lo usan la landing, la página de
 * Catálogo Digital y llms.txt.
 */
export const CATALOG_GROWTH: { title: string; text: string }[] = [
  { title: 'Punto de venta y caja', text: 'Vende también en tu local, con Yape, tarjeta y efectivo, y cierra caja cada día.' },
  { title: 'Facturación electrónica SUNAT', text: 'Boletas, facturas y notas de crédito y débito enviadas directo a SUNAT.' },
  { title: 'Guías de remisión', text: 'Guías electrónicas para tus despachos, también directo a SUNAT.' },
  { title: 'Inventario y almacenes', text: 'Un solo stock para tu tienda online y tu local, con varios almacenes y kárdex.' },
  { title: 'Compras y proveedores', text: 'Órdenes de compra, proveedores y cuentas por pagar.' },
  { title: 'Contabilidad', text: 'Asientos automáticos de cada venta y compra, libro diario, libro mayor y balance de comprobación.' },
  { title: 'CRM omnicanal', text: 'Atiende WhatsApp, Instagram y Messenger desde una bandeja, sigue a tus clientes en tu embudo y cotiza desde el chat.' },
];

export const FAQS: { question: string; answer: string }[] = [
  {
    question: '¿Tengo que instalar algo?',
    answer:
      'No. Las tres herramientas funcionan en el navegador del celular o de la computadora. El ERP y OnTurn además se pueden instalar como aplicación desde el mismo navegador.',
  },
  {
    question: '¿El ERP emite comprobantes electrónicos?',
    answer:
      'Sí. Emite boletas, facturas, notas de crédito y débito y guías de remisión, y las envía directamente a SUNAT con el certificado digital de tu negocio. La facturación electrónica está incluida desde el plan Emprendedor; las guías de remisión se agregan como adicional.',
  },
  {
    question: '¿Cobran comisión por mis ventas?',
    answer:
      'En Catálogo Digital y el ERP no: pagas una mensualidad fija. OnTurn es gratis hasta por un año; después tendrá una comisión por reserva y te avisaremos antes de activarla.',
  },
  {
    question: '¿El Catálogo Digital se conecta con un sistema de ventas?',
    answer:
      'Sí. Tu tienda vive dentro del ERP: los productos, fotos, precios y stock se cargan una sola vez y se administran desde Venta online. Cuando tu negocio crece, activas en la misma cuenta punto de venta, facturación electrónica SUNAT, guías de remisión, compras, contabilidad y CRM omnicanal con WhatsApp, Instagram y Messenger, sin cambiar de sistema ni migrar nada.',
  },
  {
    question: '¿Puedo usar mi propio dominio?',
    answer:
      'Sí, en el plan Pro de Catálogo Digital. En el plan Starter tu tienda queda en una dirección como tunegocio.createam.cloud.',
  },
  {
    question: '¿Qué pasa cuando termina el periodo gratis?',
    answer: `En Catálogo Digital la prueba es gratis y después eliges tu plan desde el ERP. En el ERP el plan gratis dura hasta un año y después eliges un plan de pago. En OnTurn, pasado el año gratis, se cobra una comisión por reserva.`,
  },
  {
    question: '¿Puedo tener un plan del ERP a mi medida?',
    answer: `Sí, desde ${CUSTOM_PLAN_FROM} al mes. Partes de un plan y agregas lo que te falta: gestión de proyectos, compras, cotizaciones, guías de remisión, CRM con WhatsApp e Instagram, fabricación a medida, inteligencia artificial, más usuarios o más almacenes. Nos dices qué necesitas y te damos el precio exacto antes de pagar.`,
  },
  ...(OPENING_OFFER.active
    ? [
        {
          question: '¿Cuánto cuesta un sistema de ventas con facturación electrónica en Perú?',
          answer: `Al ${MARKET_REFERENCE.date}, ${MARKET_REFERENCE.vendors} sistemas que revisamos publicaban, con IGV: plan de entrada de ${MARKET_REFERENCE.rows[0].market} al mes, plan intermedio de ${MARKET_REFERENCE.rows[1].market} y plan más completo de ${MARKET_REFERENCE.rows[2].market}. En Createam, con precio de apertura, el plan Emprendedor cuesta ${CYBERPOS_PLANS[1].price}, el Mype ${CYBERPOS_PLANS[2].price} y el Empresarial ${CYBERPOS_PLANS[3].price}, también con IGV. Cada plan incluye cantidades distintas de comprobantes y usuarios.`,
        },
        {
          question: '¿Hasta cuándo dura el precio de apertura?',
          answer: `Es para los primeros ${OPENING_OFFER.slots} negocios que contraten o hasta el ${OPENING_OFFER.until}, lo que ocurra primero. Si entras en ese plazo, mantienes tu precio ${OPENING_OFFER.keepMonths} meses. Después pasas al precio regular, que ves en cada plan, y te avisamos antes.`,
        },
      ]
    : []),
  {
    question: '¿Pueden ir a mi local a instalarlo y capacitarnos?',
    answer:
      'Sí, si lo prefieres. Es opcional: puedes empezar por tu cuenta sin pagar instalación. La visita con instalación y capacitación presencial se cotiza según tu localidad y, si te atiende un aliado, según su tarifa. Te decimos el costo antes y tú decides.',
  },
  {
    question: '¿Hay algún costo que no esté en la página?',
    answer:
      'No. El precio de cada plan ya incluye IGV y no cobramos por instalación ni comisión por venta. Solo la instalación y capacitación presencial, que es opcional, se cotiza aparte. Si necesitas más comprobantes, usuarios o un desarrollo propio, te lo cotizamos antes y decides.',
  },
  {
    question: '¿Cómo se paga?',
    answer:
      'Catálogo Digital y el ERP se pagan desde tu cuenta del ERP, en Ajustes › Mi plan.',
  },
  {
    question: '¿Y si necesito algo que no está aquí?',
    answer:
      'Createam también desarrolla software a medida. Cuéntanos tu caso por WhatsApp y vemos si alguno de los productos lo cubre o si conviene un desarrollo propio.',
  },
];
