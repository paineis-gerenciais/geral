# geral

Capa do menu geral: três botões grandes, um para cada menu.

| Botão | Abre |
|---|---|
| Painéis Gerenciais | https://paineis-gerenciais.github.io/menu/ |
| Jogar e aprender | https://paineis-gerenciais.github.io/jogos/ |
| Apps do dia a dia | https://paineis-gerenciais.github.io/apps/ |

Publicação: GitHub Pages → https://paineis-gerenciais.github.io/geral/

## Arquivos

- `index.html` — a capa (HTML + CSS). Os botões e os símbolos são feitos em código, não em imagem. Um trecho curto de JavaScript, no fim do arquivo, sorteia a frase do alto a cada acesso.
- `favicon.svg` — ícone da aba do navegador.
- `ARTE.md` — estilo dos quatro menus, cores e prompts das imagens de fundo.
- `assets/fundo.webp` — imagem de fundo.
- `previas.html` — página escondida com as versões em teste (prévias) dos projetos.
- `assets/icone-previas.svg` e `favicon-previas.svg` — ícones da página de prévias (ver abaixo).
- `manifest.webmanifest`, `sw.js` e `assets/icone-*.png` — o que faz a capa virar app instalável (PWA).

## Trocar um texto ou um endereço

Cada botão é um `<li>` em `index.html`. O nome fica em `class="nome"`, a frase em `class="linha"` e o endereço em `href`.
Os endereços são relativos (`../jogos/`): funcionam enquanto os quatro menus estiverem na mesma conta.

## Trocar as frases do alto

As frases ficam na lista `frases`, no fim do `index.html`. Cada acesso sorteia uma.
Para incluir ou tirar uma frase, edite a lista. A primeira também fica escrita no `<h1 id="frase">`: é a que aparece se o JavaScript estiver desligado.

## Imagem de fundo

O fundo é a imagem `assets/fundo.webp`, com um véu marfim por cima para não disputar com os botões. O prompt que gerou a imagem está no `ARTE.md` do repositório `geral`.

- **Trocar a imagem:** salve a nova por cima de `assets/fundo.webp` (1920 px de largura, até 300 KB).
- **Clarear ou escurecer:** no alto do `index.html`, mude o último número de `--veu`. Mais perto de `1` clareia; mais perto de `0` mostra mais a imagem.
- **Tirar a imagem:** no alto do `index.html`, troque o valor de `--fundo` por `none`. O fundo volta ao marfim liso.

## App instalável (PWA)

A capa pode ser instalada no celular e no computador ("Adicionar à tela inicial" ou "Instalar app").

- O app instalado cobre só a pasta `/geral/` (`"id": "/geral/"` e `"scope": "./"` em `manifest.webmanifest`). Os menus e os projetos abrem no navegador.
- **Não use `"scope": "/"` nem `"id": "./"`.** Com escopo na raiz, o Chrome do Android trata todo jogo e app do endereço `paineis-gerenciais.github.io` como parte do Menu geral: diz que o jogo "já está instalado", não cria ícone próprio e abre o jogo na janela do menu. O id `"./"` vira a raiz do endereço e se confunde com outros apps que usaram o mesmo id. Cada app do site tem id e escopo da própria pasta.
- Quem instalou o Menu geral antes desta correção precisa desinstalar e instalar de novo uma vez.
- Sem internet, abrem só a capa e a página de prévias. Os menus e os projetos precisam de internet.
- As páginas sempre buscam a versão nova quando há internet. Imagens e ícones usam a cópia guardada e se atualizam em segundo plano.
- **Trocou a imagem de fundo, os ícones ou incluiu um arquivo novo?** Aumente o número de `VERSAO` no alto do `sw.js` (ex.: `geral-v1` → `geral-v2`). Se o arquivo for novo, inclua o caminho na lista `ARQUIVOS`.
- Os ícones vêm do símbolo de quatro blocos, em fundo marfim: `icone-192.png` e `icone-512.png` (uso geral), `icone-maskable-512.png` (Android, com margem para o recorte redondo) e `icone-180.png` (iPhone).

## Prévias (página escondida)

A página `previas.html` reúne as versões em teste dos projetos, com link para a versão publicada de cada um.

- **Como abrir:** toque 5 vezes seguidas no símbolo do alto da capa, em até 3 segundos. Ou abra o endereço direto: https://paineis-gerenciais.github.io/geral/previas.html
- **Não é proteção.** As prévias são públicas: quem tem o endereço, ou lê o código da capa, chega nelas. A página só pede aos buscadores para não listá-la (`noindex`).
- **Links em nova aba:** as prévias e as versões publicadas abrem em nova aba (`target="_blank"`). Mantenha isso ao incluir uma prévia.
- **Ícones:** no alto da página, os três menus (gráfico, dado e "feito") com a quarta casa em obra (`assets/icone-previas.svg`, também escrito dentro da página). Na aba do navegador, o símbolo da capa com o bloco verde faltando e uma chave de boca (`favicon-previas.svg`), que continua legível em tamanho pequeno.
- **Incluir, trocar ou tirar uma prévia:** cada prévia é um `<li>` em `previas.html`. O endereço da prévia fica no primeiro `href`; o da versão publicada, no link "Versão publicada". Sem versão publicada, use `<span class="sem-publicada">Ainda sem versão publicada</span>`.
