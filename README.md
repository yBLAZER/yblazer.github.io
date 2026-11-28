# BLAZER — Site / Portfólio

Site pessoal em **um único arquivo** `index.html` — flat, preto e branco com gradiente cinza. Sem framework, sem build, sem dependência: é só abrir no navegador ou publicar na web.

Feito por **Blazer** — dev de plugins e side-mods de Minecraft (Pixelmon), sistemas para Roblox, bots para Discord e skinmaker no BlockBench/Blender. Graduado em Farmácia.

## 📁 Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | O site completo (HTML + CSS + JS num arquivo só, avatar embutido) |
| `setup-github.ps1` | Script que **cria o repositório no GitHub e envia tudo** |
| `README.md` | Este arquivo |

## 🚀 Publicar no GitHub (automático)

1. Baixe esta pasta e abra o **PowerShell dentro dela**
   (dica: segure `Shift` + botão direito do mouse na pasta → *Abrir janela do PowerShell aqui*)
2. Rode o comando:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\setup-github.ps1
   ```

3. Se ele pedir login, siga a janela do navegador que abrir
4. Pronto — repositório criado em `https://github.com/yBLAZER/blazer-site`

**Variações:**

```powershell
# Criar o repositório PRIVADO:
powershell -ExecutionPolicy Bypass -File .\setup-github.ps1 -Private

# Usar outro nome de repositório:
powershell -ExecutionPolicy Bypass -File .\setup-github.ps1 -RepoName "meu-site"

# Combinar os dois:
powershell -ExecutionPolicy Bypass -File .\setup-github.ps1 -RepoName "meu-site" -Private
```

> **Como funciona:** o script detecta se você tem o **GitHub CLI** (`gh`) instalado. Com ele, tudo é automático (login + criação + push). Sem ele, o script te guia no modo manual: você só cria o repo em `github.com/new` com o nome `blazer-site`, aperta ENTER, e o script faz o commit, o remote e o push.

## 🌐 Deixar o site online (GitHub Pages — grátis)

Depois do push, ative o Pages:

1. Abra `https://github.com/yBLAZER/blazer-site/settings/pages`
2. Em **Build and deployment** → *Source*: escolha **Deploy from a branch**
3. Branch: **`main`** | Pasta: **`/ (root)`** → **Save**
4. Espere 1–2 minutos → site no ar em `https://yblazer.github.io/blazer-site`

## 💻 Rodar localmente

Dois cliques no `index.html`. Nada para instalar.

## 🔄 Atualizar o site depois

Editou o `index.html`? Rode o mesmo script de novo — ele detecta o repositório existente e só envia as mudanças.

## 📫 Contato

- **GitHub:** [yBLAZER](https://github.com/yBLAZER)
- **Discord:** `yblazer0381`
