# V8 Pizzaria — Loja de pedidos

Primeira versão da loja virtual da V8 Pizzaria, feita com HTML, CSS e JavaScript puro.

## Como visualizar
1. Baixe ou clone este repositório.
2. Abra `index.html` no navegador.
3. Para desenvolvimento, recomenda-se usar a extensão **Live Server** no Visual Studio Code.

## Configuração obrigatória antes de receber pedidos
Abra `app.js` e altere o objeto `CONFIG`:

```js
const CONFIG = {
  whatsapp: "5586981786025", // WhatsApp atual da V8: +55 (86) 98178-6025
  deliveryFee: null,         // null = combinar a entrega pelo WhatsApp
  currency: "BRL"
};
```

**WhatsApp configurado:** +55 (86) 98178-6025. Confirme que esse número está ativo no WhatsApp antes de divulgar o site.

## Personalizar cardápio
Os produtos de demonstração estão no início de `app.js`, no array `products`.
Altere nomes, descrições, preços e imagens. Os sabores e preços atuais são fictícios para demonstração.

## Publicar pelo GitHub
1. Crie um repositório público chamado `v8-pizzaria`.
2. Envie `index.html`, `styles.css`, `app.js` e `README.md`.
3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha `main` e `/ (root)` e salve.

O GitHub Pages pode hospedar esta versão estática. Para usar o domínio próprio, configure o domínio em Pages e os registros DNS conforme as instruções do GitHub.

## O que esta versão já faz
- Exibe cardápio por categorias.
- Adiciona e remove itens do carrinho.
- Calcula subtotal.
- Coleta nome, endereço e observações.
- Monta o pedido e abre o WhatsApp com a mensagem pronta.

## Próximas etapas
- Definir cardápio oficial, tamanhos, bordas e adicionais.
- Criar painel administrativo.
- Integrar banco de dados e histórico de pedidos.
- Configurar domínio e publicar a versão oficial.
