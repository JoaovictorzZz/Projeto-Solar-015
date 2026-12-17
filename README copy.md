# Solar 015: funil de atendimento no WhatsApp

Página de uma tela (sem rolagem) em que o cliente responde perguntas rápidas e segue para o WhatsApp da Solar 015 com a mensagem pronta e organizada. Site estático: HTML, CSS e JavaScript puro, sem build e sem servidor.

## Estrutura

```
index.html        página
css/style.css     visual e responsividade
js/app.js         perguntas, mensagem do WhatsApp e placa 3D
vendor/           three.js r128 (licença MIT), usado na placa 3D
assets/           logo oficial e ícone (favicon)
.nojekyll         evita processamento do GitHub Pages
```

## O que configurar (js/app.js, primeiras linhas)

- `WHATSAPP`: número da empresa com código do país e DDD, só dígitos (ex.: `5517999999999`).
- `EMPRESA`: nome usado na mensagem.

## Perguntas e mensagem

- Perguntas: variáveis `S1`, `HAS2`, `HAS3`, `NO2`, `NO3`, `NO4` em `js/app.js`.
- Textos que vão na mensagem: `NEED`, `HIST`, `WHERE`, `ROOF`; montagem final na função `message()`.
- Cores da placa: lista `PAL`. Cores do brilho de fundo: os blocos `.glow` no `index.html`.

## Testar no computador

Abra o `index.html` no navegador. Para simular um servidor: `python3 -m http.server` na pasta e acesse `http://localhost:8000`.

## Publicar no GitHub Pages

1. Crie um repositório e envie todos os arquivos desta pasta.
2. Em *Settings > Pages*, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. A página fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Domínio próprio (ex.: solar015.com.br)

1. Registre o domínio em nome da empresa (Registro.br).
2. No GitHub, em *Settings > Pages > Custom domain*, informe o domínio e marque *Enforce HTTPS*.
3. No DNS do domínio, siga as instruções do GitHub Pages (registro `CNAME` para o `www` e registros `A` para o domínio raiz).
4. Anote a data de renovação do domínio (cerca de R$ 40 por ano).

## Observações

- Fontes: carregam do Google Fonts (precisa de internet). A placa 3D usa WebGL; sem WebGL aparece uma versão simples.
- Os termos do GitHub Pages não prevêem o uso para sites cujo objetivo principal seja vender ou rodar um negócio online. Guarde sempre uma cópia dos arquivos: por ser um site estático, ele pode ser levado para qualquer outra hospedagem.
- A logo é a oficial, exibida sobre uma placa branca no cabeçalho para manter as cores originais legíveis no fundo escuro.
