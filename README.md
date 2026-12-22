# Débora Salles | Nutricionista na Vila da Serra

Site editorial de Débora Salles (@deborasallesnutri), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta a especialidade em saúde da mulher e fertilidade, o processo de agendamento, respostas a dúvidas e acesso ao WhatsApp. Atendimento na Vila da Serra, Nova Lima/MG.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- WhatsApp de agendamento: +55 (31) 99889-7119 (link público da bio do Instagram, "Marque sua consulta").
- CRN 932506 e formação UFMG conforme declarados na bio do Instagram.
- Paleta extraída das fotos da profissional (marrom cacau, caramelo, marfim e terracota) — interpretação visual, não é identidade oficial dela.
- Monograma "DS" criado para este site; substituir pelo logo oficial se ela tiver um.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: endereço do consultório, modalidades de atendimento e textos antes da divulgação oficial.
