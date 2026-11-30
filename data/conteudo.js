/*
  Textos das páginas de cada modalidade (copiados do Canva).
  Formato: **negrito**; linha em branco = novo parágrafo; quebra de linha simples = <br>.
  "antiga" e "nova" preenchem os dois painéis (rosa e verde); "alinhar": j = justificado, s = à esquerda.
  Para editar o conteúdo, basta trocar o texto aqui, sem mexer no código (js/).
  Páginas com "botoes" (ex.: treinamento) mostram botões verdes: { texto, href }. href pode ser um link completo (https://…) ou o nome de um arquivo da pasta assets/ (ex.: o PDF do passo a passo).
  Em um app real, este objeto pode vir de uma API: basta preencher window.VP.conteudo antes de iniciar (VP.init).
*/
window.VP = window.VP || {};
window.VP.conteudo = {
  "transferencia-fixa": {
    "antiga": "**Modalidade:** Transferência Fixa\n\n**Local que era feito:** ECV (Empresa Credenciada de Vistoria)\n\n**Procedimento**: Verificação da identificação do veículo, documentação, equipamentos obrigatórios e características originais.",
    "nova": "**Tipo: **Segurança Veicular\n\n**Modalidade:** Transferência de propriedade ou de domicílio intermunicipal ou interestadual\n\n**Local que é feito: **ECV (Empresa Credenciada de Vistoria)\n\n**Valor: **Conforme tabela vigente do Detran-SP. (Antecipado, diretamente pelo portal do Detran-SP, via PIX. Após a confirmação, é gerado um código de autorização (token), que deverá ser apresentado à ECV.)\n\n**Procedimento: **Verificação da identificação do veículo, conferência documental, autenticação da identidade do responsável, inspeção dos itens obrigatórios de segurança e das condições gerais do veículo. Também são exigidos dois vídeos distintos com registro em 360° (externo e interno), conforme os critérios técnicos da portaria.",
    "alinhar": [
      "j",
      "j"
    ]
  },
  "infracao-de-transito": {
    "antiga": "**Modalidade: **Infração de Transito\n\n**Local que é feito: ** ECV (Empresa Credenciada de Vistoria)\n\n**Procedimento: **Verificação dos elementos de identificação do veículo e dos itens relacionados à infração que motivou a retenção ou remoção. O objetivo era comprovar a regularização da irregularidade, permitindo a continuidade do processo de liberação do veículo.",
    "nova": "**Tipo: **Segurança Veicular\n\n**Modalidade:** Regularização de veículo\n\n**Local que é feito: ** Abaixo de 10 T, deve ser feito na ECV.\nAcima de 10T, será cobrado geolocalização.\n\n**Valor: **Conforme tabela vigente do Detran-SP. (Pagamento antecipado pelo portal do Detran-SP, via PIX, com geração de código de autorização/token.)\n\n**Procedimento: **Conferência dos elementos identificadores do veículo, como chassi, motor, etiquetas, plaquetas e demais sinais de identificação, verificando sua autenticidade e correspondência com os registros oficiais.",
    "alinhar": [
      "s",
      "s"
    ]
  },
  "revenda": {
    "antiga": "**Modalidade:** Vistoria de Identificação Veicular\n\n**Local que era feito:** Estabelecimento comercial da revenda (vistoria móvel).\n\n**Procedimento**: Verificação da autenticidade da identificação do veículo e de sua documentação, legitimidade da propriedade, equipamentos obrigatórios e alterações nas características originais do veículo.",
    "nova": "**Tipo: **Segurança Veicular\n\n**Modalidade:** Entrada ou saída de veículo usado no Registro Nacional de Veículos em Estoque\n\n**Local que é feito: **Estabelecimento comercial (revendas e concessionárias credenciadas no RENAVE)\n\n**Valor: **Conforme tabela vigente do Detran-SP. (Antecipado, diretamente pelo portal do Detran-SP, via PIX. Após a confirmação, é gerado um código de autorização (token), que deverá ser apresentado à ECV.)\n\n**Procedimento: **Conferência dos elementos identificadores do veículo, como chassi, motor, plaquetas, etiquetas autocolantes, marcação dos vidros e demais características, verificando sua autenticidade, originalidade e integridade.",
    "alinhar": [
      "j",
      "s"
    ]
  },
  "mera": {
    "antiga": "**Modalidade:** Mera Identificação\n\n**Local que é feito: **ECV ( Empresa Credencada de Vistoria)\n\n**Procedimento: **Verificação da autenticidade e originalidade dos elementos identificadores do veículo, incluindo numeração do chassi, motor, etiquetas, plaquetas, gravações nos vidros e placas.",
    "nova": "**Tipo: **Identificação Veicular\n\n**Modalidade:** Mera Identificação (MERA) – enquadrada na nova regulamentação como Vistoria de Identificação Veicular.\n\n**Local que é feito: **ECV (Empresa Credenciada de Vistoria), conforme o enquadramento e as condições previstas na nova portaria.\n\n**Valor:** Conforme tabela vigente do Detran-SP. (Pagamento antecipado pelo portal do Detran-SP, via PIX, com geração de código de autorização/token.)\n\n**Procedimento: **Verificação da autenticidade, originalidade e integridade dos elementos identificadores do veículo, incluindo numeração do chassi, motor, plaquetas, etiquetas autocolantes, marcações dos vidros e demais sinais identificadores. São realizados registros fotográficos digitais, leitura automática do chassi por OCR, validação da localização por georreferenciamento e autenticação biométrica do vistoriador, com transmissão das informações ao sistema do Detran-SP para emissão do laudo.",
    "alinhar": [
      "s",
      "s"
    ]
  },
  "mera-sem-motor": {
    "antiga": "**Modalidade:** Vistoria de Identificação Veicular\n\n**Local que era feito:** ECV ou local autorizado para vistoria móvel, conforme a finalidade e a hipótese aplicável.\n\n**Procedimento**: Verificação dos elementos de identificação do veículo, documentação e legitimidade da propriedade, com registro da ausência do motor. A identificação do chassi, etiquetas, vidros e demais elementos disponíveis era realizada para verificar a autenticidade e a regularidade cadastral do veículo.",
    "nova": "**Tipo: **Identificação Veicular\n\n**Modalidade:** Transferência de propriedade para seguradora\n\n**Local que é feito: **Estabelecimento credenciado junto ao Detran Pátio público e privado (seguradora e financeira)\n\n**Valor: **Conforme tabela vigente do Detran-SP. (Antecipado, diretamente pelo portal do Detran-SP, via PIX. Após a confirmação, é gerado um código de autorização (token), que deverá ser apresentado à ECV.)\n\n**Procedimento: **Conferência dos elementos identificadores do veículo, incluindo chassi, etiquetas, plaquetas, marcações dos vidros e demais sinais de identificação. Quando o motor estiver ausente ou sua numeração não estiver disponível, essa condição deve ser registrada corretamente no sistema.",
    "alinhar": [
      "j",
      "j"
    ]
  },
  "seguradora": {
    "antiga": "**Modalidade:** Veículo indenizado integralmente por companhia seguradora em razão de sinistro, para transferência de propriedade à seguradora ou a terceiro adquirente.\n\n**Local que era feito:** Pátio da companhia seguradora (vistoria móvel).\n\n**Procedimento**: Verificação dos elementos de identificação do veículo e de sua documentação, para permitir o registro da propriedade em nome da companhia seguradora ou do terceiro adquirente.",
    "nova": "**Tipo: **Identificação Veicular\n\n**Modalidade:** Preparação para leilão\n\n**Local que é feito: **Estabelecimento credenciado junto ao Detran Pátio público e privado (seguradora e financeira)\n\n**Valor: **Conforme tabela vigente do Detran-SP. (Antecipado, diretamente pelo portal do Detran-SP, via PIX. Após a confirmação, é gerado um código de autorização (token), que deverá ser apresentado à ECV.)\n\n**Procedimento: **Conferência dos elementos identificadores do veículo, como chassi, motor, plaquetas, etiquetas autocolantes, marcação dos vidros e demais sinais de identificação, para verificar sua autenticidade, originalidade e integridade, permitindo a transferência de propriedade para a companhia seguradora.",
    "alinhar": [
      "j",
      "j"
    ]
  },
  "financeira": {
    "antiga": "**Modalidade:** Veículo recuperado por instituição financeira por ordem judicial ou entrega amigável, ou veículo alienado pela instituição financeira.\n\n**Local que era feito:** Pátio da instituição financeira (vistoria móvel).\n\n**Procedimento**: Verificação dos elementos de identificação do veículo e da documentação, com a finalidade exclusiva de permitir o registro da propriedade em nome da instituição financeira autorizada ou de um terceiro adquirente.",
    "nova": "**Tipo: **Identificação Veicular\n\n**Modalidade:** Consolidação da propriedade pelo credor\n\n**Local que é feito: **Pátio da instituição financeira (vistoria móvel).\n\n**Valor: **Conforme tabela vigente do Detran-SP. (Antecipado, diretamente pelo portal do Detran-SP, via PIX. Após a confirmação, é gerado um código de autorização (token), que deverá ser apresentado à ECV.)\n\n**Procedimento: **Conferência dos elementos identificadores do veículo, como chassi, motor, plaquetas, etiquetas, marcação dos vidros e demais sinais de identificação, para verificar sua autenticidade, originalidade e integridade, permitindo a consolidação da propriedade pelo credor.",
    "alinhar": [
      "j",
      "j"
    ]
  },
  "publico": {
    "antiga": "**Modalidade: **Veículo apreendido em pátio público ou relacionado para leilão e veículo leiloado por órgão público, para fins de transferência ao arrematante.\n\n**Local que era feito:** Pátio público de apreensão ou depósito de veículos (vistoria móvel).\n\n**Procedimento**: Verificação dos elementos de identificação do veículo e de sua documentação, para permitir a liberação do veículo apreendido ou a transferência de propriedade ao arrematante de veículo leiloado.",
    "nova": "**Tipo: **Identificação Veicular\n\n**Modalidade:** Preparação para leilão\n\n**Local que é feito: **Pátio Público credenciado (vistoria móvel).\n\n**Valor: **Conforme tabela vigente do Detran-SP. (Antecipado, diretamente pelo portal do Detran-SP, via PIX. Após a confirmação, é gerado um código de autorização (token), que deverá ser apresentado à ECV.)\n\n**Procedimento: **Conferência dos elementos identificadores do veículo, como chassi, motor, plaquetas, etiquetas e marcações dos vidros, para verificar sua autenticidade, originalidade e integridade, visando à preparação para leilão.",
    "alinhar": [
      "j",
      "j"
    ]
  },
  "pesado-10ton": {
    "antiga": "**Modalidade:** Vistoria Móvel de Identificação de Veículos Pesados (PBT superior a 10 toneladas).\n\n**Local que era feito: **Móvel (local onde o veículo se encontra, público ou privado).\n\n**Procedimento**: O vistoriador se deslocava até o local onde o veículo estava localizado para realizar a vistoria móvel. Eram conferidas a autenticidade da identificação do veículo e de sua documentação, a legitimidade da propriedade, a existência e o funcionamento dos equipamentos obrigatórios e possíveis alterações nas características originais do veículo e de seus agregados. Também eram realizados registros fotográficos e o preenchimento das informações no sistema e-Vistoria, com posterior emissão do Laudo de Identificação Veicular.",
    "nova": "**Tipo: **Qualquer Tipo\n\n**Modalidade:** Pode ser realizada em todas as modalidades\n\n**Local que é feito: **Não sera cobrado geolocalização\n\n**Valor:** Conforme tabela vigente do Detran-SP. (Pagamento antecipado pelo portal do Detran-SP, via PIX, com geração de código de autorização/token.)\n\n**Procedimento: **Conferência dos elementos identificadores do veículo, incluindo numeração do chassi, motor, plaquetas, etiquetas autocolantes, marcações dos vidros e demais características identificadoras. São realizados registros fotográficos de todos os ângulos do veículo, fotografia do número VIN com leitura automática por OCR, validação da localização por GPS e IP e autenticação biométrica do vistoriador. As informações são transmitidas ao sistema do Detran-SP para análise, auditoria e emissão do laudo.",
    "alinhar": [
      "j",
      "s"
    ]
  },
  "pesado-45-99": {
    "antiga": "**Modalidade:** Classificação complementar de veículo pesado, vinculada à finalidade da vistoria.\n\n**Local que era feito:** Dependia da modalidade principal e das condições de realização da vistoria.\n\n**Procedimento**: Vistoria dos elementos de identificação do veículo, conforme a finalidade do serviço solicitado e os procedimentos aplicáveis aos veículos dessa faixa de peso.",
    "nova": "**Tipo: **Depende da finalidade da vistoria: Identificação Veicular, Segurança Veicular ou Estrutura e Alteração Veicular.\n\n**Modalidade:** Depende da finalidade da vistoria\n\n**Local que é feito: **Estabelecimento credenciado junto ao Detran Pátio público e privado (seguradora e financeira)\n\n**Valor: **Conforme tabela vigente do Detran-SP. (Antecipado, diretamente pelo portal do Detran-SP, via PIX. Após a confirmação, é gerado um código de autorização (token), que deverá ser apresentado à ECV.)\n\n**Procedimento: **Segue os critérios técnicos da categoria de vistoria correspondente à finalidade do serviço, independentemente de o veículo pertencer à faixa de 4,5 a 9,9 toneladas.",
    "alinhar": [
      "j",
      "j"
    ]
  },
  "treinamento": {
    "texto": "Realizada com o objetivo de capacitar e familiarizar a equipe com o novo sistema de vistoria, permitindo a adaptação aos processos e funcionalidades da plataforma, além de possibilitar o treinamento de novos vistoriadores em um ambiente de aprendizado e prática.\n\n**Tipo:** Segurança Veicular\n\n**Modalidade:** Treinamento",
    "botoes": [
      {
        "texto": "Passo a Passo Instalação do Aplicativo",
        "href": "passo-a-passo-aplicativo.pdf"
      },
      {
        "texto": "Para baixar o aplicativo e começar a treinar clique aqui",
        "href": "https://loja.vistoriapro.com.br/download/"
      }
    ]
  },
  "preparacao-leilao": {
    "antiga": "**Modalidade:** Preparação para Leilão\n\n**Local que era feito:** Móvel\n\n**Procedimento**: Realização de vistoria para identificação e verificação da originalidade do veículo, com conferência dos números de chassi e motor, etiquetas, plaquetas e demais elementos identificadores. Após a identificação, os veículos aptos seguiam para a etapa de revistoria, avaliação e classificação, determinando se seriam vendidos como veículos conservados, sucatas aproveitáveis ou sucatas inservíveis.",
    "nova": "**Tipo: **Identificação Veicular\n\n**Modalidade:** Preparação para Leilão\n\n**Local que é feito: **Pátio privado (FINANCEIRA E SEGURADORA) e Pátio Publico\n\n**Valor: **Conforme tabela vigente do Detran-SP. (Antecipado, diretamente pelo portal do Detran-SP, via PIX. Após a confirmação, é gerado um código de autorização (token), que deverá ser apresentado à ECV.)\n\n**Procedimento: **Conferência dos elementos identificadores do veículo, incluindo numeração do chassi, motor, plaquetas, etiquetas autocolantes, marcações dos vidros e demais sinais identificadores, verificando sua autenticidade, originalidade e integridade, bem como sua correspondência com os registros das bases oficiais. São realizados registros fotográficos digitais, leitura automática do número VIN por OCR, validação da localização por GPS e IP e autenticação biométrica do vistoriador, com transmissão das informações ao sistema do Detran-SP para emissão do laudo.",
    "alinhar": [
      "j",
      "j"
    ]
  },
  "infracao-pesada": {
    "antiga": "**Modalidade:** Vistoria referente à infração de trânsito em veículos pesados (PBT superior a 10 toneladas).\n\n**Local que era feito:** Local onde o veículo estava retido ou pátio de recolhimento (vistoria móvel).\n\n**Procedimento**: Verificação dos elementos de identificação do veículo e dos itens que originaram a infração. Era necessário apresentar o Comprovante de Recolhimento ou Remoção (CRR), além de registrar evidências fotográficas da regularização da irregularidade apontada.",
    "nova": "**Tipo: **Depende da finalidade da vistoria: Identificação Veicular, Segurança Veicular ou Estrutura e Alteração Veicular.\n\n**Modalidade:** Depende da finalidade da vistoria\n\n**Local que é feito: **ECV (Empresa Credenciada de Vistoria), conforme as condições autorizadas para realização da vistoria.\n\n**Valor: **Conforme tabela vigente do Detran-SP. (Antecipado, diretamente pelo portal do Detran-SP, via PIX. Após a confirmação, é gerado um código de autorização (token), que deverá ser apresentado à ECV.)\n\n**Procedimento: **Avaliação das condições de segurança do veículo, com verificação dos equipamentos obrigatórios e demais componentes essenciais à segurança veicular. Deve ser verificada a regularização da irregularidade que motivou a retenção ou remoção do veículo.",
    "alinhar": [
      "j",
      "j"
    ]
  },
  "cidade-sem-ecv": {
    "texto": "**Tipo: **Segurança Veicular\n\n**Modalidade:** Procedimento descontinuado"
  }
};
