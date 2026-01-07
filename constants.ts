
import { Plan } from './types';

export const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'PROTOCOLO DAS 7 TEXTURAS - BÁSICO',
    price: 9.90,
    originalPrice: 54.90,
    checkoutUrl: 'https://pay.lowify.com.br/checkout?product_id=Fur7eZ',
    features: [
      'Acesso Vitalício',
      'Suporte via Email',
      'Módulos Básicos'
    ]
  },
  {
    id: 'premium',
    name: 'PROTOCOLO DAS 7 TEXTURAS - AVANÇADO',
    price: 14.90,
    originalPrice: 74.90,
    isPopular: true,
    checkoutUrl: 'https://pay.lowify.com.br/checkout?product_id=GXmXFP',
    features: [
      'Acesso Vitalício',
      'Suporte via Email',
      'Módulos Básicos e Avançados',
      'Certificado Digital',
      '🎁 Guia de Substituições Inteligentes',
      '🎁 Cardápio Simples para Criança Seletiva',
      '🎁 Como Lidar com Birra e Recusa Alimentar',
      '🎁 Checklist Diário do Protocolo',
      '🎁 Erros Comuns que Atrapalham a Alimentação'
    ]
  }
];

export const RECENT_NAMES = ['Juliana R.', 'Marcos S.', 'Ana Paula', 'Ricardo M.', 'Felipe T.', 'Carla G.', 'Bruno L.'];
export const RECENT_LOCATIONS = ['São Paulo, SP', 'Rio de Janeiro, RJ', 'Belo Horizonte, MG', 'Curitiba, PR', 'Salvador, BA'];