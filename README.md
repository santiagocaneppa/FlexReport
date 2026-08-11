# FlexReport

Protótipo visual de análise genômica dirigida: envio simulado de VCF/BAM, painel de genes e variantes mapeadas no genoma humano **GRCh38 / HG38**, com bandas citogenéticas, doenças (OMIM) e fenótipos (HPO).

> Dados ilustrativos — não diagnósticos.

## Demo online

- Repositório: https://github.com/santiagocaneppa/FlexReport
- Preview (GitHub Pages): https://santiagocaneppa.github.io/FlexReport/

## Rodar localmente

```bash
npm start
```

Abra http://localhost:5173

## Fluxo da demo

1. **Início** — conceitos e preview cromossômico
2. **Upload** — arquivo VCF/BAM + painel (cardio / onco / neuro / custom)
3. **Resultados** — mapa do genoma, ideograma com bandas, variantes, detalhe clínico e fenótipos/doenças

Atalho: **Carregar amostra demo** na home (painel onco).