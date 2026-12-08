# Rarrá Educação

Plataforma demonstrativa do mandato do vereador Rarrá em Eirunepé, Amazonas.

O projeto possui dois ambientes:

- site público do vereador, com apresentação do mandato, áreas de atuação, projetos e notícias;
- plataforma Rarrá Educação, com cursos gratuitos do IFRS, informações sobre Eirunepé, cidadania e comunidades.

## Tecnologias

- Nuxt 3
- Vue 3
- TypeScript
- Tailwind CSS
- localStorage para dados demonstrativos

## Desenvolvimento

```bash
pnpm install
pnpm dev
```

A aplicação estará disponível em `http://localhost:3000`.

## Build de produção

```bash
pnpm build
```

## Publicação

O projeto está preparado para publicação na Vercel usando o preset automático do Nuxt. O comando de build é `pnpm build` e o diretório de saída é detectado automaticamente pela integração da Vercel com Nuxt.

## Observações

- Esta versão não utiliza Supabase.
- Os dados demonstrativos são mantidos somente no navegador.
- Os cursos externos são oferecidos pelo IFRS. Inscrição, conteúdo, avaliação e certificados são de responsabilidade da instituição.
- Números, notícias, projetos e informações biográficas exibidos na demonstração devem ser validados antes da publicação institucional definitiva.
