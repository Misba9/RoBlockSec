import { ALL_SERVICES } from '../constants';

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContext {
  registerTool?: (tool: WebMcpToolDefinition) => void;
}

declare global {
  interface Navigator {
    modelContext?: ModelContext;
  }
}

let toolsRegistered = false;

/**
 * Registers public, non-privileged WebMCP tools on page load for in-browser agents.
 */
export function registerWebMcpTools(): void {
  if (toolsRegistered || typeof navigator === 'undefined') {
    return;
  }

  const modelContext = navigator.modelContext;
  if (!modelContext || typeof modelContext.registerTool !== 'function') {
    return;
  }

  toolsRegistered = true;

  modelContext.registerTool({
    name: 'list_security_services',
    description:
      'List all cybersecurity, digital forensics, GRC, product development, and training services offered by Roblocksec with their page URLs.',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          description: 'Optional filter keyword such as red-teaming, blue-teaming, grc, irdf, or training.',
        },
      },
      additionalProperties: false,
    },
    execute: ({ category }) => {
      const filter = typeof category === 'string' ? category.trim().toLowerCase() : '';
      const services = ALL_SERVICES.filter(
        (service) =>
          !filter ||
          service.slug.toLowerCase().includes(filter) ||
          service.title.toLowerCase().includes(filter) ||
          service.description.toLowerCase().includes(filter),
      ).map((service) => ({
        title: service.title,
        slug: service.slug,
        url: `https://roblocksec.com/services/${service.slug}`,
        description: service.description,
        subServices: (service.subServices ?? []).map((sub) => ({
          name: sub.name,
          url: `https://roblocksec.com/services/${service.slug}/${sub.slug}`,
        })),
      }));

      return { services };
    },
  });

  modelContext.registerTool({
    name: 'get_contact_information',
    description:
      'Get Roblocksec official contact details including email, telephone, office addresses in Hyderabad and Puducherry, and the contact form URL.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
    execute: () => ({
      company: 'Roblocksec',
      email: 'info@roblocksec.com',
      telephone: '+91-93470-12418',
      contactUrl: 'https://roblocksec.com/contact',
      offices: [
        {
          name: 'Hyderabad Office (Headquarters)',
          address:
            '103, Image Hospitals Ln, Pratap Nagar, Ameerpet, Nagarjuna Nagar colony, Yella Reddy Guda, Hyderabad, Telangana 500073, India',
        },
        {
          name: 'Puducherry Office (Regional Hub)',
          address:
            'eSales Technologies, 2, 1st and 2nd Floor, 19th Cross St, Avvai Nagar, Lawspet, Puducherry 605008, India',
        },
      ],
    }),
  });

  modelContext.registerTool({
    name: 'open_inquiry_page',
    description:
      'Navigate the browser to the Roblocksec contact or training page so a user can review and submit a quote, consultation, or training inquiry.',
    inputSchema: {
      type: 'object',
      properties: {
        inquiryType: {
          type: 'string',
          enum: ['quote', 'consultation', 'training', 'general'],
          description: 'Type of inquiry to open.',
        },
      },
      required: ['inquiryType'],
      additionalProperties: false,
    },
    execute: ({ inquiryType }) => {
      const targetPath = inquiryType === 'training' ? '/services/training' : '/contact';
      if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
      return {
        navigatedTo: `https://roblocksec.com${targetPath}`,
        note: 'User review and form submission required on the page.',
      };
    },
  });
}
