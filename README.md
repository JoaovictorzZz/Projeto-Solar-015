# Solar 015 — Pré-Atendimento Inteligente

Aplicação web de tela única (*zero-scroll*) em produção para a **Solar 015**, criada para qualificar leads de energia solar em segundos e enviá-los já estruturados ao WhatsApp comercial.

🔗 **Projeto no ar:** [solar015.com.br](https://solar015.com.br)

## O Problema
No atendimento manual via WhatsApp, a equipe comercial perde tempo fazendo as mesmas perguntas básicas do zero. Isso gera demora, abandono de clientes antes do orçamento e mistura pedidos de **novas instalações** com **manutenção/ampliação**.

## A Solução
Um funil interativo rápido em uma única tela sem rolagem:
- **Triagem por perfil:** separa logo no início quem quer **instalar** (local, conta de luz, tipo de telhado, nome e cidade) de quem **já tem placas** (manutenção/ampliação, instalador anterior, nome e cidade).
- **Engajamento visual:** placa solar em 3D que reage a cada etapa respondida, aumentando a taxa de conclusão.
- **Resumo pronto no WhatsApp:** formata as respostas em tópicos e redireciona o cliente direto para o atendimento da equipe.

## Decisões Técnicas
- **Mobile-First & Zero-Scroll:** projetado para acessos via Instagram, WhatsApp e QR Codes, cabendo 100% na tela do celular sem precisar rolar a página.
- **Carregamento instantâneo:** construído sem frameworks pesados para abrir rápido mesmo em conexões móveis (4G/5G).

## Tecnologias e Execução
- **Stack:** HTML5, CSS3, JavaScript (Vanilla) e Three.js *(ajuste aqui se usou outra lib 3D)*.
- **Como rodar:** clone o repositório e abra o arquivo `index.html` no navegador (ou via *Live Server* no VS Code).
