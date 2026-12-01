/*
 * Catálogo de projetos do LaBiOmicS.
 * Para adicionar um projeto, acrescente um objeto a esta lista.
 *   repo      : "Owner/nome" no GitHub (usado nos links e para buscar a última versão)
 *   site      : página do projeto
 *   category  : uma das chaves de CATEGORIES
 *   status    : "beta", "estável" etc.
 *   version   : último release publicado no GitHub (ou a versão do código, se ainda não houver release).
 *               Exibida de imediato; o site a substitui pelo release mais recente buscado na API do GitHub.
 */
// A ordem das categorias define a ordem de exibição: bioinformática sempre primeiro.
window.CATEGORIES = {
  bio: "Bioinformática",
  ia: "Plugins de IA para pesquisa",
  ensino: "Ensino e dados abertos",
};

window.PROJECTS = [
  {
    name: "nextSSR",
    repo: "LaBiOmicS/nextSSR",
    version: "v0.2.0",
    site: "https://labiomics.github.io/nextSSR/",
    category: "bio",
    status: "beta",
    summary:
      "Busca rápida e precisa de microssatélites (SSR), compatível com o MISA, na linha de comando ou no navegador.",
    details:
      "Substituto direto do MISA escrito em Rust, com saída idêntica byte a byte no modo compatível. O modo nativo encontra SSRs imperfeitos, desenha primers e confere por PCR in silico que cada par amplifica um único produto. Relatório HTML, GFF3, BED e TSV; no navegador, os dados são analisados localmente, sem upload.",
    platforms: ["CLI", "Navegador"],
    tags: ["microssatélites", "MISA", "primers", "PCR in silico", "WebAssembly"],
    language: "Rust",
    license: "MIT",
    extra: { label: "Rodar no navegador", url: "https://labiomics.github.io/nextSSR/" },
  },
  {
    name: "q2-periobiome",
    repo: "LaBiOmicS/q2-periobiome",
    version: "2026.12.1",
    site: "https://labiomics.github.io/q2-periobiome/",
    category: "bio",
    status: "beta",
    summary:
      "Plugin do QIIME 2 que calcula complexos de Socransky e índices de disbiose a partir de dados de 16S rRNA subgengival.",
    details:
      "Para cada amostra, reporta a abundância relativa dos complexos de Socransky, o SMDI (49 espécies e versão simplificada), o PC2014_moderate e medidas de controle de qualidade, cada referência rastreável à literatura. Validado em 16 conjuntos públicos de 16S, com relatório HTML offline e comparação entre grupos.",
    platforms: ["QIIME 2", "CLI"],
    tags: ["microbioma oral", "periodontite", "16S rRNA", "disbiose", "QIIME 2"],
    language: "Python",
    license: "MIT",
  },
  {
    name: "q2-eco-processes",
    repo: "LaBiOmicS/q2-eco-processes",
    version: "2026.12.1",
    site: "https://labiomics.github.io/q2-eco-processes/",
    category: "bio",
    status: "beta",
    summary:
      "Plugin do QIIME 2 que estima o peso da seleção, da dispersão e da deriva na montagem de comunidades microbianas (βNTI/RCbray e NST).",
    details:
      "Implementa os modelos nulos de Stegen et al. (βNTI e RCbray), a classificação em cinco processos, o correlograma de sinal filogenético e a razão de estocasticidade normalizada (NST) de Ning et al. Validado contra picante, vegan, iCAMP e NST em R, com intervalos de confiança e testes de equivalência; resultados reprodutíveis pela semente e independentes do número de processos.",
    platforms: ["QIIME 2", "CLI"],
    tags: ["ecologia microbiana", "montagem de comunidades", "modelos nulos", "βNTI", "NST", "QIIME 2"],
    language: "Python",
    license: "MIT",
  },
  {
    name: "q2-consensus-taxonomy",
    repo: "LaBiOmicS/q2-consensus-taxonomy",
    version: "2026.12.1",
    site: "https://labiomics.github.io/q2-consensus-taxonomy/",
    category: "bio",
    status: "beta",
    summary:
      "Plugin do QIIME 2 que combina classificações taxonômicas de vários bancos de referência (SILVA, GTDB, Greengenes2, HOMD...) em uma taxonomia de consenso.",
    details:
      "Vota posto a posto, ponderando pela confiança do classificador, e trunca a linhagem no primeiro posto sem consenso (LCA). Harmoniza a nomenclatura com LPSN e GTDB (Firmicutes → Bacillota, sufixos de clusters) e informa a ambiguidade entre bancos em vez de descartá-la silenciosamente.",
    platforms: ["QIIME 2", "CLI"],
    tags: ["taxonomia", "16S rRNA", "consenso", "LCA", "GTDB", "QIIME 2"],
    language: "Python",
    license: "MIT",
  },
  {
    name: "q2-faprotax",
    repo: "LaBiOmicS/q2-faprotax",
    version: "2026.12.1",
    site: "https://labiomics.github.io/q2-faprotax/",
    category: "bio",
    status: "beta",
    summary:
      "Plugin do QIIME 2 que gera perfis funcionais de comunidades procarióticas com o FAPROTAX.",
    details:
      "Implementação em Python do collapse_table.py oficial, com o FAPROTAX 1.2.12 incluído sem modificações: atribuições idênticas às do código oficial em quatro conjuntos reais. Para cada amostra, informa as leituras em cada grupo funcional, a fração de leituras anotadas e as features e entradas do banco por trás de cada função.",
    platforms: ["QIIME 2", "CLI"],
    tags: ["perfil funcional", "FAPROTAX", "16S rRNA", "ciclos biogeoquímicos", "QIIME 2"],
    language: "Python",
    license: "MIT",
  },
  {
    name: "academic-peer-review",
    repo: "LaBiOmicS/academic-peer-review",
    version: "v1.4.1",
    site: "https://labiomics.github.io/academic-peer-review/",
    category: "ia",
    status: "beta",
    summary:
      "Painel de revisão por pares assistida por IA para manuscritos científicos, com meta-revisão editorial de severidade calibrada.",
    details:
      "Auditoria determinística antes da revisão (statcheck, citações e retratações via OpenAlex, FAIR, proveniência de IA, conteúdo oculto, escopo do periódico). Relatórios em Markdown, CSV, JSON e PDF.",
    platforms: ["Claude Code", "Antigravity"],
    tags: ["peer review", "integridade científica", "OpenAlex", "statcheck"],
    language: "Python",
    license: "MIT",
  },
  {
    name: "congress-abstract-review",
    repo: "LaBiOmicS/congress-abstract-review",
    version: "v0.1.1",
    site: "https://labiomics.github.io/congress-abstract-review/",
    category: "ia",
    status: "beta",
    summary:
      "Avaliação de resumos e resumos expandidos de congressos com conformidade ao edital, pontuação por barema e planilha para a comissão.",
    details:
      "Avaliadores independentes pontuam cada critério do barema e o plugin sugere aprovação ou reprovação. Serve à comissão científica e ao autor que quer revisar o resumo antes de submeter.",
    platforms: ["Claude Code", "Antigravity"],
    tags: ["eventos científicos", "barema", "edital"],
    language: "Python",
    license: "MIT",
  },
  {
    name: "whoqol-toolkit",
    repo: "LaBiOmicS/whoqol-toolkit",
    version: "v0.3.0",
    site: "https://labiomics.github.io/whoqol-toolkit/",
    category: "ia",
    status: "beta",
    summary:
      "Pontuação pelas regras da OMS, psicometria e estatística para publicação de questionários WHOQOL.",
    details:
      "Suporta WHOQOL-BREF, OLD, EUROHIS-QOL 8, HIV, SRPB, DIS e WHOQOL-100. Gera tabelas APA, figuras e rascunho de métodos e resultados a partir de um pacote Python testado e determinístico.",
    platforms: ["Claude Code", "Antigravity"],
    tags: ["qualidade de vida", "psicometria", "WHOQOL-BREF", "MCP"],
    language: "Python",
    license: "MIT",
  },
  {
    name: "cep-umc-tutor",
    repo: "LaBiOmicS/cep-umc-tutor",
    version: "v0.2.0",
    site: "https://labiomics.github.io/cep-umc-tutor/",
    category: "ia",
    status: "beta",
    summary:
      "Revisão assistida por IA do protocolo de pesquisa antes do envio ao Comitê de Ética em Pesquisa da UMC (CEP-UMC).",
    details:
      "Confere os documentos exigidos (projeto, TCLE, TALE, TAI, cartas) e aponta cada pendência com o requisito e a fonte. Separa as exigências éticas das sugestões de metodologia, estatística e escrita, que o comitê não cobra. Apoia o pesquisador; não emite parecer nem substitui o CEP.",
    platforms: ["Claude Code", "Antigravity"],
    tags: ["ética em pesquisa", "Plataforma Brasil", "TCLE", "EQUATOR"],
    language: "Python",
    license: "MIT",
  },
  {
    name: "veterinary-clinical-trials",
    repo: "LaBiOmicS/veterinary-clinical-trials",
    version: "v0.1.0",
    site: "https://labiomics.github.io/veterinary-clinical-trials/",
    category: "ia",
    status: "beta",
    summary:
      "Acesso de agentes de IA ao registro de ensaios clínicos veterinários da AVMA, com cienciometria de temas de pesquisa.",
    details:
      "Busca estudos que estão recrutando por espécie, doença e local, com critérios de inclusão e exclusão, custos cobertos e centros mais próximos. Para pesquisadores, seleciona e faz a triagem dos estudos de um tema contra critérios explícitos e gera um relatório cienciométrico (HTML, DOCX e PDF) comparado com o restante do registro. Todo número vem de um snapshot datado, com SHA-256; o agente não estima valores. Não é aconselhamento veterinário.",
    platforms: ["Claude Code", "Antigravity", "MCP", "CLI"],
    tags: ["ensaios clínicos", "medicina veterinária", "cienciometria", "AVMA", "MCP"],
    language: "Python",
    license: "MIT",
  },
  {
    name: "metodologia-cientifica",
    repo: "LaBiOmicS/metodologia-cientifica",
    version: "v0.2.3",
    site: "https://labiomics.github.io/metodologia-cientifica/",
    category: "ia",
    status: "beta",
    summary:
      "Especialista em metodologia científica assistido por IA, que conduz o projeto de pesquisa do tema ao plano congelado.",
    details:
      "Conduz problema, pergunta, objetivos, hipóteses, variáveis, desenho do estudo, cálculo amostral, plano de análise, ética (CEP, TCLE, LGPD) e pré-registro (OSF, PROSPERO, ReBEC). A cada fase, um programa confere a matriz de amarração, e o plano aprovado é congelado com hash, com desvios registrados. Para alunos de graduação e pós, orientadores e pesquisadores; não decide o método nem substitui o orientador.",
    platforms: ["Claude Code", "Antigravity"],
    tags: ["metodologia científica", "matriz de amarração", "cálculo amostral", "pré-registro"],
    language: "Python",
    license: "MIT",
  },
  {
    name: "HumaninFinder",
    repo: "LaBiOmicS/humaninfinder",
    version: "v1.0.0b5",
    site: "https://labiomics.github.io/humaninfinder/",
    category: "bio",
    status: "beta",
    summary:
      "Localização e anotação por homologia de Humanin e SHLP1-6 em mitogenomas, contigs e montagens nucleares.",
    details:
      "Localiza cada peptídeo pela posição no gene MT-RNR2 com perfis HMM, distinguindo cópias mitocondriais de NUMTs. Disponível no PyPI, como container Docker e executável no navegador.",
    platforms: ["CLI", "PyPI", "Container", "Navegador"],
    tags: ["peptídeos mitocondriais", "MT-RNR2", "HMM", "genômica"],
    language: "Python",
    license: "MIT",
    extra: { label: "Rodar no navegador", url: "https://labiomics.github.io/humaninfinder/app/" },
  },
  {
    name: "EpiDados",
    repo: "LaBiOmicS/epidados",
    version: "v0.1.0",
    site: "https://labiomics.github.io/epidados",
    category: "ensino",
    status: "beta",
    summary:
      "Dados reais do DATASUS para ensinar saúde, epidemiologia e ciência de dados.",
    details:
      "Estudos de caso interprofissionais (veterinária, medicina, enfermagem, farmácia, odontologia) e datasets prontos para scikit-learn. Atualizado mensalmente via GitHub Actions e validado contra o TabNet.",
    platforms: ["Site", "Datasets para IA"],
    tags: ["DATASUS", "Saúde Única", "epidemiologia", "machine learning"],
    language: "Python",
    license: "MIT",
  },
];

