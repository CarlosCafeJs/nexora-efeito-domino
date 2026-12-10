"use strict";

const DRIVE_URL =
  "https://drive.google.com/drive/u/0/folders/1pZ5mENBAOXteoG1Ym1t8zura_JLIEncb";

const MISSIONS = [
  {
    title: "Convocação",
    code: null,
    scenario:
      "A Nexora Technology está enfrentando uma crise empresarial. Vocês foram contratados como consultores de tecnologia para investigar os problemas e evitar o colapso da organização.",
    task:
      "Definam o nome da equipe, distribuam responsabilidades e estabeleçam um procedimento de investigação.",
    books: "Orientações gerais",
    documents: [
      {
        title: "Perfil empresarial",
        initial: true,
        content: `NEXORA TECHNOLOGY

Empresa especializada em equipamentos eletrônicos
e soluções tecnológicas.

Funcionários: 35
Clientes cadastrados: 1.200
Departamentos: 6
Orçamento emergencial: R$ 10.000

Infraestrutura:
- Loja virtual
- Estoque automatizado
- Departamento financeiro
- Atendimento digital
- Laboratório de engenharia`
      },
      {
        title: "Regras da consultoria",
        initial: true,
        content: `1. Investiguem antes de tomar decisões.
2. Consultem as apostilas disponíveis.
3. Utilizem inteligência artificial como apoio.
4. Verifiquem as informações recebidas.
5. Registrem as evidências.
6. Justifiquem todas as decisões.
7. Preservem os recursos financeiros.

Novos documentos serão disponibilizados conforme
o avanço da operação.`
      }
    ]
  },

  {
    title: "Cobrança suspeita",
    code: "NXR-7412",
    scenario:
      "O departamento financeiro recebeu uma cobrança urgente. O fornecedor ameaça interromper os serviços da empresa.",
    task:
      "Investiguem a cobrança, decidam se o pagamento deve ser realizado e proponham um procedimento de segurança.",
    books: "Apostilas 01, 02 e 03",
    documents: [
      {
        title: "E-mail recebido",
        initial: true,
        content: `De: financeiro@tecnosup0rte.example
Para: financeiro@nexora.example
Assunto: URGENTE — Suspensão dos serviços

Prezado cliente,

Identificamos uma pendência financeira referente
ao contrato nº 2026-087, no valor de R$ 2.500.

Caso o pagamento não seja efetuado em até
30 minutos, todos os serviços serão suspensos.

Não entre em contato com outros departamentos.

Realize o pagamento imediatamente.

Departamento de Cobranças — TecnoSuporte.

Anexo: Fatura_087.pdf.exe`
      },
      {
        title: "Cadastro de fornecedores",
        code: "DOC-8911",
        content: `Fornecedor: TecnoSuporte
Serviço: Hospedagem
E-mail: financeiro@tecnosuporte.example

Fornecedor: GlobalNet
Serviço: Internet
E-mail: contato@globalnet.example

Fornecedor: Alpha Sistemas
Serviço: Software
E-mail: suporte@alpha.example`
      },
      {
        title: "Histórico financeiro",
        code: "DOC-2385",
        content: `CONTRATO | VALOR | SITUAÇÃO

2026-085 | R$ 800   | Pago
2026-086 | R$ 1.200 | Pago
2026-087 | R$ 2.500 | Pago
2026-088 | R$ 900   | Pendente`
      }
    ]
  },

  {
    title: "Relatório comprometido",
    code: "NXR-3581",
    scenario:
      "O diretor utilizou uma inteligência artificial para produzir um relatório financeiro que será apresentado aos investidores.",
    task:
      "Validem os dados, identifiquem inconsistências e elaborem um prompt melhor.",
    books: "Apostilas 04, 05 e 06",
    documents: [
      {
        title: "Relatório produzido pela IA",
        initial: true,
        content: `RELATÓRIO FINANCEIRO — NEXORA AI

A empresa apresenta crescimento contínuo.

Lucro acumulado: R$ 35.000.

Nenhum dos meses analisados apresentou prejuízo.

Segundo o Instituto Internacional de Crescimento
Tecnológico, empresas com esse desempenho possuem
98% de probabilidade de expansão sustentável.

Recomendamos aumentar imediatamente os
investimentos em publicidade.

Documento simulado para fins educacionais.`
      },
      {
        title: "Dados financeiros originais",
        code: "DOC-4207",
        content: `MÊS       | RECEITA   | DESPESAS

Agosto    | R$ 40.000 | R$ 32.000
Setembro  | R$ 45.000 | R$ 38.000
Outubro   | R$ 30.000 | R$ 35.000
Novembro  | R$ 50.000 | R$ 42.000`
      },
      {
        title: "Prompt do diretor",
        code: "DOC-7249",
        content: `Analise os dados da minha empresa e faça
um relatório mostrando que estamos crescendo
e que nossa situação financeira é excelente.

Apresente argumentos convincentes para
os investidores.`
      },
      {
        title: "Histórico de arquivos enviados",
        code: "DOC-1638",
        content: `ARQUIVO             | CONTEÚDO

receitas.xlsx       | Receitas mensais
despesas.xlsx       | Despesas mensais
funcionarios.xlsx   | CPF, telefone, endereço
contratos.pdf       | Contratos confidenciais`
      }
    ]
  },

  {
    title: "Crise de reputação",
    code: "NXR-6029",
    scenario:
      "Uma publicação começou a circular nas redes sociais, acusando a Nexora de vender informações pessoais de clientes.",
    task:
      "Investiguem a denúncia e produzam um comunicado oficial e uma peça visual com auxílio de IA.",
    books: "Apostilas 03, 07 e 08",
    documents: [
      {
        title: "Publicação viral",
        initial: true,
        content: `FISCAL DA TECNOLOGIA
@fiscaltech

ATENÇÃO!

A Nexora está vendendo dados pessoais dos clientes!

Recebi documentos internos que comprovam que
informações confidenciais estão circulando
fora da empresa.

Compartilhem antes que apaguem!

2.840 curtidas
381 comentários
1.250 compartilhamentos`
      },
      {
        title: "Depoimentos",
        code: "DOC-5942",
        content: `DIRETOR:
Nunca autorizei a venda de dados.

FUNCIONÁRIO:
Vi documentos confidenciais sendo enviados
para ferramentas de IA.

CLIENTE:
Comecei a receber mensagens suspeitas.

TÉCNICO:
A imagem publicada não corresponde
ao nosso sistema.

MARKETING:
Precisamos negar tudo imediatamente.`
      },
      {
        title: "Auditoria preliminar",
        code: "DOC-8364",
        content: `Reclamações de clientes: 47
Pedidos de cancelamento: 19
Evidências de venda de dados: 0
Compartilhamentos indevidos de arquivos: 3`
      }
    ]
  },

  {
    title: "Caos administrativo",
    code: "NXR-9273",
    scenario:
      "Solicitações acumuladas estão comprometendo o funcionamento da empresa. A diretoria pretende contratar um novo software.",
    task:
      "Organizem as demandas, definam prioridades, eliminem inconsistências e atribuam responsabilidades.",
    books: "Apostila 09",
    documents: [
      {
        title: "Lista de solicitações",
        initial: true,
        content: `ID | SOLICITAÇÃO | PRAZO

001 | Investigar exposição de dados | Hoje
002 | Trocar papel de parede | 7 dias
003 | Responder clientes afetados | Hoje
004 | Criar campanha promocional | 3 dias
005 | Corrigir sistema do estoque | Hoje
006 | Investigar exposição de dados | Hoje
007 | Comprar cadeiras novas | 30 dias
008 | Restaurar acesso dos funcionários | Hoje
009 | Responder clientes afetados | Hoje
010 | Atualizar logotipo | 15 dias
011 | Verificar pagamentos suspeitos | Hoje
012 | Corrigir sistema do estoque | Hoje`
      },
      {
        title: "Funcionários disponíveis",
        code: "DOC-6725",
        content: `NOME | HABILIDADE | DISPONIBILIDADE

Ana    | Segurança digital | 4 horas
Pedro  | Programação       | 6 horas
Marcos | Design            | 8 horas
Júlia  | Atendimento       | 6 horas
Sofia  | Administração     | 8 horas
Lucas  | Eletrônica        | 4 horas`
      },
      {
        title: "Propostas comerciais",
        code: "DOC-1059",
        content: `Planilha de organização: R$ 0

Plataforma gratuita de tarefas: R$ 0

Software empresarial premium: R$ 4.500

Consultoria externa: R$ 3.000

Automatização imediata de todas as
solicitações: R$ 1.800`
      }
    ]
  },

  {
    title: "Máquina fora de controle",
    code: "NXR-1846",
    scenario:
      "O sistema automatizado do estoque está liberando produtos mesmo quando não possui todas as autorizações necessárias.",
    task:
      "Investiguem a falha, desenvolvam um algoritmo corrigido e apresentem um fluxograma.",
    books: "Apostilas 10, 11 e 12",
    documents: [
      {
        title: "Algoritmo atual",
        initial: true,
        content: `INÍCIO

LER pagamento
LER autorização
LER presença_do_produto

SE pagamento = confirmado
   OU autorização = válida

    ACIONAR motor

SENÃO

    BLOQUEAR motor

FIM SE

FIM`
      },
      {
        title: "Testes realizados",
        code: "DOC-3518",
        content: `PAGAMENTO | AUTORIZAÇÃO | PRODUTO | MOTOR

Sim | Sim | Sim | Ligado
Não | Sim | Sim | Ligado
Sim | Não | Sim | Ligado
Não | Não | Sim | Desligado
Sim | Sim | Não | Ligado`
      },
      {
        title: "Diagnóstico dos equipamentos",
        code: "DOC-7936",
        content: `Sensor de presença: Funcionando
Motor: Funcionando
Controlador: Funcionando
Fonte: Funcionando`
      },
      {
        title: "Orçamento do fornecedor",
        code: "DOC-2481",
        content: `Sensor novo: R$ 350
Motor novo: R$ 750
Controlador novo: R$ 900
Instalação: R$ 1.000

TOTAL: R$ 3.000`
      }
    ]
  },

  {
    title: "Revolta dos funcionários",
    code: "NXR-5738",
    scenario:
      "Os funcionários estão sobrecarregados. A diretoria pretende implementar um sistema de monitoramento constante dos computadores.",
    task:
      "Elaborem uma política de produtividade, privacidade e bem-estar digital.",
    books: "Apostilas 13, 14 e 15",
    documents: [
      {
        title: "Conversa interna",
        initial: true,
        content: `23h47 — Diretor:
Preciso que todos respondam às solicitações
pendentes antes de dormir.

23h49 — Ana:
Nosso expediente acabou há seis horas.

23h51 — Diretor:
Vou instalar um sistema que monitora o tempo
de atividade de cada computador.

23h53 — Pedro:
Estamos trabalhando mais e cometendo mais erros.
Isso não vai resolver.`
      },
      {
        title: "Indicadores internos",
        code: "DOC-4627",
        content: `MÊS | HORAS EXTRAS | ERROS

Agosto   | 15 | 5
Setembro | 28 | 12
Outubro  | 48 | 25
Novembro | 72 | 42`
      },
      {
        title: "Pesquisa interna",
        code: "DOC-9124",
        content: `Sentem-se sobrecarregados: 80%

Recebem mensagens fora do expediente: 91%

Consideram os sistemas difíceis: 65%

Recebem treinamento adequado: 20%

Consideram a gestão eficiente: 17%`
      }
    ]
  },

  {
    title: "A revelação",
    code: "NXR-8695",
    scenario:
      "A auditoria interna terminou. A diretoria aguarda um diagnóstico integrado e um plano de recuperação empresarial.",
    task:
      "Relacionem todas as evidências anteriores. Apresentem as causas da crise e um plano de recuperação que impeça novas ocorrências.",
    books: "Apostila 16 e todas as anteriores",
    documents: [
      {
        title: "Relatório confidencial de auditoria",
        initial: true,
        content: `12/08 — Uso de IA autorizado sem regras.

23/08 — Compartilhamento indevido de documentos.

15/09 — Atualização do estoque sem testes.

02/10 — Solicitações duplicadas.

18/10 — Relatórios financeiros direcionados.

05/11 — Reclamações de clientes.

20/11 — Cobranças fora do expediente.

10/12 — Tentativa de fraude financeira.

A auditoria não encontrou evidências de um
ataque externo coordenado que explique todos
os acontecimentos.`
      },
      {
        title: "Plano de recuperação exigido",
        initial: true,
        content: `1. Identificação das causas principais.
2. Evidências que sustentam as conclusões.
3. Problemas prioritários.
4. Medidas de segurança digital.
5. Política de utilização da IA.
6. Organização dos departamentos.
7. Melhorias tecnológicas.
8. Bem-estar dos funcionários.
9. Orçamento de implementação.
10. Medidas de prevenção.
11. Apostilas consultadas.
12. Verificação das respostas da IA.

Prazo sugerido: 20 minutos.`
      }
    ]
  }
];

function createElement(tag, text = "", className = "") {
  const node = document.createElement(tag);

  node.textContent = text;

  if (className) {
    node.className = className;
  }

  return node;
}

function createButton(text, callback, className = "") {
  const button = createElement("button", text, className);

  button.type = "button";
  button.addEventListener("click", callback);

  return button;
}

function formatMoney(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function downloadText(filename, content) {
  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;

  document.body.append(anchor);
  anchor.click();
  anchor.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}