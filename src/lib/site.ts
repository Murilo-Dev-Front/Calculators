export const SITE = {
    name: 'CalcTudo',
    description: 'Calculadoras práticas de finanças, trabalho, conversores e dia a dia.',
    url: 'https://calctudo.com.br',
    legalNotice:'Resultados são simulações informativas e não substituem orientação profissional.'
} as const;

export type CategoriaId = 'financas' | 'trabalho' | 'conversores' | 'dia-a-dia';

export interface CalculatorItem {
  numero: string;
  slug: string;
  titulo: string;
  descricao: string;
  categoria: CategoriaId;
  maisUsada: boolean;
}

export const CALCULATORS: CalculatorItem[] = [
  {
    numero: '01',
    slug: 'juros-compostos',
    titulo: 'JUROS COMPOSTOS',
    descricao: 'Quanto o dinheiro rende com aportes.',
    categoria: 'financas',
    maisUsada: true,
  },
  {
    numero: '02',
    slug: 'rescisao-trabalhista',
    titulo: 'RESCISÃO TRABALHISTA',
    descricao: 'Verbas de quem sai do emprego.',
    categoria: 'trabalho',
    maisUsada: true,
  },
  {
    numero: '03',
    slug: 'conversor-de-unidades',
    titulo: 'CONVERSOR DE UNIDADES',
    descricao: 'Metros, pés, quilos, libras.',
    categoria: 'conversores',
    maisUsada: true,
  },
  {
    numero: '04',
    slug: 'reajuste-de-aluguel',
    titulo: 'REAJUSTE DE ALUGUEL',
    descricao: 'Novo valor com o índice do contrato.',
    categoria: 'dia-a-dia',
    maisUsada: true,
  },
  {
    numero: '05',
    slug: 'ferias-proporcionais',
    titulo: 'FÉRIAS PROPORCIONAIS',
    descricao: 'Quanto receber por mês trabalhado.',
    categoria: 'trabalho',
    maisUsada: true,
  },
  {
    numero: '06',
    slug: 'juros-simples',
    titulo: 'JUROS SIMPLES',
    descricao: 'Rendimento reto sem juros sobre juros.',
    categoria: 'financas',
    maisUsada: true,
  },
  {
    numero: '07',
    slug: 'porcentagem',
    titulo: 'PORCENTAGEM',
    descricao: 'Quanto é X% de Y, aumento e desconto.',
    categoria: 'dia-a-dia',
    maisUsada: true,
  },
  {
    numero: '08',
    slug: 'decimo-terceiro',
    titulo: '13º SALÁRIO',
    descricao: 'Valor proporcional e parcelas.',
    categoria: 'trabalho',
    maisUsada: true,
  },
];

export const MAIS_USADAS = CALCULATORS.filter((calc) => calc.maisUsada);
