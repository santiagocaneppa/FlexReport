# FlexReport

Protótipo visual de um produto de análise genômica dirigida: o cliente envia VCF/BAM (simulado), monta um painel de genes e recebe variantes mapeadas no genoma humano **GRCh38 / HG38**, com bandas citogenéticas, doenças (OMIM) e fenótipos (HPO).

> Dados ilustrativos — não diagnósticos. A análise do arquivo não é real; o fluxo demonstra a interface e a estrutura do laudo.

## Estrutura

```
prototipo/FlexReport/
├── index.html
├── css/main.css
├── js/
│   ├── data.js      # cromossomos, bandas, painéis, variantes demo
│   ├── ideogram.js  # canvas do ideograma HG38
│   └── app.js       # navegação e resultados
├── package.json
└── README.md
```

## Rodar no localhost

Na pasta `prototipo/FlexReport`:

```bash
# opção 1 — Node (recomendado neste ambiente)
npm start

# opção 2 — Python (se instalado)
python -m http.server 5173
# ou: py -3 -m http.server 5173
```

Abra [http://localhost:5173](http://localhost:5173).

## Fluxo da demo

1. **Início** — conceitos e preview cromossômico  
2. **Upload** — escolha de arquivo VCF/BAM + painel (cardio / onco / neuro / custom)  
3. **Resultados** — mapa do genoma, ideograma com bandas, lista de variantes, detalhe clínico e nuvem de fenótipos/doenças  

Atalho: botão **Carregar amostra demo** na home (painel onco).
