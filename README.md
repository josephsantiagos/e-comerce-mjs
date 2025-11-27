# MJS Store - Plataforma de Vendas E-commerce

Uma plataforma completa de e-commerce inspirada no Mercado Livre, desenvolvida com React e Tailwind CSS.

## 🚀 Funcionalidades

- ✅ **Catálogo de Produtos**: Visualização de produtos com busca e filtros
- ✅ **Carrinho de Compras**: Adicionar, remover e gerenciar itens
- ✅ **Sistema de Autenticação**: Login e registro de usuários
- ✅ **Persistência de Dados**: Carrinho salvo no localStorage (recuperado ao fazer login)
- ✅ **Checkout Completo**: Processo de compra com múltiplas formas de pagamento
- ✅ **Design Moderno**: Interface bonita e responsiva com Tailwind CSS
- ✅ **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile

## 📦 Tecnologias Utilizadas

- **React 19** - Biblioteca JavaScript para interfaces
- **React Router** - Roteamento de páginas
- **Tailwind CSS** - Framework CSS utilitário
- **Heroicons** - Ícones SVG
- **Context API** - Gerenciamento de estado global

## 🛠️ Instalação

1. Clone o repositório ou navegue até a pasta do projeto
2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
npm start
```

4. Acesse [http://localhost:3000](http://localhost:3000) no navegador

## 📱 Como Usar

### Para Usuários

1. **Navegar pelos Produtos**: A página inicial mostra todos os produtos disponíveis
2. **Buscar Produtos**: Use a barra de busca para encontrar produtos específicos
3. **Adicionar ao Carrinho**: Clique em "Adicionar ao Carrinho" em qualquer produto
4. **Visualizar Carrinho**: Clique no ícone de carrinho no menu superior
5. **Fazer Login**: Crie uma conta ou faça login para salvar seu carrinho
6. **Finalizar Compra**: Vá para o checkout e preencha os dados de entrega e pagamento

### Recuperação de Carrinho

- O carrinho é automaticamente salvo no navegador
- Ao fazer login, o carrinho do visitante é mesclado com o carrinho do usuário
- Seus itens são preservados mesmo após fechar o navegador

## 💳 Integração de Pagamento

Atualmente, a plataforma utiliza uma simulação de pagamento para desenvolvimento. Para integrar um gateway de pagamento real (Mercado Pago, Stripe, etc.), consulte o arquivo [PAYMENT_INTEGRATION.md](./PAYMENT_INTEGRATION.md).

## 🎨 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Navbar.js       # Barra de navegação
│   ├── Login.js        # Página de login
│   ├── Register.js     # Página de registro
│   ├── Cart.js         # Página do carrinho
│   └── ProtectedRoute.js # Proteção de rotas
├── pages/              # Páginas principais
│   ├── Products.js     # Catálogo de produtos
│   └── Checkout.js      # Processo de checkout
├── context/             # Context API
│   ├── AuthContext.js  # Gerenciamento de autenticação
│   └── CartContext.js  # Gerenciamento do carrinho
└── App.js              # Componente principal
```

## 🔐 Autenticação

O sistema de autenticação utiliza localStorage para simular um backend. Em produção, você deve:

- Implementar um backend real com API REST
- Usar tokens JWT para autenticação
- Criptografar senhas com bcrypt
- Implementar refresh tokens

## 📝 Dados de Exemplo

A plataforma vem com produtos de exemplo pré-configurados. Em produção, você deve:

- Conectar a um banco de dados (MongoDB, PostgreSQL, etc.)
- Criar uma API para gerenciar produtos
- Implementar upload de imagens
- Adicionar sistema de categorias

## 🚀 Deploy

Para fazer o build de produção:

```bash
npm run build
```

Os arquivos otimizados estarão na pasta `build/`. Você pode fazer deploy em:

- **Vercel**: `vercel --prod`
- **Netlify**: Arraste a pasta `build` para o Netlify
- **AWS S3**: Faça upload da pasta `build`
- **Outros serviços**: Siga a documentação do serviço escolhido

## 🔄 Próximos Passos

- [ ] Integrar gateway de pagamento real (Mercado Pago/Stripe)
- [ ] Conectar a um backend real
- [ ] Implementar sistema de avaliações
- [ ] Adicionar filtros avançados
- [ ] Implementar sistema de favoritos
- [ ] Adicionar histórico de pedidos
- [ ] Implementar notificações por email

## 📄 Licença

Este projeto é de código aberto e está disponível para uso pessoal e comercial.

## 👨‍💻 Desenvolvido por

MJS Store - Plataforma de E-commerce Completa

---

**Nota**: Esta é uma aplicação de demonstração. Para uso em produção, implemente todas as medidas de segurança necessárias e integre com serviços reais de backend e pagamento.
