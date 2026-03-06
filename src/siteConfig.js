const siteConfig = {
  name: 'Life Time Smile Dental Clinic',
  shortName: 'Life Time Smile',
  tagline: 'Tu sonrisa para toda la vida',
  instagram: 'lifetimesmile',
  instagramUrl: 'https://www.instagram.com/lifetimesmile/',
  tiktok: 'lifetimesmile3',
  tiktokUrl: 'https://www.tiktok.com/@lifetimesmile3',
  google: {
    rating: 5.0,
    reviews: 5,
  },
  locations: [
    {
      id: 'brisas',
      name: 'Brisas del Golf',
      address: 'Plaza Signature, Piso 2, Consultorio #36, Brisas del Golf, San Miguelito',
      phone: '385-2233',
      whatsapp: '6295-2893',
      whatsappLink: 'https://wa.me/50762952893',
      mapQuery: 'Signature+Plaza+Brisas+del+Golf+San+Miguelito+Panama',
      primary: true,
    },
    {
      id: 'tocumen',
      name: 'Tocumen',
      address: 'Plaza Belén, Local 2, Tocumen',
      phone: '374-1601',
      whatsapp: '6705-4572',
      whatsappLink: 'https://wa.me/50767054572',
      mapQuery: 'Plaza+Belen+Tocumen+Panama',
    },
  ],
  hours: {
    weekdays: 'Lunes a Viernes: 10:00 AM - 7:00 PM',
    saturday: 'Sábados: 9:00 AM - 3:00 PM',
    sunday: 'Domingos: Cerrado',
  },
  team: [
    {
      name: 'Dr. Eivar Franco',
      role: 'Odontopediatra',
      description: 'Especialista en salud dental infantil. Cuidado desde el primer diente.',
    },
  ],
  promos: [
    {
      title: 'Plan de Ortodoncia',
      price: '$40',
      unit: '/mensuales',
      highlight: 'Sin abono inicial',
      details: 'Evaluación previa por $35 incluye consulta, limpieza dental y radiografía panorámica.',
    },
    {
      title: 'Implantes Dentales',
      price: '$999',
      unit: '',
      highlight: 'Financiamiento a 10 meses',
      details: 'Recupera tu sonrisa con implantes de alta calidad.',
    },
    {
      title: 'Prótesis Flexibles',
      price: '$350',
      unit: '',
      highlight: 'Comodidad garantizada',
      details: 'Recupera tu sonrisa con prótesis flexibles cómodas y estéticas.',
    },
  ],
  services: [
    {
      id: 'ortodoncia',
      title: 'Ortodoncia',
      description: 'Brackets metálicos, estéticos y planes de ortodoncia accesibles desde $40 mensuales sin abono inicial.',
    },
    {
      id: 'implantes',
      title: 'Implantes Dentales',
      description: 'Implantes con financiamiento disponible a 10 meses. Solución permanente desde $999.',
    },
    {
      id: 'estetica',
      title: 'Estética Dental',
      description: 'Blanqueamiento, carillas y diseño de sonrisa para que luzcas tu mejor versión.',
    },
    {
      id: 'odontopediatria',
      title: 'Odontopediatría',
      description: 'Atención especializada para niños con el Dr. Eivar Franco. Consulta + limpieza desde $35.',
    },
    {
      id: 'protesis',
      title: 'Prótesis Flexibles',
      description: 'Prótesis cómodas y estéticas para recuperar tu sonrisa con naturalidad.',
    },
    {
      id: 'cirugia',
      title: 'Cirugía Maxilofacial',
      description: 'Extracciones de muelas del juicio y procedimientos quirúrgicos especializados.',
    },
    {
      id: 'general',
      title: 'Odontología General',
      description: 'Limpiezas, restauraciones, evaluaciones completas y cuidado preventivo.',
    },
    {
      id: 'periodoncia',
      title: 'Periodoncia',
      description: 'Tratamiento de encías y prevención de enfermedades periodontales.',
    },
  ],
  beforeAfter: [
    {
      before: '/images/image1.png',
      after: '/images/image2.png',
      label: 'Implantes Dentales',
    },
  ],
}

export default siteConfig
