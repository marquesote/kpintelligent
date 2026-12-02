export interface SolutionFeature {
  icon: string
  title: string
  description: string
}

export interface SolutionBenefit {
  metric: string
  label: string
  description: string
}

export interface SolutionUseCase {
  sector: string
  title: string
  description: string
}

export interface SolutionPage {
  slug: string
  category: string
  categorySlug: string
  title: string
  subtitle: string
  description: string
  heroImage?: string
  features: SolutionFeature[]
  benefits: SolutionBenefit[]
  useCases: SolutionUseCase[]
  technologies: string[]
  relatedSolutions: string[]
  faq: Array<{ question: string; answer: string }>
}

export const solutionsContent: Record<string, SolutionPage> = {
  // ==========================================
  // INTELIGENCIA DE NEGOCIO
  // ==========================================

  'dashboards-interactivos': {
    slug: 'dashboards-interactivos',
    category: 'Inteligencia de negocio',
    categorySlug: 'bi',
    title: 'Cuadros de mando interactivos',
    subtitle: 'Vea sus datos en tiempo real en cuadros de mando adaptados a cada puesto',
    description: 'Diseñamos y desarrollamos cuadros de mando interactivos que convierten datos complejos en gráficos claros. Se conectan directamente a sus fuentes de datos, se actualizan en tiempo real y permiten a cada usuario explorar la información de su puesto. De la dirección general al equipo de operaciones, cada persona consulta los indicadores que necesita para decidir.',
    features: [
      {
        icon: 'realtime',
        title: 'Actualización en tiempo real',
        description: 'Los cuadros de mando se conectan directamente a sus bases de datos, ERP y CRM, y muestran la información actualizada al segundo. Nadie tiene que exportar ni copiar datos a mano entre hojas de cálculo.',
      },
      {
        icon: 'personalization',
        title: 'Personalización por puesto',
        description: 'Cada usuario ve los indicadores de su función. El director financiero ve márgenes y flujos de caja; el comercial, las oportunidades de venta abiertas; operaciones, la eficiencia de producción.',
      },
      {
        icon: 'drill',
        title: 'Del resumen al detalle',
        description: 'Pase de la vista general al detalle con un solo clic. Analice tendencias, compare periodos y filtre por cualquier dimensión sin conocimientos técnicos.',
      },
      {
        icon: 'alerts',
        title: 'Alertas y notificaciones',
        description: 'Configure alertas automáticas cuando un indicador supere o no alcance un umbral definido. Reciba avisos por correo, Teams o Slack para actuar antes de que el problema crezca.',
      },
    ],
    benefits: [
      {
        metric: '−70 %',
        label: 'Tiempo en informes',
        description: 'Menos tiempo dedicado a elaborar informes a mano y a consolidar datos de varias fuentes.',
      },
      {
        metric: '+45 %',
        label: 'Velocidad de decisión',
        description: 'Con toda la información centralizada y actualizada, las decisiones se toman antes.',
      },
      {
        metric: '100 %',
        label: 'Trazabilidad',
        description: 'Cada dato mostrado tiene una fuente verificable. Se sabe de dónde sale cada cifra.',
      },
      {
        metric: '+30 %',
        label: 'Uso del dato',
        description: 'Más empleados usan datos en sus decisiones diarias porque consultarlos es sencillo.',
      },
    ],
    useCases: [
      {
        sector: 'Comercio',
        title: 'Cuadro de mando de ventas omnicanal',
        description: 'Cadena de más de 50 tiendas que unificó los datos de punto de venta, tienda online y marketplace en un solo cuadro de mando. El equipo comercial pasó de preparar informes en 3 días a consultar los datos en tiempo real.',
      },
      {
        sector: 'Finanzas',
        title: 'Cuadro de mando de tesorería',
        description: 'Entidad financiera que centralizó posiciones de caja, previsiones de flujo y conciliación bancaria en un cuadro de mando interactivo con alertas automáticas de desviación.',
      },
      {
        sector: 'Manufactura',
        title: 'Control de producción en planta',
        description: 'Empresa industrial que siguió el OEE, los tiempos de parada, las tasas de defectos y el consumo energético en cuadros de mando de planta actualizados cada 5 minutos.',
      },
    ],
    technologies: ['Power BI', 'Tableau', 'Qlik Sense', 'Looker', 'Google Data Studio', 'Apache Superset', 'Grafana'],
    relatedSolutions: ['reporting-automatizado', 'power-bi-tableau-qlik', 'calidad-gobierno-dato'],
    faq: [
      {
        question: '¿Cuánto se tarda en implantar un cuadro de mando?',
        answer: 'Un cuadro de mando básico puede estar en marcha en 2-4 semanas. Los proyectos con varias fuentes de datos e integraciones suelen requerir entre 6 y 12 semanas, incluidos el modelado de datos y la validación.',
      },
      {
        question: '¿Necesitamos comprar licencias de software?',
        answer: 'Depende de la herramienta elegida. Power BI Pro parte de 8,40 €/usuario/mes. Tableau tiene planes desde 15 €/usuario/mes. También trabajamos con herramientas de código abierto como Apache Superset o Metabase, sin coste de licencia.',
      },
      {
        question: '¿Pueden conectarse a nuestro ERP y CRM actual?',
        answer: 'Sí. Nos conectamos con los principales ERP (SAP, Navision, Odoo, Sage) y CRM (Salesforce, HubSpot, Dynamics 365), además de bases de datos SQL, API REST, archivos Excel y Google Sheets.',
      },
    ],
  },

  'reporting-automatizado': {
    slug: 'reporting-automatizado',
    category: 'Inteligencia de negocio',
    categorySlug: 'bi',
    title: 'Informes automáticos',
    subtitle: 'Deje de elaborar informes a mano y dedique ese tiempo al análisis',
    description: 'Automatizamos todo el ciclo de los informes: desde la extracción de datos de varias fuentes hasta el envío a cada destinatario. Se evitan los errores de copia, todos reciben las mismas cifras y su equipo recupera cientos de horas al año para tareas de más valor.',
    features: [
      {
        icon: 'schedule',
        title: 'Programación flexible',
        description: 'Configure informes diarios, semanales, mensuales o bajo demanda. Defina horarios de ejecución, destinatarios y formatos de entrega (PDF, Excel, correo, portal web) según las necesidades de cada área.',
      },
      {
        icon: 'multiformat',
        title: 'Varios formatos y canales',
        description: 'Genere informes en PDF, Excel, PowerPoint o HTML. Distribúyalos por correo, SharePoint, Teams o portales web internos, o intégrelos directamente en sus aplicaciones corporativas.',
      },
      {
        icon: 'consistency',
        title: 'Coherencia y fiabilidad',
        description: 'Cada informe se genera desde la misma fuente de datos y con las mismas reglas de negocio. Desaparecen las discrepancias entre departamentos: todos trabajan con las mismas cifras.',
      },
      {
        icon: 'template',
        title: 'Plantillas corporativas',
        description: 'Diseñamos plantillas alineadas con su imagen corporativa. Incluyen gráficos, tablas y texto automático que se completan sin intervención manual.',
      },
    ],
    benefits: [
      {
        metric: '−85 %',
        label: 'Tiempo de elaboración',
        description: 'Informes que antes requerían horas de trabajo manual se generan automáticamente en minutos.',
      },
      {
        metric: '0',
        label: 'Errores humanos',
        description: 'La automatización evita los errores de copia, pegado y cálculo manual que comprometen la integridad de los datos.',
      },
      {
        metric: '+200 h',
        label: 'Horas liberadas al año',
        description: 'Tiempo que su equipo puede dedicar al análisis, a interpretar tendencias y a decidir.',
      },
      {
        metric: '24/7',
        label: 'Disponibilidad',
        description: 'Los informes se generan y se envían solos, también fuera del horario laboral, en festivos y fines de semana.',
      },
    ],
    useCases: [
      {
        sector: 'Banca',
        title: 'Informes regulatorios automáticos',
        description: 'Entidad financiera que automatizó más de 40 informes regulatorios mensuales. El tiempo de preparación pasó de 5 días a 4 horas y desaparecieron los errores de cumplimiento.',
      },
      {
        sector: 'Comercio',
        title: 'Informes de cierre diario',
        description: 'Cadena de tiendas que implantó informes automáticos de cierre diario para 120 tiendas, con ventas, inventario y personal, enviados a las 7:00 a cada director de tienda.',
      },
      {
        sector: 'Logística',
        title: 'Informes de flota en tiempo real',
        description: 'Empresa de transporte que automatizó los informes de rendimiento de flota, consumo de combustible y tiempos de entrega, con alertas automáticas ante desviaciones de los indicadores fijados.',
      },
    ],
    technologies: ['Power BI Paginated Reports', 'SSRS', 'Power Automate', 'Python', 'Apache Airflow', 'Crystal Reports', 'SQL Server'],
    relatedSolutions: ['dashboards-interactivos', 'power-bi-tableau-qlik', 'etl-data-warehousing'],
    faq: [
      {
        question: '¿Qué tipos de informes se pueden automatizar?',
        answer: 'Casi cualquier informe recurrente: cierres diarios o mensuales, informes financieros, de ventas, de indicadores operativos, regulatorios, de RR. HH. o de control de calidad, entre otros.',
      },
      {
        question: '¿Es necesario cambiar nuestros sistemas actuales?',
        answer: 'No. Nos conectamos a sus sistemas actuales (ERP, CRM, bases de datos, ficheros) sin migrar ni modificar su infraestructura.',
      },
      {
        question: '¿Se pueden personalizar los informes por destinatario?',
        answer: 'Sí. Cada destinatario puede recibir una vista con los datos de su área, región o responsabilidad, a partir del mismo informe base con filtros dinámicos.',
      },
    ],
  },

  'power-bi-tableau-qlik': {
    slug: 'power-bi-tableau-qlik',
    category: 'Inteligencia de negocio',
    categorySlug: 'bi',
    title: 'Power BI, Tableau & Qlik',
    subtitle: 'Equipo con certificaciones oficiales en Power BI, Tableau y Qlik',
    description: 'Somos socios certificados de Power BI, Tableau y Qlik. No vendemos herramientas: analizamos sus necesidades, su tecnología actual y su presupuesto para recomendar la que mejor encaja en su empresa. Nuestro equipo tiene certificaciones oficiales en las tres plataformas, lo que nos permite implantar, migrar y optimizar cualquiera de ellas.',
    features: [
      {
        icon: 'powerbi',
        title: 'Microsoft Power BI',
        description: 'Encaja en empresas que ya trabajan con Microsoft (Azure, Office 365, Dynamics). Tiene el precio de licencia más bajo de las tres, integración nativa con Excel y funciones de IA con Copilot.',
      },
      {
        icon: 'tableau',
        title: 'Tableau',
        description: 'Herramienta de visualización avanzada y análisis exploratorio. Pensada para equipos de analistas que necesitan flexibilidad y quieren explicar los datos con un relato visual.',
      },
      {
        icon: 'qlik',
        title: 'Qlik Sense',
        description: 'Su motor asociativo permite explorar los datos sin rutas predefinidas. Sirve para descubrir patrones y relaciones entre datos que no aparecen en un análisis guiado.',
      },
      {
        icon: 'migration',
        title: 'Migración entre plataformas',
        description: 'Hacemos migraciones completas entre plataformas de BI y conservamos modelos de datos, lógica de negocio y gráficos. Reducimos al mínimo el efecto en el trabajo diario.',
      },
    ],
    benefits: [
      {
        metric: '100 %',
        label: 'Cobertura de herramientas',
        description: 'No dependemos de un solo proveedor. Recomendamos la herramienta que mejor encaja en cada caso de uso y presupuesto.',
      },
      {
        metric: '+15',
        label: 'Certificaciones oficiales',
        description: 'Nuestro equipo suma más de 15 certificaciones oficiales entre Power BI, Tableau y Qlik.',
      },
      {
        metric: '−40 %',
        label: 'Coste total de propiedad',
        description: 'Ajustamos licencias, modelado de datos y arquitectura para reducir el coste total de la plataforma de BI.',
      },
      {
        metric: '+60 %',
        label: 'Rendimiento de consultas',
        description: 'Optimizamos los modelos de datos y las fórmulas (DAX, LOD, set analysis) para que los cuadros de mando carguen en segundos.',
      },
    ],
    useCases: [
      {
        sector: 'Corporativo',
        title: 'Migración de Qlik a Power BI',
        description: 'Gran corporación que migró más de 200 informes de QlikView a Power BI, aprovechó las licencias de Microsoft 365 que ya tenía y redujo el coste de BI un 45 %.',
      },
      {
        sector: 'Consultoría',
        title: 'Implantación de Tableau Server',
        description: 'Consultora internacional que desplegó Tableau Server para 500 analistas, con gobierno de contenido, seguridad a nivel de fila y catálogo de datos centralizado.',
      },
      {
        sector: 'Industria',
        title: 'Qlik Sense para producción',
        description: 'Empresa manufacturera que implantó Qlik Sense para analizar la producción y usó el motor asociativo para descubrir correlaciones entre calidad, materias primas y condiciones ambientales.',
      },
    ],
    technologies: ['Power BI Desktop', 'Power BI Service', 'Power BI Premium', 'Tableau Desktop', 'Tableau Server', 'Tableau Cloud', 'Qlik Sense', 'QlikView', 'NPrinting'],
    relatedSolutions: ['dashboards-interactivos', 'reporting-automatizado', 'etl-data-warehousing'],
    faq: [
      {
        question: '¿Cuál es la mejor herramienta de BI para mi empresa?',
        answer: 'Depende de su tecnología actual, su presupuesto y sus necesidades. Power BI encaja en entornos Microsoft y tiene el precio más bajo. Tableau destaca en visualización avanzada. Qlik, en la exploración libre de datos. Hacemos una evaluación gratuita para recomendarle una opción.',
      },
      {
        question: '¿Podemos combinar varias herramientas?',
        answer: 'Sí. Muchas empresas usan Power BI para los informes operativos y Tableau para el análisis exploratorio avanzado. Le ayudamos a diseñar una arquitectura mixta coherente.',
      },
      {
        question: '¿Ofrecen formación en estas herramientas?',
        answer: 'Sí. Impartimos formación de nivel básico a avanzado en las tres plataformas, con programas adaptados al perfil de cada usuario (analistas, directivos, desarrolladores).',
      },
    ],
  },

  // ==========================================
  // INGENIERÍA DE DATOS
  // ==========================================

  'etl-data-warehousing': {
    slug: 'etl-data-warehousing',
    category: 'Ingeniería de datos',
    categorySlug: 'data-engineering',
    title: 'ETL & data warehousing',
    subtitle: 'Construimos la base de datos que su empresa necesita para analizar y decidir',
    description: 'Diseñamos e implantamos procesos ETL (extracción, transformación y carga) y almacenes de datos (data warehouses) que crecen con su empresa y reúnen toda su información en una única fuente de verdad. Conectamos ERP, CRM, bases de datos, API y archivos planos en un repositorio ordenado, limpio y preparado para el análisis.',
    features: [
      {
        icon: 'extraction',
        title: 'Extracción de varias fuentes',
        description: 'Conectamos con cualquier fuente de datos: bases de datos relacionales (SQL Server, PostgreSQL, MySQL), ERP (SAP, Navision, Odoo), CRM (Salesforce, HubSpot), API REST/SOAP, ficheros CSV/Excel y servicios en la nube.',
      },
      {
        icon: 'transformation',
        title: 'Transformación de datos',
        description: 'Aplicamos reglas de negocio, limpieza, eliminación de duplicados, normalización y enriquecimiento. Convertimos datos en bruto en información estructurada y lista para el análisis.',
      },
      {
        icon: 'warehouse',
        title: 'Data warehouse',
        description: 'Diseñamos almacenes de datos con arquitectura en estrella o en copo de nieve, optimizados para consultas analíticas. Los implantamos en la nube (Snowflake, BigQuery, Redshift) o en servidores propios.',
      },
      {
        icon: 'orchestration',
        title: 'Orquestación y monitorización',
        description: 'Automatizamos la ejecución de los procesos ETL con herramientas como Apache Airflow, Azure Data Factory o AWS Glue. Incluimos monitorización, alertas y registros de auditoría.',
      },
    ],
    benefits: [
      {
        metric: '1',
        label: 'Fuente de verdad',
        description: 'Todos los departamentos trabajan con los mismos datos y desde la misma fuente, sin islas de información ni discrepancias.',
      },
      {
        metric: '−90 %',
        label: 'Tiempo de preparación',
        description: 'Los analistas dejan de «limpiar» datos a mano y se centran en sacar conclusiones útiles para el negocio.',
      },
      {
        metric: '99,9 %',
        label: 'Disponibilidad',
        description: 'Procesos ETL monitorizados 24/7, con recuperación automática ante fallos y alertas tempranas.',
      },
      {
        metric: '10x',
        label: 'Velocidad de consulta',
        description: 'Con los datos ya procesados y optimizados, consultas analíticas que antes tardaban horas se ejecutan en segundos.',
      },
    ],
    useCases: [
      {
        sector: 'Comercio',
        title: 'Data warehouse omnicanal',
        description: 'Cadena de tiendas que unificó datos de TPV, tienda online, fidelización y logística en un data warehouse en Snowflake, lo que permitió analizar al cliente en todos los canales y optimizar el inventario.',
      },
      {
        sector: 'Farmacéutica',
        title: 'ETL para ensayos clínicos',
        description: 'Laboratorio farmacéutico que automatizó la carga y transformación de datos de ensayos clínicos desde 15 fuentes diferentes. El tiempo de consolidación pasó de semanas a horas.',
      },
      {
        sector: 'Finanzas',
        title: 'Consolidación financiera multientidad',
        description: 'Grupo financiero con 8 filiales que centralizó la consolidación contable en un data warehouse, automatizó las eliminaciones intercompañía y genera los estados financieros consolidados en minutos.',
      },
    ],
    technologies: ['Azure Data Factory', 'AWS Glue', 'Apache Airflow', 'dbt', 'Snowflake', 'BigQuery', 'Amazon Redshift', 'SQL Server SSIS', 'Talend', 'Fivetran'],
    relatedSolutions: ['calidad-gobierno-dato', 'migracion-nube', 'dashboards-interactivos'],
    faq: [
      {
        question: '¿Qué diferencia hay entre un data warehouse y un data lake?',
        answer: 'Un data warehouse almacena datos estructurados y transformados, optimizados para consultas analíticas. Un data lake almacena datos en bruto de cualquier formato. Muchas empresas usan ambos: el data lake como repositorio central y el data warehouse como capa de consumo.',
      },
      {
        question: '¿Cuánto tiempo tarda un proyecto de data warehouse?',
        answer: 'Una primera versión funcional con las fuentes principales puede estar lista en 8-12 semanas. Un proyecto completo, con todas las fuentes, históricos y optimización, suele requerir 4-6 meses.',
      },
      {
        question: '¿Necesitamos infraestructura en la nube?',
        answer: 'No necesariamente. Implantamos data warehouses en la nube (recomendado por su capacidad de crecer y su coste variable) y en servidores propios. Analizamos su caso para recomendar una opción.',
      },
    ],
  },

  'calidad-gobierno-dato': {
    slug: 'calidad-gobierno-dato',
    category: 'Ingeniería de datos',
    categorySlug: 'data-engineering',
    title: 'Calidad y gobierno del dato',
    subtitle: 'Datos limpios, fiables y gobernados como base de cada decisión',
    description: 'La calidad de sus decisiones depende de la calidad de sus datos. Implantamos marcos de gobierno del dato y programas de calidad para que cada dato de su organización sea preciso, completo, coherente y esté disponible a tiempo. Definimos políticas, funciones, procesos y métricas para que los datos pasen de ser un activo pasivo a servir al negocio.',
    features: [
      {
        icon: 'profiling',
        title: 'Perfilado y auditoría de datos',
        description: 'Analizamos el estado actual de sus datos: completitud, unicidad, coherencia, validez y actualidad. Identificamos problemas de fondo, duplicados, valores atípicos y datos huérfanos.',
      },
      {
        icon: 'cleansing',
        title: 'Limpieza y estandarización',
        description: 'Corregimos errores, eliminamos duplicados, normalizamos formatos y completamos datos. Implantamos reglas de validación automáticas para impedir la entrada de datos erróneos.',
      },
      {
        icon: 'catalog',
        title: 'Catálogo de datos',
        description: 'Creamos un inventario completo de los activos de datos de su organización: qué datos existen, dónde están, quién los produce, quién los consume y qué significan para el negocio.',
      },
      {
        icon: 'monitoring',
        title: 'Monitorización continua',
        description: 'Implantamos cuadros de mando de calidad de datos con métricas automáticas y alertas. Detectamos en tiempo real la pérdida de calidad antes de que llegue a los informes y a las decisiones.',
      },
    ],
    benefits: [
      {
        metric: '+95 %',
        label: 'Precisión de datos',
        description: 'Con nuestro marco de calidad, los datos de su organización pueden superar el 95 % de precisión.',
      },
      {
        metric: '−60 %',
        label: 'Tiempo de resolución',
        description: 'Los problemas de datos se detectan y se resuelven automáticamente, lo que acorta la resolución de incidencias.',
      },
      {
        metric: '+35 %',
        label: 'Confianza en datos',
        description: 'Los usuarios confían más en los datos y deciden con información verificada y gobernada.',
      },
      {
        metric: '−50 %',
        label: 'Coste de mala calidad',
        description: 'Menos «coste de la mala calidad»: reprocesos, decisiones erróneas y oportunidades perdidas.',
      },
    ],
    useCases: [
      {
        sector: 'Seguros',
        title: 'Gobierno de datos de cliente',
        description: 'Aseguradora que implantó un marco de gobierno de datos maestros de cliente, eliminó 120.000 registros duplicados y estableció una vista única del cliente (registro maestro).',
      },
      {
        sector: 'Salud',
        title: 'Calidad de datos clínicos',
        description: 'Red hospitalaria que implantó controles de calidad automáticos en los datos de pacientes y redujo un 80 % los errores en historiales clínicos, con más seguridad para el paciente.',
      },
      {
        sector: 'Manufactura',
        title: 'Gestión de datos maestros',
        description: 'Grupo industrial que centralizó y gobernó los datos maestros de producto, proveedor y materiales de 6 plantas, y eliminó incoherencias que causaban errores en la planificación.',
      },
    ],
    technologies: ['Informatica Data Quality', 'Talend Data Quality', 'Great Expectations', 'Apache Griffin', 'Collibra', 'Alation', 'Microsoft Purview', 'Atlan'],
    relatedSolutions: ['etl-data-warehousing', 'data-governance', 'estrategia-datos'],
    faq: [
      {
        question: '¿Cómo se mide la calidad de los datos?',
        answer: 'Evaluamos 6 dimensiones: completitud (% de campos vacíos), unicidad (duplicados), coherencia (datos que coinciden entre sistemas), validez (valores dentro de los rangos permitidos), actualidad (antigüedad del dato) y precisión (correspondencia con la realidad).',
      },
      {
        question: '¿Cuánto cuesta implantar un programa de calidad de datos?',
        answer: 'Depende del alcance. Una auditoría inicial con recomendaciones puede hacerse en 2-4 semanas. Un programa completo de gobierno y calidad de datos se implanta por fases en 3-6 meses.',
      },
      {
        question: '¿Quién se encarga de mantener la calidad una vez implantada?',
        answer: 'Definimos funciones (Data Stewards, Data Owners) y procesos para que su equipo mantenga la calidad. También ofrecemos servicios de mantenimiento y monitorización continua.',
      },
    ],
  },

  'migracion-nube': {
    slug: 'migracion-nube',
    category: 'Ingeniería de datos',
    categorySlug: 'data-engineering',
    title: 'Migración a la nube',
    subtitle: 'Lleve sus datos y su analítica a la nube sin perder información y con los accesos protegidos',
    description: 'Planificamos y ejecutamos la migración de su infraestructura de datos a la nube (Azure, AWS o Google Cloud) con un método por fases pensado para no perder información, reducir al mínimo el efecto en la operativa y aprovechar las capacidades de la nube. Le acompañamos desde el diagnóstico inicial hasta la optimización posterior a la migración.',
    features: [
      {
        icon: 'assessment',
        title: 'Diagnóstico y planificación',
        description: 'Evaluamos su infraestructura actual, sus dependencias, los volúmenes de datos y los requisitos de rendimiento. Diseñamos un plan de migración por fases que reduce los riesgos y el tiempo de inactividad.',
      },
      {
        icon: 'multicloud',
        title: 'Varias nubes, sin ataduras',
        description: 'Trabajamos con los tres grandes proveedores: Microsoft Azure, Amazon Web Services y Google Cloud Platform. Recomendamos la plataforma que mejor encaja en su caso y evitamos la dependencia de un solo proveedor.',
      },
      {
        icon: 'security',
        title: 'Seguridad y cumplimiento',
        description: 'Implantamos cifrado en tránsito y en reposo, control de acceso detallado, auditoría de accesos y cumplimiento normativo (RGPD, ISO 27001, HIPAA). La seguridad no es opcional.',
      },
      {
        icon: 'optimization',
        title: 'Optimización de costes',
        description: 'Diseñamos arquitecturas en la nube de coste ajustado, con escalado automático, reservas de capacidad y niveles de almacenamiento. Vigilamos el consumo y lo ajustamos de forma continua para evitar facturas inesperadas.',
      },
    ],
    benefits: [
      {
        metric: '−50 %',
        label: 'Costes de infraestructura',
        description: 'Pasar de servidores propios a la nube reduce los costes de equipos, mantenimiento, electricidad y personal técnico dedicado.',
      },
      {
        metric: '∞',
        label: 'Escalabilidad',
        description: 'Amplíe recursos bajo demanda en minutos. Procese picos de trabajo sin depender de la capacidad de los equipos.',
      },
      {
        metric: '99,99 %',
        label: 'Disponibilidad',
        description: 'Las plataformas en la nube ofrecen acuerdos de alta disponibilidad, con redundancia geográfica y recuperación ante desastres.',
      },
      {
        metric: '0',
        label: 'Pérdida de datos',
        description: 'La migración se comprueba con validaciones cruzadas y vuelta atrás automática para no perder ningún dato.',
      },
    ],
    useCases: [
      {
        sector: 'Comercio',
        title: 'Migración a Azure de una cadena nacional',
        description: 'Cadena de tiendas que migró su data warehouse de SQL Server en servidores propios a Azure Synapse Analytics. Redujo los costes de infraestructura un 55 % y mejoró los tiempos de procesamiento un 300 %.',
      },
      {
        sector: 'Finanzas',
        title: 'Plataforma de datos en AWS',
        description: 'Fintech que construyó su plataforma de datos por completo en AWS (S3 + Glue + Redshift + QuickSight). Procesa 2 TB diarios de transacciones con costes un 60 % inferiores a los de la solución en servidores propios.',
      },
      {
        sector: 'Sanidad',
        title: 'Migración segura a Google Cloud',
        description: 'Red de clínicas que migró datos de pacientes a Google Cloud cumpliendo el RGPD, con BigQuery para el análisis, Looker para los informes y cifrado de extremo a extremo.',
      },
    ],
    technologies: ['Microsoft Azure', 'Amazon Web Services', 'Google Cloud Platform', 'Azure Synapse', 'Amazon Redshift', 'BigQuery', 'Snowflake', 'Databricks', 'Terraform', 'Docker'],
    relatedSolutions: ['etl-data-warehousing', 'calidad-gobierno-dato', 'cumplimiento-rgpd'],
    faq: [
      {
        question: '¿Cuánto tiempo requiere una migración a la nube?',
        answer: 'Una migración habitual de data warehouse se ejecuta en 3-6 meses, incluidos diagnóstico, diseño, migración, validación y optimización. Las migraciones con varios sistemas pueden requerir 6-12 meses.',
      },
      {
        question: '¿Habrá tiempo de inactividad durante la migración?',
        answer: 'Planificamos la migración para reducir el efecto al mínimo. Migramos de forma progresiva y hacemos el cambio definitivo en ventanas de mantenimiento, con la vuelta atrás preparada por si fuera necesaria.',
      },
      {
        question: '¿Qué pasa si no cumplimos normativas como el RGPD en la nube?',
        answer: 'Diseñamos la arquitectura en la nube con el cumplimiento normativo desde el inicio. Elegimos regiones de datos en la UE, implantamos cifrado y control de acceso, y documentamos las medidas técnicas.',
      },
    ],
  },

  // ==========================================
  // IA Y ANALÍTICA AVANZADA
  // ==========================================

  'machine-learning': {
    slug: 'machine-learning',
    category: 'IA y analítica avanzada',
    categorySlug: 'ia',
    title: 'Machine learning',
    subtitle: 'Modelos que aprenden de sus datos para automatizar y optimizar procesos',
    description: 'Desarrollamos modelos de machine learning para problemas concretos de negocio: desde la clasificación automática de clientes y la detección de fraude hasta la optimización de precios y la predicción de demanda. Nuestro criterio es práctico: no implantamos machine learning por moda, sino cuando aporta un valor que se puede medir.',
    features: [
      {
        icon: 'classification',
        title: 'Clasificación y segmentación',
        description: 'Modelos que clasifican automáticamente clientes, productos, transacciones o incidencias. Segmentación basada en el comportamiento, no solo en la demografía, para personalizar experiencias y ofertas.',
      },
      {
        icon: 'anomaly',
        title: 'Detección de anomalías',
        description: 'Algoritmos que identifican patrones inusuales en tiempo real: fraude en transacciones, fallos en maquinaria, comportamiento anómalo de usuarios o desviaciones en procesos productivos.',
      },
      {
        icon: 'optimization',
        title: 'Optimización automática',
        description: 'Modelos que ajustan precios de forma dinámica, asignan recursos, planifican rutas o reducen desperdicios. Decisiones que antes dependían de la intuición pasan a apoyarse en datos.',
      },
      {
        icon: 'mlops',
        title: 'MLOps y producción',
        description: 'No nos quedamos en el prototipo. Desplegamos los modelos en producción con monitorización continua, reentrenamiento automático, control de versiones y pruebas A/B para mantener el rendimiento.',
      },
    ],
    benefits: [
      {
        metric: '+25 %',
        label: 'Eficiencia operativa',
        description: 'Los modelos automatizan decisiones repetitivas y su equipo queda libre para tareas de más valor.',
      },
      {
        metric: '−40 %',
        label: 'Costes de fraude',
        description: 'La detección de anomalías reduce las pérdidas por fraude, errores y actividades no autorizadas.',
      },
      {
        metric: '+15 %',
        label: 'Incremento de ingresos',
        description: 'La segmentación y la personalización mejoran la conversión, la venta cruzada y la retención de clientes.',
      },
      {
        metric: '+85 %',
        label: 'Precisión de modelos',
        description: 'Nuestros modelos buscan una precisión del 85 % o superior, con validación documentada y métricas a la vista.',
      },
    ],
    useCases: [
      {
        sector: 'Banca',
        title: 'Detección de fraude en tiempo real',
        description: 'Entidad bancaria que implantó un modelo de detección de fraude que analiza las transacciones en milisegundos. Redujo los falsos positivos un 60 % y detecta un 30 % más de fraude real.',
      },
      {
        sector: 'Comercio',
        title: 'Motor de recomendación',
        description: 'Tienda online que implantó un sistema de recomendación con machine learning. El tique medio subió un 18 % y la tasa de conversión un 12 %, con sugerencias personalizadas en tiempo real.',
      },
      {
        sector: 'Industria',
        title: 'Mantenimiento predictivo',
        description: 'Planta industrial que desplegó modelos sobre datos de sensores IoT para predecir fallos en maquinaria 72 horas antes de que ocurran. Redujo las paradas no planificadas un 45 %.',
      },
    ],
    technologies: ['Python', 'scikit-learn', 'TensorFlow', 'PyTorch', 'XGBoost', 'LightGBM', 'MLflow', 'Kubeflow', 'Amazon SageMaker', 'Azure ML', 'Vertex AI'],
    relatedSolutions: ['analisis-predictivo', 'ia-generativa-chatbots', 'etl-data-warehousing'],
    faq: [
      {
        question: '¿Necesitamos muchos datos para implantar machine learning?',
        answer: 'Depende del problema. Algunos modelos funcionan con miles de registros; otros necesitan millones. Evaluamos la viabilidad antes de empezar y, si los datos no bastan, proponemos enriquecerlos o partir de modelos ya entrenados.',
      },
      {
        question: '¿Cuánto tiempo tarda un proyecto de machine learning?',
        answer: 'Una prueba de concepto puede estar lista en 4-6 semanas. Llevarla a producción con MLOps requiere 2-4 meses más. El plazo depende de la disponibilidad y la calidad de los datos.',
      },
      {
        question: '¿Los modelos necesitan mantenimiento?',
        answer: 'Sí. Los modelos pierden precisión con el tiempo a medida que cambian los patrones de los datos. Implantamos monitorización y reentrenamiento automático para mantenerla.',
      },
    ],
  },

  'ia-generativa-chatbots': {
    slug: 'ia-generativa-chatbots',
    category: 'IA y analítica avanzada',
    categorySlug: 'ia',
    title: 'IA generativa & chatbots',
    subtitle: 'Asistentes y aplicaciones de IA generativa conectados a los datos de su empresa',
    description: 'Implantamos IA generativa conectada a su negocio, no un ChatGPT genérico. Creamos asistentes que conocen su empresa, consultan sus datos internos y responden en lenguaje natural. Desde chatbots de atención al cliente hasta asistentes internos para empleados, conectamos los modelos de lenguaje (LLM) con la información de su empresa mediante RAG (generación aumentada por recuperación).',
    features: [
      {
        icon: 'rag',
        title: 'RAG: respuestas con sus datos',
        description: 'Conectamos los modelos de lenguaje a sus documentos, bases de datos y bases de conocimiento internas. El asistente responde con información precisa y actualizada de su empresa, no con datos genéricos.',
      },
      {
        icon: 'chatbot',
        title: 'Chatbots de empresa',
        description: 'Asistentes de IA para atención al cliente, soporte técnico, consultas de RR. HH. o preguntas frecuentes internas. Disponibles 24/7 en la web, Teams, Slack, WhatsApp o su aplicación corporativa.',
      },
      {
        icon: 'copilot',
        title: 'Asistentes para empleados',
        description: 'Asistentes de IA que ayudan a sus empleados a analizar datos, redactar informes, resumir documentos, buscar información y automatizar tareas repetitivas en lenguaje natural.',
      },
      {
        icon: 'generation',
        title: 'Generación de contenido',
        description: 'IA para generar de forma automática descripciones de producto, correos personalizados, informes redactados, resúmenes ejecutivos y documentación técnica.',
      },
    ],
    benefits: [
      {
        metric: '−60 %',
        label: 'Tiempo de búsqueda',
        description: 'Los empleados encuentran la información interna en segundos preguntando en lenguaje natural, en lugar de buscar en carpetas y documentos.',
      },
      {
        metric: '24/7',
        label: 'Disponibilidad',
        description: 'Los asistentes de IA responden consultas de clientes y empleados las 24 horas, los 7 días de la semana, sin colas de espera.',
      },
      {
        metric: '+40 %',
        label: 'Productividad',
        description: 'Los asistentes internos aumentan la productividad de los equipos al automatizar tareas de búsqueda, redacción y análisis.',
      },
      {
        metric: '−70 %',
        label: 'Solicitudes de soporte',
        description: 'Los chatbots resuelven la mayoría de las consultas recurrentes sin intervención humana y descargan al equipo de soporte.',
      },
    ],
    useCases: [
      {
        sector: 'Legal',
        title: 'Asistente legal con IA',
        description: 'Despacho de abogados que implantó un asistente de IA conectado a su base de jurisprudencia y legislación. Los letrados encuentran precedentes y normativa en segundos.',
      },
      {
        sector: 'Comercio electrónico',
        title: 'Chatbot de atención al cliente',
        description: 'Tienda online que desplegó un chatbot con IA generativa que resuelve el 75 % de las consultas sin intervención humana y conoce el catálogo, los pedidos y las políticas de devolución.',
      },
      {
        sector: 'RR. HH.',
        title: 'Asistente de recursos humanos',
        description: 'Empresa de 2.000 empleados que implantó un asistente de IA para consultas de nómina, vacaciones, beneficios y políticas internas. Las llamadas a RR. HH. bajaron un 65 %.',
      },
    ],
    technologies: ['OpenAI GPT-4', 'Azure OpenAI', 'Claude (Anthropic)', 'LangChain', 'LlamaIndex', 'Pinecone', 'Weaviate', 'ChromaDB', 'Hugging Face', 'AWS Bedrock'],
    relatedSolutions: ['machine-learning', 'analisis-predictivo', 'estrategia-datos'],
    faq: [
      {
        question: '¿Es seguro conectar la IA a nuestros datos internos?',
        answer: 'Sí, si se implanta correctamente. Usamos modelos en servidores propios o API con acuerdos de confidencialidad, cifrado de datos, control de acceso detallado y auditoría. Los datos nunca se usan para entrenar modelos de terceros.',
      },
      {
        question: '¿Puede la IA «inventar» respuestas incorrectas (alucinaciones)?',
        answer: 'Las alucinaciones son un riesgo real. Lo reducimos con RAG (respuestas basadas en documentos fuente), validación de respuestas, cita de fuentes y un nivel mínimo de confianza para mostrar una respuesta.',
      },
      {
        question: '¿Qué coste tiene implantar un chatbot con IA?',
        answer: 'Un chatbot básico con RAG puede estar en marcha desde 5.000 €. Los proyectos con integraciones, varios idiomas y personalización avanzada oscilan entre 15.000 € y 50.000 €. El coste recurrente de API depende del volumen de consultas.',
      },
    ],
  },

  'analisis-predictivo': {
    slug: 'analisis-predictivo',
    category: 'IA y analítica avanzada',
    categorySlug: 'ia',
    title: 'Análisis predictivo',
    subtitle: 'Anticípese con modelos que predicen tendencias, demanda y comportamientos',
    description: 'El análisis predictivo usa datos históricos, algoritmos estadísticos y técnicas de machine learning para estimar la probabilidad de resultados futuros. Permite a las empresas pasar de la analítica descriptiva («¿qué pasó?») a la predictiva («¿qué va a pasar?») y a la prescriptiva («¿qué debemos hacer?»).',
    features: [
      {
        icon: 'forecasting',
        title: 'Previsión de demanda',
        description: 'Modelos de previsión de demanda que combinan series temporales, variables externas (clima, eventos, festivos) y machine learning para predecir ventas, tráfico o consumo con una precisión superior al 90 %.',
      },
      {
        icon: 'churn',
        title: 'Predicción de bajas de clientes',
        description: 'Identifique a los clientes con más probabilidad de darse de baja antes de que se vayan. Active campañas de retención personalizadas a partir de señales predictivas y puntuación de riesgo.',
      },
      {
        icon: 'scoring',
        title: 'Puntuación y propensión',
        description: 'Modelos de puntuación que priorizan contactos comerciales, evalúan el riesgo de crédito, predicen la propensión de compra o estiman la probabilidad de impago. Datos objetivos para decisiones que antes dependían de la intuición.',
      },
      {
        icon: 'timeseries',
        title: 'Series temporales avanzadas',
        description: 'Modelos ARIMA, Prophet, LSTM y N-BEATS para prever métricas financieras, de producción, de logística y de cualquier variable que evolucione en el tiempo.',
      },
    ],
    benefits: [
      {
        metric: '+20 %',
        label: 'Precisión en previsiones',
        description: 'Los modelos predictivos mejoran entre un 15 % y un 35 % las previsiones manuales o basadas en medias simples.',
      },
      {
        metric: '−30 %',
        label: 'Reducción de existencias',
        description: 'La previsión de demanda ajusta los niveles de inventario y reduce tanto los excesos como las faltas de producto.',
      },
      {
        metric: '+25 %',
        label: 'Retención de clientes',
        description: 'Predecir las bajas permite actuar a tiempo y conservar clientes que de otra forma se habrían perdido.',
      },
      {
        metric: '3-6x',
        label: 'Retorno del proyecto',
        description: 'Los proyectos de análisis predictivo suelen devolver entre 3 y 6 veces la inversión en el primer año.',
      },
    ],
    useCases: [
      {
        sector: 'Comercio',
        title: 'Previsión de demanda por tienda',
        description: 'Cadena de supermercados que implantó modelos de previsión de demanda por tienda y categoría. Redujo el desperdicio alimentario un 25 % y las faltas de producto un 40 %.',
      },
      {
        sector: 'Telecomunicaciones',
        title: 'Modelo de prevención de bajas',
        description: 'Operadora de telecomunicaciones que predice los clientes en riesgo de baja con 60 días de antelación y activa ofertas de retención que redujeron las bajas un 22 %.',
      },
      {
        sector: 'Energía',
        title: 'Previsión de consumo energético',
        description: 'Distribuidora eléctrica que predice la demanda energética a 24-72 horas con un error inferior al 3 %, lo que optimiza la compra en el mercado mayorista y ahorra millones.',
      },
    ],
    technologies: ['Python', 'R', 'Prophet (Meta)', 'ARIMA/SARIMA', 'XGBoost', 'LightGBM', 'TensorFlow', 'statsmodels', 'H2O.ai', 'DataRobot'],
    relatedSolutions: ['machine-learning', 'ia-generativa-chatbots', 'dashboards-interactivos'],
    faq: [
      {
        question: '¿Cuántos datos históricos necesitamos para un modelo predictivo?',
        answer: 'Como regla general, al menos 2-3 años de datos históricos para captar patrones estacionales. Para previsiones a corto plazo sin estacionalidad pueden bastar 6-12 meses. Evaluamos su caso concreto.',
      },
      {
        question: '¿Qué precisión puede alcanzar un modelo predictivo?',
        answer: 'Depende del ámbito y de la calidad de los datos. Un modelo de previsión de demanda bien calibrado alcanza errores del 5-15 %. Los modelos de clasificación (bajas, fraude) suelen superar el 85-90 % de precisión.',
      },
      {
        question: '¿Los modelos predictivos reemplazan al juicio humano?',
        answer: 'No. Los modelos dan una base objetiva para decidir, pero el contexto, la estrategia y el criterio experto siguen siendo necesarios. Lo recomendable es combinar la predicción algorítmica con el conocimiento del negocio.',
      },
    ],
  },

  // ==========================================
  // CONSULTORÍA ESTRATÉGICA
  // ==========================================

  'estrategia-datos': {
    slug: 'estrategia-datos',
    category: 'Consultoría estratégica',
    categorySlug: 'consultoria',
    title: 'Estrategia de datos',
    subtitle: 'Diseñamos la hoja de ruta para que su empresa decida con datos',
    description: 'Una estrategia de datos define cómo una organización va a recopilar, gestionar, analizar y aprovechar sus datos para alcanzar sus objetivos de negocio. Diseñamos hojas de ruta completas que alinean la tecnología, los procesos y las personas con la estrategia de su empresa. No se trata solo de herramientas: se trata de crear una cultura en la que cada decisión se apoya en datos.',
    features: [
      {
        icon: 'maturity',
        title: 'Diagnóstico de madurez analítica',
        description: 'Evaluamos la madurez analítica de su organización en 5 dimensiones: estrategia, datos, tecnología, personas y procesos. Identificamos carencias y definimos los pasos para avanzar.',
      },
      {
        icon: 'roadmap',
        title: 'Hoja de ruta de transformación',
        description: 'Diseñamos un plan de transformación por fases con hitos claros, resultados tempranos e inversiones priorizadas. Cada fase entrega un valor concreto y prepara la siguiente.',
      },
      {
        icon: 'culture',
        title: 'Cultura del dato',
        description: 'Implantamos programas de gestión del cambio, formación y alfabetización en datos para que toda la organización trabaje con datos, no solo el departamento de informática.',
      },
      {
        icon: 'roi',
        title: 'Caso de negocio y retorno',
        description: 'Preparamos el caso de negocio detallado de cada iniciativa: inversión necesaria, beneficios esperados, plazo de retorno y métricas de seguimiento. Datos para justificar la inversión en datos.',
      },
    ],
    benefits: [
      {
        metric: '360°',
        label: 'Visión completa',
        description: 'La estrategia de datos alinea tecnología, procesos y personas en torno a objetivos de negocio claros y medibles.',
      },
      {
        metric: '+50 %',
        label: 'Uso del dato',
        description: 'Las organizaciones con una estrategia de datos formal aumentan el uso de herramientas analíticas en toda la empresa.',
      },
      {
        metric: '3-5x',
        label: 'Retorno de las inversiones',
        description: 'Las iniciativas de datos priorizadas con estrategia generan un retorno de 3 a 5 veces superior al de las implantaciones aisladas.',
      },
      {
        metric: '−40 %',
        label: 'Coste de implantación',
        description: 'Una hoja de ruta bien definida evita inversiones duplicadas, tecnologías incompatibles y proyectos sin efecto.',
      },
    ],
    useCases: [
      {
        sector: 'Banca',
        title: 'Transformación digital de una entidad financiera',
        description: 'Banco mediano que definió su estrategia de datos a 3 años y priorizó la unificación de datos de cliente, la automatización de informes regulatorios y los modelos de riesgo. Retorno del 400 % en el primer año.',
      },
      {
        sector: 'Comercio',
        title: 'Estrategia de datos para distribución',
        description: 'Grupo de distribución que diseñó su hoja de ruta analítica: de un data warehouse centralizado a modelos de previsión de demanda y personalización de ofertas. Implantada en 3 fases de 6 meses.',
      },
      {
        sector: 'Industria',
        title: 'Estrategia de datos para Industria 4.0',
        description: 'Empresa manufacturera que definió su estrategia de datos para la transición a Industria 4.0: integración de sensores IoT, data lake, mantenimiento predictivo y gemelos digitales.',
      },
    ],
    technologies: ['Frameworks DAMA-DMBOK', 'DCAM (EDM Council)', 'Data Maturity Models', 'Design Thinking', 'OKRs', 'Business Model Canvas'],
    relatedSolutions: ['data-governance', 'calidad-gobierno-dato', 'etl-data-warehousing'],
    faq: [
      {
        question: '¿Cuánto tiempo lleva definir una estrategia de datos?',
        answer: 'Un diagnóstico de madurez y una hoja de ruta inicial pueden completarse en 6-8 semanas. Una estrategia detallada, con caso de negocio, gobierno y plan de implantación, requiere 3-4 meses.',
      },
      {
        question: '¿Necesitamos un director de datos (CDO)?',
        answer: 'No necesariamente al inicio. Pero una estrategia de datos necesita un responsable en la dirección. Podemos actuar como CDO interino mientras se define la estructura organizativa adecuada.',
      },
      {
        question: '¿Por dónde empezamos si no tenemos nada?',
        answer: 'Empezamos siempre por el diagnóstico: entendemos su situación actual, sus objetivos de negocio y sus problemas. A partir de ahí definimos primeros resultados de valor rápido mientras construimos la estrategia a largo plazo.',
      },
    ],
  },

  'data-governance': {
    slug: 'data-governance',
    category: 'Consultoría estratégica',
    categorySlug: 'consultoria',
    title: 'Data governance',
    subtitle: 'Establezca el marco que asegura la calidad, la seguridad y la trazabilidad de sus datos',
    description: 'El data governance (gobierno del dato) establece las políticas, funciones, procesos y tecnologías necesarios para gestionar los datos como un activo estratégico. Implantamos marcos de gobierno del dato que definen quién puede acceder a qué datos, cómo se asegura su calidad, cómo se protege la privacidad y cómo se cumple la normativa.',
    features: [
      {
        icon: 'framework',
        title: 'Marco de gobierno',
        description: 'Diseñamos un marco de gobierno del dato adaptado a su organización, basado en estándares internacionales (DAMA-DMBOK, EDM Council) y pensado para aplicarse en la práctica.',
      },
      {
        icon: 'roles',
        title: 'Funciones y responsabilidades',
        description: 'Definimos la estructura organizativa del dato: Data Owners (propietarios de negocio), Data Stewards (custodios), ingenieros de datos y comités de gobierno, con funciones y responsabilidades claras.',
      },
      {
        icon: 'policies',
        title: 'Políticas y estándares',
        description: 'Redactamos políticas de clasificación de datos, acceso, retención, calidad, privacidad y seguridad. También estándares de nomenclatura, definiciones de negocio y un diccionario de datos corporativo.',
      },
      {
        icon: 'lineage',
        title: 'Linaje y trazabilidad',
        description: 'Implantamos herramientas que trazan el origen, la transformación y el destino de cada dato. Usted sabe de dónde viene cada cifra de un informe y qué transformaciones ha tenido.',
      },
    ],
    benefits: [
      {
        metric: '+80 %',
        label: 'Confianza en datos',
        description: 'Con políticas claras y funciones definidas, la organización confía en los datos para tomar decisiones críticas.',
      },
      {
        metric: '−70 %',
        label: 'Incidencias de datos',
        description: 'Un gobierno del dato maduro previene los problemas en origen y reduce las incidencias de calidad.',
      },
      {
        metric: '100 %',
        label: 'Trazabilidad',
        description: 'Cada dato tiene un propietario, una fuente conocida y un linaje documentado. Es la base de las auditorías y del cumplimiento.',
      },
      {
        metric: '−45 %',
        label: 'Tiempo de localización',
        description: 'El catálogo de datos y el diccionario de negocio permiten encontrar cualquier dato de la organización en segundos.',
      },
    ],
    useCases: [
      {
        sector: 'Banca',
        title: 'Gobierno del dato para BCBS 239',
        description: 'Entidad bancaria que implantó un marco de gobierno del dato para cumplir los principios BCBS 239 de agregación de datos de riesgo, con el linaje completo de esos datos.',
      },
      {
        sector: 'Salud',
        title: 'Gobierno de datos sanitarios',
        description: 'Red hospitalaria que estableció políticas de gobierno para datos de pacientes, ensayos clínicos e investigación, con controles de calidad, privacidad y cumplimiento normativo.',
      },
      {
        sector: 'Corporativo',
        title: 'Data governance en un grupo multinacional',
        description: 'Grupo multinacional presente en 12 países que unificó la definición de «cliente», «venta» y «margen» mediante un diccionario de datos corporativo y comités de gobierno.',
      },
    ],
    technologies: ['Collibra', 'Alation', 'Microsoft Purview', 'Atlan', 'Apache Atlas', 'Informatica', 'DAMA-DMBOK', 'EDM Council DCAM'],
    relatedSolutions: ['calidad-gobierno-dato', 'estrategia-datos', 'cumplimiento-rgpd'],
    faq: [
      {
        question: '¿El data governance es solo para grandes empresas?',
        answer: 'No. Cualquier empresa que decida con datos se beneficia del gobierno del dato. Para pymes implantamos marcos ágiles y prácticos que no exigen grandes inversiones en herramientas.',
      },
      {
        question: '¿Cuánto tardan en verse resultados?',
        answer: 'Los primeros resultados se ven en 3-4 meses: catálogo de datos, funciones definidas y primeras métricas de calidad. Un programa de gobierno maduro se consolida en 12-18 meses.',
      },
      {
        question: '¿Necesitamos herramientas específicas?',
        answer: 'Depende del tamaño de la organización. Las empresas pequeñas pueden empezar con herramientas de código abierto o incluso con SharePoint. A las grandes les convienen plataformas como Collibra, Alation o Microsoft Purview.',
      },
    ],
  },

  'cumplimiento-rgpd': {
    slug: 'cumplimiento-rgpd',
    category: 'Consultoría estratégica',
    categorySlug: 'consultoria',
    title: 'Cumplimiento RGPD',
    subtitle: 'Protección de datos personales y cumplimiento normativo sin frenar su negocio',
    description: 'El Reglamento General de Protección de Datos (RGPD) no es solo una obligación legal: también sirve para ganar la confianza de sus clientes. Implantamos un programa de cumplimiento completo que cubre los aspectos técnicos, organizativos y legales del RGPD y alinea la protección de datos con sus procesos de negocio y su estrategia de datos.',
    features: [
      {
        icon: 'audit',
        title: 'Auditoría de cumplimiento',
        description: 'Evaluamos el nivel actual de cumplimiento del RGPD: registro de actividades de tratamiento, bases de legitimación, análisis de riesgos, medidas técnicas y organizativas, y derechos de los interesados.',
      },
      {
        icon: 'privacy',
        title: 'Privacidad desde el diseño',
        description: 'Incorporamos la protección de datos desde el diseño de cualquier sistema, aplicación o proceso. No como un añadido posterior, sino como un principio de la arquitectura.',
      },
      {
        icon: 'dpia',
        title: 'Evaluaciones de impacto (EIPD)',
        description: 'Hacemos evaluaciones de impacto en la protección de datos para tratamientos de alto riesgo: perfilado, decisiones automatizadas, datos de salud, videovigilancia y grandes volúmenes de datos.',
      },
      {
        icon: 'rights',
        title: 'Gestión de derechos ARCO+',
        description: 'Implantamos procesos y herramientas para gestionar los derechos de acceso, rectificación, cancelación, oposición, portabilidad y olvido de forma automatizada y dentro de los plazos legales.',
      },
    ],
    benefits: [
      {
        metric: '100 %',
        label: 'Cumplimiento normativo',
        description: 'Programa completo que cubre todos los requisitos del RGPD, la LOPDGDD y las directrices de la AEPD.',
      },
      {
        metric: '0 €',
        label: 'Sanciones evitadas',
        description: 'Las sanciones por incumplir el RGPD pueden alcanzar los 20 M€ o el 4 % de la facturación global. El programa está diseñado para prevenirlas.',
      },
      {
        metric: '+30 %',
        label: 'Confianza del cliente',
        description: 'Los clientes valoran a las empresas que demuestran un compromiso real con la protección de sus datos.',
      },
      {
        metric: '<72 h',
        label: 'Respuesta ante brecha',
        description: 'Protocolo de notificación de brechas de seguridad implantado para cumplir el plazo de 72 horas ante la AEPD.',
      },
    ],
    useCases: [
      {
        sector: 'Comercio electrónico',
        title: 'Programa RGPD para comercio electrónico',
        description: 'Tienda online con 2 millones de clientes que implantó un programa RGPD completo: consentimientos detallados, gestión de cookies, derechos automatizados y privacidad desde el diseño en los nuevos desarrollos.',
      },
      {
        sector: 'Salud',
        title: 'RGPD para datos sanitarios',
        description: 'Red de clínicas que implantó medidas reforzadas para datos de salud: cifrado, seudonimización, evaluaciones de impacto, formación del personal sanitario y protocolos de brecha.',
      },
      {
        sector: 'RR. HH.',
        title: 'Cumplimiento en gestión de personal',
        description: 'Empresa multinacional que regularizó el tratamiento de datos de empleados en 8 países: transferencias internacionales, videovigilancia, control horario y canal de denuncias.',
      },
    ],
    technologies: ['OneTrust', 'TrustArc', 'Securiti', 'Microsoft Priva', 'Data Loss Prevention (DLP)', 'Cifrado AES-256', 'IAM/PAM'],
    relatedSolutions: ['data-governance', 'calidad-gobierno-dato', 'estrategia-datos'],
    faq: [
      {
        question: '¿Estamos obligados a cumplir con el RGPD?',
        answer: 'Si su empresa trata datos personales de ciudadanos de la UE (clientes, empleados, proveedores), sí. El RGPD se aplica con independencia del tamaño de la empresa, aunque las obligaciones se adaptan al nivel de riesgo.',
      },
      {
        question: '¿Necesitamos un delegado de protección de datos (DPO)?',
        answer: 'Es obligatorio para administraciones públicas, empresas cuya actividad principal implique el tratamiento a gran escala de datos sensibles y empresas que hagan una observación sistemática a gran escala. Para el resto es recomendable, pero no obligatorio.',
      },
      {
        question: '¿Qué pasa si sufrimos una brecha de seguridad?',
        answer: 'Implantamos un protocolo que incluye detección y contención inmediata, evaluación del impacto, notificación a la AEPD en menos de 72 horas si procede, comunicación a los afectados cuando sea necesario y acciones correctivas.',
      },
    ],
  },
  // ==========================================
  // IA Y AUTOMATIZACIÓN
  // ==========================================

  'auditoria-ia': {
    slug: 'auditoria-ia',
    category: 'IA y automatización',
    categorySlug: 'consultoria',
    title: 'Auditoría de IA',
    subtitle: 'Le decimos qué procesos de su empresa automatizar primero con IA y cuánto tiempo ahorra cada uno',
    description: 'Antes de construir nada, revisamos cómo trabaja de verdad su empresa: qué tareas se repiten, cuánto tiempo llevan, en qué sistemas están los datos y dónde se cometen errores. Con eso preparamos un mapa de oportunidades ordenado por impacto y esfuerzo, con una recomendación clara de por dónde empezar y qué no merece la pena automatizar.',
    features: [
      { icon: 'map', title: 'Mapa de procesos', description: 'Entrevistamos a las personas que hacen el trabajo y recorremos cada proceso de principio a fin: quién hace qué, con qué herramienta y cuánto tarda.' },
      { icon: 'data', title: 'Revisión de sus datos', description: 'Comprobamos qué datos tiene en el ERP, el CRM y las hojas de cálculo, su calidad y si están listos para que la IA trabaje con ellos.' },
      { icon: 'priority', title: 'Oportunidades priorizadas', description: 'Cada oportunidad lleva su ahorro estimado, su dificultad y sus riesgos, para que decida con números y no con intuiciones.' },
      { icon: 'plan', title: 'Hoja de ruta', description: 'Termina con un plan por fases: el primer proceso que automatizar, lo que viene después y lo que hay que preparar en sus datos.' },
    ],
    benefits: [
      { metric: '1.º', label: 'Por dónde empezar', description: 'Una recomendación concreta del proceso que más rinde con menos esfuerzo.' },
      { metric: 'Horas', label: 'Ahorro estimado', description: 'Las horas al mes que libera cada automatización, calculadas con sus propios procesos.' },
      { metric: 'Riesgos', label: 'A la vista', description: 'Qué datos, permisos o dependencias hay que resolver antes de automatizar.' },
      { metric: 'Suyo', label: 'El plan es suyo', description: 'Puede ejecutarlo con nosotros, con su equipo o con otro proveedor.' },
    ],
    useCases: [
      { sector: 'Administración', title: 'Facturas y conciliaciones', description: 'Identificamos cuánto tiempo se va en registrar facturas de proveedor y cuadrar el banco, y qué parte puede hacer la IA.' },
      { sector: 'Comercial', title: 'Seguimiento de clientes', description: 'Revisamos cómo se registran las oportunidades en el CRM y qué avisos y resúmenes pueden prepararse solos.' },
      { sector: 'Dirección', title: 'Informes mensuales', description: 'Medimos el trabajo manual del cierre de mes y proponemos cómo dejar los informes listos el primer día.' },
    ],
    technologies: ['Power BI', 'SAP', 'Odoo', 'Salesforce', 'HubSpot', 'n8n', 'Make', 'OpenAI', 'Claude (Anthropic)'],
    relatedSolutions: ['automatizacion-procesos', 'agentes-ia', 'formacion-ia'],
    faq: [
      { question: '¿Qué necesitan de nosotros para la auditoría?', answer: 'Unas horas de las personas que hacen cada proceso y acceso de lectura a los sistemas que usan. No tocamos sus datos ni su configuración.' },
      { question: '¿Y si la IA no es la respuesta?', answer: 'Se lo decimos. A veces basta con ordenar un proceso o con una regla sencilla en el ERP; el informe lo recoge igual.' },
      { question: '¿Estamos obligados a contratar la implantación?', answer: 'No. La hoja de ruta es suya y está pensada para que cualquiera pueda ejecutarla.' },
    ],
  },

  'agentes-ia': {
    slug: 'agentes-ia',
    category: 'IA y automatización',
    categorySlug: 'ia',
    title: 'Agentes de IA',
    subtitle: 'Agentes que consultan sus sistemas, preparan informes y avisan cuando algo se sale de lo previsto',
    description: 'Un agente de IA no solo contesta: hace tareas. Lo conectamos a su ERP, su CRM, su correo y sus cuadros de mando con permisos limitados, para que prepare el resumen de ventas del lunes, revise los cobros pendientes, redacte la respuesta a un cliente o avise cuando un margen cae. Su equipo aprueba lo importante y el agente se encarga del resto.',
    features: [
      { icon: 'connect', title: 'Conectados a sus sistemas', description: 'Leen y, si usted lo autoriza, escriben en el ERP, el CRM, el correo o Teams, siempre con permisos acotados y registro de cada acción.' },
      { icon: 'tasks', title: 'Tareas de principio a fin', description: 'Preparan informes, clasifican correos, actualizan fichas de clientes o cruzan datos entre sistemas sin que nadie copie y pegue.' },
      { icon: 'alert', title: 'Avisos con contexto', description: 'Vigilan sus indicadores y le escriben cuando algo cambia, con la explicación de qué ha pasado y el dato que lo demuestra.' },
      { icon: 'human', title: 'Una persona decide', description: 'Las acciones sensibles quedan pendientes de aprobación. Usted decide qué hace solo y qué le consulta.' },
    ],
    benefits: [
      { metric: '24/7', label: 'Siempre atentos', description: 'Los agentes vigilan sus datos a cualquier hora y le avisan solo cuando hace falta.' },
      { metric: 'Trazables', label: 'Cada acción registrada', description: 'Sabe qué hizo el agente, cuándo y con qué datos.' },
      { metric: 'Adaptados', label: 'Sus procesos', description: 'Se construyen sobre cómo trabaja su empresa, no sobre una plantilla genérica.' },
      { metric: 'Suyos', label: 'Código y datos', description: 'El agente, su lógica y los datos son de su empresa.' },
    ],
    useCases: [
      { sector: 'Dirección', title: 'Resumen semanal', description: 'Cada lunes, un resumen de ventas, márgenes y tesorería con lo que ha cambiado y por qué, en su correo o en Teams.' },
      { sector: 'Finanzas', title: 'Vigilancia de cobros', description: 'El agente revisa la cartera, detecta los clientes que se retrasan y prepara los recordatorios para que el equipo los envíe.' },
      { sector: 'Comercial', title: 'CRM al día', description: 'Después de cada reunión, el agente resume el correo o las notas y actualiza la oportunidad en el CRM.' },
    ],
    technologies: ['OpenAI', 'Claude (Anthropic)', 'Azure OpenAI', 'n8n', 'Make', 'Microsoft Teams', 'SAP', 'Odoo', 'Salesforce', 'HubSpot'],
    relatedSolutions: ['automatizacion-procesos', 'ia-generativa-chatbots', 'auditoria-ia'],
    faq: [
      { question: '¿Qué diferencia hay entre un agente y un chatbot?', answer: 'El chatbot responde preguntas; el agente, además, hace cosas en sus sistemas: consulta, prepara, registra y avisa, dentro de los permisos que usted le dé.' },
      { question: '¿Puede el agente equivocarse?', answer: 'Puede, como cualquier sistema. Por eso trabaja con permisos acotados, deja registro de todo y las acciones importantes esperan la aprobación de una persona.' },
      { question: '¿Nuestros datos salen de la empresa?', answer: 'Usamos modelos con acuerdos de confidencialidad que no entrenan con sus datos y, cuando hace falta, desplegados en la nube europea de su empresa.' },
    ],
  },

  'automatizacion-procesos': {
    slug: 'automatizacion-procesos',
    category: 'IA y automatización',
    categorySlug: 'automatizacion',
    title: 'Automatización de procesos',
    subtitle: 'Facturas, conciliaciones, pedidos y correos que se procesan solos, con una persona revisando las excepciones',
    description: 'Automatizamos el trabajo que se repite cada día y que hoy se hace copiando datos entre el correo, las hojas de cálculo y el ERP. La IA lee documentos y correos, los cruza con sus sistemas y registra lo que corresponde; lo que no cuadra llega a la persona adecuada con el motivo. Empezamos por un proceso, lo probamos con sus casos reales y lo vigilamos una vez en marcha.',
    features: [
      { icon: 'documents', title: 'Documentos que se leen solos', description: 'Facturas, albaranes, pedidos y contratos en PDF o por correo: la IA extrae los datos y los valida antes de registrarlos.' },
      { icon: 'integration', title: 'Conectado a su ERP', description: 'Las automatizaciones trabajan sobre SAP, Odoo, Navision o su sistema, sin cambiar cómo trabaja su equipo.' },
      { icon: 'exceptions', title: 'Excepciones a una persona', description: 'Lo que no cuadra no se registra: llega a quien corresponde, con el motivo y el documento.' },
      { icon: 'monitor', title: 'Vigilancia continua', description: 'Cada ejecución queda registrada y le avisamos si un proceso falla o cambia el formato de un proveedor.' },
    ],
    benefits: [
      { metric: 'Sin teclear', label: 'Menos copia a mano', description: 'Los datos pasan del documento al sistema sin que nadie los copie a mano.' },
      { metric: 'Validado', label: 'Menos errores', description: 'Importes, proveedores y pedidos se comprueban antes de registrar nada.' },
      { metric: '24/7', label: 'Siempre en marcha', description: 'Los documentos se procesan cuando llegan, también fuera de horario.' },
      { metric: 'Trazable', label: 'Todo registrado', description: 'Cada paso queda guardado para auditoría y control.' },
    ],
    useCases: [
      { sector: 'Administración', title: 'Facturas de proveedor', description: 'La factura llega al correo, la IA la lee, la cruza con el pedido y el albarán en el ERP y prepara el asiento.' },
      { sector: 'Tesorería', title: 'Conciliación bancaria', description: 'Los movimientos del banco se cruzan con facturas y cobros; solo los que no cuadran necesitan revisión.' },
      { sector: 'Ventas', title: 'Pedidos por correo', description: 'Los pedidos que llegan por correo o en PDF se convierten en pedidos del ERP, listos para servir.' },
    ],
    technologies: ['n8n', 'Make', 'Zapier', 'Power Automate', 'OpenAI', 'Claude (Anthropic)', 'SAP', 'Odoo', 'Microsoft Teams', 'Gmail y Outlook'],
    relatedSolutions: ['agentes-ia', 'auditoria-ia', 'reporting-automatizado'],
    faq: [
      { question: '¿n8n, Make o Zapier, o código propio?', answer: 'Depende del proceso. Las herramientas de automatización son rápidas y fáciles de mantener; el código propio se reserva para volúmenes altos o reglas complejas. Le recomendamos la opción más sencilla que funcione.' },
      { question: '¿Qué pasa si un proveedor cambia el formato de su factura?', answer: 'La IA se adapta a la mayoría de cambios. Si algo no cuadra, la factura va a revisión en lugar de registrarse mal, y le avisamos.' },
      { question: '¿Cuánto se tarda en tener el primer proceso funcionando?', answer: 'Depende del proceso y de sus sistemas. Empezamos por uno acotado para que vea resultados pronto y sumamos los siguientes después.' },
    ],
  },

  'formacion-ia': {
    slug: 'formacion-ia',
    category: 'IA y automatización',
    categorySlug: 'bi',
    title: 'Formación en IA',
    subtitle: 'Formamos a su equipo para que use la IA y los datos en su trabajo de cada día',
    description: 'La IA solo rinde si la gente la usa. Preparamos talleres prácticos con los casos y las herramientas de su empresa: cómo preguntar a la IA, cómo revisar lo que responde, cómo automatizar una tarea sencilla y cómo leer los cuadros de mando. Después seguimos a su lado con soporte para resolver dudas y vigilar que cada automatización siga funcionando.',
    features: [
      { icon: 'workshop', title: 'Talleres con sus casos', description: 'Sin ejemplos genéricos: practicamos con sus informes, sus documentos y sus procesos.' },
      { icon: 'roles', title: 'Por perfil', description: 'Dirección, finanzas, comercial y operaciones aprenden lo que les sirve a cada uno.' },
      { icon: 'safety', title: 'Uso seguro', description: 'Qué datos se pueden compartir con la IA, cómo comprobar sus respuestas y qué reglas seguir en la empresa.' },
      { icon: 'support', title: 'Soporte continuo', description: 'Resolvemos dudas, mejoramos las automatizaciones y vigilamos que todo siga funcionando.' },
    ],
    benefits: [
      { metric: 'Práctica', label: 'Desde el primer día', description: 'Cada persona sale del taller con algo que ya usa en su trabajo.' },
      { metric: 'Reglas', label: 'Uso seguro', description: 'El equipo sabe qué puede hacer con la IA y qué no.' },
      { metric: 'Autonomía', label: 'Menos dependencia', description: 'Su equipo resuelve por su cuenta las tareas sencillas.' },
      { metric: 'Soporte', label: 'Después también', description: 'Seguimos disponibles cuando surgen dudas o cambian los procesos.' },
    ],
    useCases: [
      { sector: 'Dirección', title: 'IA para directivos', description: 'Cómo pedir análisis a la IA, leer los cuadros de mando y decidir qué automatizar.' },
      { sector: 'Finanzas', title: 'IA en el cierre', description: 'Preparar conciliaciones, revisar desviaciones y redactar el informe de cierre con ayuda de la IA.' },
      { sector: 'Equipos', title: 'Automatice lo que repite', description: 'Cada persona automatiza una tarea propia con herramientas sencillas y supervisadas.' },
    ],
    technologies: ['Microsoft Copilot', 'ChatGPT Enterprise', 'Claude (Anthropic)', 'Power BI', 'n8n', 'Make'],
    relatedSolutions: ['auditoria-ia', 'agentes-ia', 'dashboards-interactivos'],
    faq: [
      { question: '¿Hace falta saber programar?', answer: 'No. Los talleres están pensados para personas de negocio; los perfiles técnicos pueden ir un paso más allá.' },
      { question: '¿Los talleres son presenciales?', answer: 'Pueden ser en sus oficinas en Madrid o por videollamada, según les convenga.' },
      { question: '¿Qué incluye el soporte continuo?', answer: 'Resolución de dudas, ajustes de las automatizaciones y revisión periódica de que todo sigue funcionando.' },
    ],
  },
}

export function getSolutionBySlug(slug: string): SolutionPage | undefined {
  return solutionsContent[slug]
}

export function getAllSolutionSlugs(): string[] {
  return Object.keys(solutionsContent)
}

export function getSolutionsByCategory(categorySlug: string): SolutionPage[] {
  return Object.values(solutionsContent).filter(s => s.categorySlug === categorySlug)
}
