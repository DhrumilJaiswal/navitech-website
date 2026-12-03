// Single source for the service cards (home + services), the Services dropdown, the footer list
// and the six service detail pages. Migrated from src/content/services.jsonc of the .NET generator.
// Wording rule: describe capabilities and approach only. No past projects, clients or results.
import type { ServiceCardData, ServiceDetail } from "../types";

export const services: ServiceDetail[] = [
  {
    "type": "service",
    "slug": "software-erp",
    "path": "/services/software-erp/",
    "title": "Software & ERP Development",
    "menu": "Custom software, ERP modules, automation",
    "icon": "i-erp",
    "wa": "software",
    "short": "Custom business software and ERP modules shaped around how your organisation actually works.",
    "metaDescription": "Custom business software, ERP modules, workflow automation and system integration from NAVITECH TECHNOLOGIES, Gandhinagar, Gujarat.",
    "lead": "We plan and develop business software and ERP modules that organise your data, reduce repetitive manual work and connect the tools you already rely on.",
    "intro": "Every organisation runs on processes: orders, stock, approvals, billing, records and reports. When those processes live in paper registers and scattered spreadsheets, information becomes hard to trust and slow to find. Our focus is to understand your workflow first and then build software that fits it, delivered in sensible phases so you can start using the most important parts early.",
    "offerings": [
      {
        "title": "Custom business software",
        "text": "Applications designed around your own processes, roles and terminology instead of generic tools your team must work around."
      },
      {
        "title": "ERP solutions and modules",
        "text": "Modules for areas such as inventory, purchase, sales, billing, HR and reporting, planned so they can be added in phases."
      },
      {
        "title": "Workflow automation",
        "text": "Approvals, reminders, notifications and routine steps automated to reduce manual follow-up and data-entry errors."
      },
      {
        "title": "Database-driven applications",
        "text": "Well-structured databases with validated data entry, fast search, role-based access and useful reports."
      },
      {
        "title": "Business process digitisation",
        "text": "Registers, forms and spreadsheets converted into secure digital workflows with a clear record of who did what."
      },
      {
        "title": "System integration",
        "text": "Connections with accounting tools, payment gateways, messaging services or third-party APIs where they are available."
      }
    ],
    "approach": [
      {
        "title": "Requirement study first",
        "text": "We document your processes, users and reports before proposing screens or technology."
      },
      {
        "title": "Phased delivery",
        "text": "Core modules come first, so the system is useful early and grows with confirmed needs."
      },
      {
        "title": "Your data stays yours",
        "text": "Data structures and export options are documented so you are never locked in."
      },
      {
        "title": "Access by role",
        "text": "Permissions are planned from the start, so each user sees only what they need."
      }
    ],
    "suited": [
      "Small and growing businesses replacing spreadsheets and paper registers",
      "Traders, distributors and manufacturers who need stock and order visibility",
      "Offices and institutions digitising records, approvals and reports",
      "Organisations that need a specific module their current software does not offer"
    ],
    "faqs": [
      {
        "q": "Do you build ERP from scratch or extend existing software?",
        "a": "It depends on your requirement. We discuss whether a custom build, phased modules or integration with a tool you already use is most practical, and explain the trade-offs before you decide."
      },
      {
        "q": "How is the cost of a software project estimated?",
        "a": "After understanding the scope, we share a written estimate that lists modules, timeline and assumptions. Pricing is project-specific; no fixed packages are published on this website."
      },
      {
        "q": "Can the software be extended later?",
        "a": "Yes. We aim for a modular structure and clear documentation so new features can be added as your requirements evolve."
      }
    ]
  },
  {
    "type": "service",
    "slug": "web-development",
    "path": "/services/web-development/",
    "title": "Website & Web Application Development",
    "menu": "Corporate sites, portals, web apps",
    "icon": "i-web",
    "wa": "web",
    "short": "Fast, responsive websites, portals and web applications built for clarity, accessibility and growth.",
    "metaDescription": "Corporate websites, dynamic websites, CMS, web portals and web applications by NAVITECH TECHNOLOGIES, Gandhinagar, Gujarat.",
    "lead": "From a clear corporate website to a full web application, we build responsive, accessible and maintainable web solutions that explain what you do and help people take action.",
    "intro": "Your website is often the first place people check before contacting you. It should load quickly, read well on a phone, work with a keyboard and screen reader, and be easy to keep up to date. For larger needs, a web application or portal can move day-to-day work online. We start with your goals and audience, then choose the simplest technology that meets them.",
    "offerings": [
      {
        "title": "Corporate websites",
        "text": "Professional multi-page websites that present your organisation, services and contact options clearly on every device."
      },
      {
        "title": "Dynamic websites",
        "text": "Websites with content that changes regularly, such as updates, listings or catalogues, managed without editing code."
      },
      {
        "title": "CMS and web portals",
        "text": "Content management and portal solutions with user roles, structured content and secure access where required."
      },
      {
        "title": "Web applications",
        "text": "Browser-based applications for bookings, records, dashboards, workflows and other day-to-day operations."
      },
      {
        "title": "Website maintenance",
        "text": "Content updates, fixes, security housekeeping, performance checks and backups planned on an agreed schedule."
      }
    ],
    "approach": [
      {
        "title": "Mobile-first and responsive",
        "text": "Layouts are designed for small screens first and refined for tablets and desktops."
      },
      {
        "title": "Accessibility built in",
        "text": "Semantic structure, keyboard support and readable contrast, with WCAG guidance as the reference."
      },
      {
        "title": "Performance and SEO basics",
        "text": "Lightweight pages, optimised images, clean URLs and correct metadata."
      },
      {
        "title": "Simple to maintain",
        "text": "Hosting, updates and ownership are explained clearly before launch."
      }
    ],
    "suited": [
      "Businesses that need a first professional website or a modern redesign",
      "Organisations that publish regular updates, listings or notices",
      "Teams that want to move a manual process into a secure online portal",
      "Owners who want a dependable partner for ongoing website care"
    ],
    "faqs": [
      {
        "q": "Will my website work well on mobile phones?",
        "a": "Yes. Every layout is designed and tested for small screens first, then for tablets and desktops."
      },
      {
        "q": "Can you help with domain, hosting and SSL?",
        "a": "We can guide you through choosing and configuring a domain, hosting and SSL certificate. The accounts remain in your name so you keep full ownership."
      },
      {
        "q": "Do you offer maintenance after launch?",
        "a": "Maintenance can be arranged on an agreed scope, such as content updates, fixes, backups and periodic checks."
      }
    ]
  },
  {
    "type": "service",
    "slug": "mobile-apps",
    "path": "/services/mobile-apps/",
    "title": "Mobile Application Development",
    "menu": "Android & business apps",
    "icon": "i-mobile",
    "wa": "mobile",
    "short": "Android and business applications that put your services and workflows in people's pockets.",
    "metaDescription": "Android applications, business mobile apps, app integrations and maintenance by NAVITECH TECHNOLOGIES, Gandhinagar, Gujarat.",
    "lead": "We develop practical mobile applications for customers, field teams and internal operations, with a focus on usability, reliability and integration with your existing systems.",
    "intro": "A mobile app is worth building when it makes something genuinely easier: placing an order, recording a visit, checking stock or receiving an update. We help you decide whether an app, a mobile-friendly web application or both is the right step, and then build an experience that is simple to use and straightforward to maintain.",
    "offerings": [
      {
        "title": "Android applications",
        "text": "Native-feeling Android apps designed for real devices, varied screen sizes and patchy network conditions."
      },
      {
        "title": "Business applications",
        "text": "Apps for field staff, sales teams, attendance, inspections, orders and other internal workflows."
      },
      {
        "title": "Mobile app integrations",
        "text": "Connections with your back-end systems, APIs, maps, notifications or payment services where appropriate."
      },
      {
        "title": "Application maintenance",
        "text": "Updates for new Android versions, bug fixes, performance tuning and store listing support."
      }
    ],
    "approach": [
      {
        "title": "Is an app the right fit?",
        "text": "We assess whether a native app, a progressive web app or a web portal best suits your goal and budget."
      },
      {
        "title": "Designed for real use",
        "text": "Large touch targets, clear navigation and offline-tolerant behaviour where it matters."
      },
      {
        "title": "Secure by design",
        "text": "Sensible authentication, permissions and data handling planned from the start."
      },
      {
        "title": "Release support",
        "text": "Guidance on testing, publishing and keeping the app current after launch."
      }
    ],
    "suited": [
      "Businesses that want customers to order, book or track services on mobile",
      "Organisations with field teams who need to capture data on the move",
      "Teams that already have a system and need a mobile companion app",
      "Owners who need an existing app updated or maintained"
    ],
    "faqs": [
      {
        "q": "Do you build for iOS as well as Android?",
        "a": "Our primary focus is Android. Where iOS is required, we can discuss cross-platform options and their trade-offs during the requirement stage."
      },
      {
        "q": "Can the app connect to our existing software?",
        "a": "Usually, yes, if the existing system offers an API or a secure way to exchange data. We assess this early in the discussion."
      },
      {
        "q": "Who owns the app and its source code?",
        "a": "Ownership, licensing and handover terms are agreed in writing before work begins."
      }
    ]
  },
  {
    "type": "service",
    "slug": "it-consulting",
    "path": "/services/it-consulting/",
    "title": "IT Consulting & Maintenance",
    "menu": "Advice, support & troubleshooting",
    "icon": "i-consult",
    "wa": "consulting",
    "short": "Clear technology advice, application and database support, and dependable troubleshooting.",
    "metaDescription": "Technology consulting, application maintenance, database support, IT infrastructure guidance and troubleshooting by NAVITECH TECHNOLOGIES.",
    "lead": "Independent, plain-language technology guidance and hands-on support to keep your applications, databases and day-to-day IT running smoothly.",
    "intro": "Technology decisions are easier when someone explains the options clearly. Whether you are choosing new software, planning a migration or dealing with a recurring problem, we help you understand the situation, weigh the choices and take practical next steps, and we can stay involved for ongoing maintenance.",
    "offerings": [
      {
        "title": "Technology consulting",
        "text": "Advice on software selection, digital transformation priorities, build-versus-buy decisions and project planning."
      },
      {
        "title": "Application maintenance",
        "text": "Bug fixes, minor enhancements, dependency updates and monitoring for existing business applications."
      },
      {
        "title": "Database support",
        "text": "Backups, performance tuning, data clean-up, migrations and access reviews for business databases."
      },
      {
        "title": "IT infrastructure guidance",
        "text": "Recommendations on hosting, cloud services, networking basics, devices and security hygiene for small offices."
      },
      {
        "title": "Technical troubleshooting",
        "text": "Structured diagnosis of errors, slowdowns and integration issues, with clear notes on what was found and fixed."
      }
    ],
    "approach": [
      {
        "title": "Understand before advising",
        "text": "We review your current setup and constraints before recommending changes."
      },
      {
        "title": "Plain-language reports",
        "text": "Findings and options are explained without jargon, with costs and risks made visible."
      },
      {
        "title": "Agreed scope",
        "text": "Support is defined in writing so expectations and response arrangements are clear."
      },
      {
        "title": "Documentation",
        "text": "Fixes and configurations are recorded so knowledge stays with your organisation."
      }
    ],
    "suited": [
      "Organisations planning a new system or a move to the cloud",
      "Teams with an existing application that needs regular care",
      "Small offices without a dedicated in-house IT person",
      "Owners facing recurring technical issues that need a structured fix"
    ],
    "faqs": [
      {
        "q": "Can you support software that someone else built?",
        "a": "Often, yes. We first review the code, documentation and hosting to understand the system, then agree a realistic support scope."
      },
      {
        "q": "Do you offer one-time consultations?",
        "a": "Yes. You can discuss a specific question or decision without committing to ongoing support."
      },
      {
        "q": "How are support requests handled?",
        "a": "Response arrangements, channels and coverage are defined in a written agreement that suits your needs."
      }
    ]
  },
  {
    "type": "service",
    "slug": "saas-cloud",
    "path": "/services/saas-cloud/",
    "title": "SaaS & Cloud Solutions",
    "menu": "SaaS products, cloud apps, integration",
    "icon": "i-cloud",
    "wa": "saas",
    "short": "Cloud-based business applications and SaaS products designed for security, scale and reliability.",
    "metaDescription": "SaaS product development, cloud-based business applications, cloud integration and application architecture by NAVITECH TECHNOLOGIES.",
    "lead": "We help you plan and build cloud-based applications and SaaS products with sound architecture, secure multi-user access and room to grow.",
    "intro": "Cloud applications let your team and customers work from anywhere, while reducing the need to manage servers yourself. Building them well means thinking early about architecture, security, data separation, cost and reliability. We work through those decisions with you and turn them into a product that is practical to operate.",
    "offerings": [
      {
        "title": "SaaS product development",
        "text": "Subscription-ready, multi-user products with account management, roles and a clear path from first version to growth."
      },
      {
        "title": "Cloud-based business applications",
        "text": "Business systems hosted in the cloud and accessible securely from browsers and mobile devices."
      },
      {
        "title": "Cloud integration",
        "text": "Connecting applications with cloud storage, identity, messaging, payments and other managed services."
      },
      {
        "title": "Application architecture",
        "text": "Design of components, data models, APIs and hosting so the application stays maintainable as it grows."
      },
      {
        "title": "Workflow automation",
        "text": "Scheduled jobs, event-driven processes and integrations that remove repetitive manual steps."
      }
    ],
    "approach": [
      {
        "title": "Start lean",
        "text": "Define the smallest useful version, launch it, and learn before adding complexity."
      },
      {
        "title": "Security and data separation",
        "text": "Authentication, authorisation and tenant data isolation are planned from day one."
      },
      {
        "title": "Cost awareness",
        "text": "Hosting choices are explained with expected running costs, not just build costs."
      },
      {
        "title": "Observability",
        "text": "Logging, backups and basic monitoring help keep the service dependable."
      }
    ],
    "suited": [
      "Founders validating a new software product idea",
      "Businesses moving an on-premise or desktop system to the cloud",
      "Teams that need secure access to the same application from many locations",
      "Organisations connecting several cloud services into one workflow"
    ],
    "faqs": [
      {
        "q": "Which cloud platform do you use?",
        "a": "The platform is chosen to suit your requirement, budget and existing tools. We explain the options and running costs before recommending one."
      },
      {
        "q": "Can you migrate our existing application to the cloud?",
        "a": "We can assess your current application and propose a migration plan, including risks, downtime considerations and costs."
      },
      {
        "q": "Who pays for and owns the cloud accounts?",
        "a": "We recommend that hosting and cloud accounts are registered in your organisation's name so you retain control."
      }
    ]
  },
  {
    "type": "service",
    "slug": "government-it",
    "path": "/services/government-it/",
    "title": "Government IT Solutions",
    "menu": "Portals, management systems, digitisation",
    "icon": "i-gov",
    "wa": "government",
    "short": "Portals, management systems and workflow digitisation planned for public-sector requirements.",
    "metaDescription": "Government website and portal development, ERP and management portals, workflow digitisation and IT project consulting capabilities of NAVITECH TECHNOLOGIES.",
    "lead": "We offer capabilities for public-sector and institutional IT requirements, including portals, management systems and the digitisation of manual processes.",
    "intro": "Public-sector projects place particular emphasis on accessibility, security, transparency, record-keeping and clear documentation. We can support such requirements by designing and building portals and management systems, and by helping teams digitise paper-based procedures, always within the scope and process defined by the procuring organisation.",
    "note": "NAVITECH TECHNOLOGIES is a newly established proprietorship. It does not currently hold any government empanelment, tender award, departmental partnership or official approval, and nothing on this page should be read as implying one. Any engagement would follow the procuring organisation's own rules and procurement process.",
    "offerings": [
      {
        "title": "Government website / portal development",
        "text": "Information portals and service websites planned with reference to applicable accessibility and web guidelines specified by the organisation."
      },
      {
        "title": "ERP and management portals",
        "text": "Systems for records, inventory, assets, staff, applications or approvals, with role-based access and audit trails."
      },
      {
        "title": "Workflow digitisation",
        "text": "Paper files and manual registers converted into trackable digital workflows with status visibility."
      },
      {
        "title": "Implementation support",
        "text": "Data migration, user onboarding, training material and post-launch support for adopted systems."
      },
      {
        "title": "IT project consulting",
        "text": "Help with requirement documentation, technical specifications and solution planning for IT initiatives."
      }
    ],
    "approach": [
      {
        "title": "Process and policy first",
        "text": "Solutions follow the organisation's documented procedures and approval hierarchy."
      },
      {
        "title": "Accessibility and language",
        "text": "Accessible, readable interfaces, with multilingual content where the requirement calls for it."
      },
      {
        "title": "Security and audit trails",
        "text": "Access control, activity logs and data protection considered from the design stage."
      },
      {
        "title": "Documentation and handover",
        "text": "User manuals, technical documentation and training to support long-term ownership."
      }
    ],
    "suited": [
      "Institutions planning a new information portal or service website",
      "Offices digitising files, registers and approval workflows",
      "Organisations needing management systems for records or assets",
      "Teams that need help documenting requirements for an IT initiative"
    ],
    "faqs": [
      {
        "q": "Is NAVITECH TECHNOLOGIES empanelled with any government department?",
        "a": "No. NAVITECH TECHNOLOGIES does not currently hold any government empanelment, tender award or official approval. We describe our capabilities only."
      },
      {
        "q": "Can you follow specific guidelines or standards?",
        "a": "Yes. When an organisation specifies guidelines, such as accessibility or security requirements, the solution is planned and documented against them."
      },
      {
        "q": "How can a public-sector organisation engage you?",
        "a": "Engagement follows the organisation's own procurement rules. You can start with an informal discussion on WhatsApp to explore the requirement."
      }
    ]
  }
];

/** Programme pages shown as cards next to the services. */
export const programmes: ServiceCardData[] = [
  {
    "type": "page",
    "path": "/internships/",
    "title": "Internship & Project Training",
    "menu": "Guided, project-based learning for students",
    "icon": "i-grad",
    "wa": "internship",
    "short": "A structured learning and project-training opportunity for students to build practical skills through guided work."
  },
  {
    "type": "page",
    "path": "/recruitment/",
    "title": "Recruitment Assistance",
    "menu": "Candidate sourcing & screening support",
    "icon": "i-people",
    "wa": "recruitment",
    "short": "Support for organisations seeking technology candidates, with transparent terms and no placement guarantees."
  }
];

/** All eight cards, in the original order (home page "Our expertise"). */
export const allCards: ServiceCardData[] = [...services, ...programmes];

export function getService(slug: string): ServiceDetail | undefined {
  return services.find((s) => s.slug === slug);
}

/** The three services after this one (wrapping round), as on the original pages. */
export function relatedServices(slug: string): ServiceDetail[] {
  const i = services.findIndex((s) => s.slug === slug);
  return [1, 2, 3].map((k) => services[(i + k) % services.length]!);
}