/*
 * Catálogo de workflows (Snakemake e/ou Nextflow), exibido abaixo dos projetos de software.
 * Para adicionar um workflow, acrescente um objeto a WORKFLOWS:
 *   name, repo, version, site, status, summary, details, tags, license : como em PROJECTS
 *   engines : uma ou mais chaves de ENGINES, ex.: ["snakemake"], ["nextflow"] ou ["snakemake", "nextflow"]
 *   run     : (opcional) comando de execução por motor, mostrado no card
 *
 * Exemplo:
 *   {
 *     name: "rnaseq-flow",
 *     repo: "LaBiOmicS/rnaseq-flow",
 *     version: "v0.1.0",
 *     site: "https://labiomics.github.io/rnaseq-flow/",
 *     status: "beta",
 *     engines: ["snakemake", "nextflow"],
 *     summary: "Do FASTQ à expressão diferencial.",
 *     details: "Controle de qualidade, alinhamento, quantificação e DESeq2, com containers versionados.",
 *     tags: ["RNA-seq", "transcriptômica"],
 *     license: "MIT",
 *     run: {
 *       snakemake: "snakemake --use-conda --cores 8",
 *       nextflow: "nextflow run LaBiOmicS/rnaseq-flow -profile docker",
 *     },
 *   },
 */
// A ordem dos motores define a ordem dos filtros e dos selos nos cards.
window.ENGINES = {
  snakemake: "Snakemake",
  nextflow: "Nextflow",
};

window.WORKFLOWS = [
  {
    name: "humaninFlow",
    repo: "LaBiOmicS/humaninFlow",
    version: "v1.1.0",
    site: "https://labiomics.github.io/humaninFlow/",
    status: "beta",
    engines: ["snakemake", "nextflow"],
    summary:
      "Busca de Humanin e SHLP1-6 em larga escala, de um mitogenoma a coortes inteiras e montagens nucleares.",
    details:
      "Leva o HumaninFinder para Nextflow DSL2 e Snakemake: valida os FASTA de entrada, paraleliza em estação de trabalho ou cluster HPC e cruza os peptídeos encontrados com os metadados clínicos e epidemiológicos das amostras.",
    tags: ["peptídeos mitocondriais", "MT-RNR2", "HPC", "genômica populacional"],
    license: "MIT",
    run: {
      snakemake: "snakemake -s workflow/snakemake/Snakefile --cores 4 --use-conda",
      nextflow: "nextflow run workflow/nextflow/main.nf -profile test,docker",
    },
  },
];
