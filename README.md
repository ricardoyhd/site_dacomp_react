# DAComp – Site (React + Tailwind)

Pedro Leal Macedo - 832768   
Ricardo Yukio Hoshino Doi - 834185   
Vinicius Ferreira Araujo - 832915   

Todos os dados (mural, login, eventos e ouvidoria) vêm do backend Express (pasta `backend-dacomp`), então ele precisa estar rodando.

```bash
# 1) backend (terminal 1)
cd backend-dacomp
npm install
npm run dev

# 2) site (terminal 2)
cd site-dacomp
npm install
npm run dev
```

## Páginas

- `/` – Home (hero + mural)
- `/calendario` – calendário com os eventos do backend
- `/ouvidoria` – formulário anônimo
- `/evento` – registrar e excluir eventos (precisa estar logado)

## Código

- `src/api/api.js` – todas as chamadas (`fetch`) para o backend Express: mural, login, eventos e ouvidoria
- `src/hooks/` – `useMural`, `useAuth` e `useEvents`
- `src/components/` – NavBar, Hero, Mural, Footer, LoginModal, PageTitle e componentes de formulário
- `src/pages/` – Layout (barra + rodapé + `Outlet`), Home, Calendario, Ouvidoria e Evento

## APIs do navegador usadas

- **Session Storage** – guarda o usuário logado (devolvido pelo `POST /login`) enquanto a aba estiver aberta
