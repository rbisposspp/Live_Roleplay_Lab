# Manual de Configuracao para Aula — Live Roleplay Lab

Este app foi feito para aulas online ao vivo `1-1`, com uma tela para o aluno e um `Teacher Console` separado para o professor.

## 1. O que voce precisa antes da aula

- Um navegador moderno
- O app local em [index.html](/D:/projects/Live_Roleplay_Lab/index.html)
- Um cenario pronto dentro de [data.js](/D:/projects/Live_Roleplay_Lab/data.js)
- Opcional:
  - imagem local para o cenario
  - prompts de audio/imagem para gerar material antes da aula

## 2. Estrutura do app

Arquivos principais:

- [index.html](/D:/projects/Live_Roleplay_Lab/index.html)
- [style.css](/D:/projects/Live_Roleplay_Lab/style.css)
- [script.js](/D:/projects/Live_Roleplay_Lab/script.js)
- [data.js](/D:/projects/Live_Roleplay_Lab/data.js)

O arquivo que voce mais vai editar para preparar uma aula e o [data.js](/D:/projects/Live_Roleplay_Lab/data.js).

## 3. Como escolher o cenario para a aula

Cada cenario tem:

- tema
- nivel
- missao do aluno
- frases-alvo
- briefing secreto do professor
- branches
- twists
- cards de pronuncia
- chat prompts
- debrief
- prompts de midia

Antes da aula, escolha um cenario que combine com:

- objetivo comunicativo da aula
- nivel do aluno
- contexto pessoal ou profissional do aluno
- tipo de pressao conversacional que voce quer praticar

## 4. Como configurar um cenario existente

Abra [data.js](/D:/projects/Live_Roleplay_Lab/data.js) e localize o cenario desejado.

Revise principalmente estes campos:

- `title`
- `theme`
- `situationLabel`
- `studentBrief.mission`
- `studentBrief.goal`
- `studentBrief.visibleContext`
- `targetPhrases`
- `teacherBrief.hiddenConstraint`
- `teacherBrief.negotiationLevers`
- `branches`
- `twists`
- `pronunciationCards`
- `chatPrompts`
- `debrief`
- `media`

## 5. Como personalizar para um aluno especifico

Personalize estas partes:

- `studentBrief.visibleContext`
  - coloque detalhes reais do aluno, mas sem deixar o texto grande
- `targetPhrases`
  - troque pelas frases que voce quer treinar na aula
- `teacherBrief.hiddenConstraint`
  - adapte o obstaculo ao tipo de role-play
- `twists`
  - use reviravoltas plausiveis
- `pronunciationCards`
  - coloque palavras que o aluno realmente precisa treinar
- `chatPrompts`
  - escreva mensagens curtas que voce realmente enviaria no chat

## 6. Como usar imagem no cenario

No bloco `media`:

- se houver uma imagem local, preencha `heroImagePath`
- se nao houver, deixe `heroImagePath` vazio

Exemplo:

```js
media: {
  heroImagePath: "images/nursery-call.jpg",
  heroImagePrompt: "..."
}
```

Se `heroImagePath` estiver vazio, o app mostra um placeholder visual.

## 7. Como usar prompts de IA para imagem e audio

No bloco `media`, use:

- `heroImagePrompt`
- `audioDefinitionPrompt`
- `audioWhatAmIPrompt`
- `audioCcqPrompt`

Uso pratico:

- gerar uma imagem antes da aula
- gerar um audio curto de definicao
- gerar um audio tipo `what am I`
- gerar um audio com CCQs

Esses prompts nao sao executados pelo app. Eles servem como banco de material para voce gerar as midias fora do app.

## 8. Como abrir o app na aula

1. Abra [index.html](/D:/projects/Live_Roleplay_Lab/index.html)
2. Escolha o cenario no seletor
3. Clique em `Open Teacher Console`
4. Compartilhe apenas a tela principal com o aluno
5. Mantenha o `Teacher Console` em outra janela

## 9. Fluxo recomendado de aula

### Antes de compartilhar

- escolha o cenario
- revise as frases-alvo
- revise os twists
- revise os prompts do chat
- decida quais palavras de pronuncia vai usar

### Durante a preparacao

- mostre a missao
- inicie o timer
- deixe o aluno ler e preparar argumentos

### Durante o role-play

- use os `branches` para conduzir a conversa
- revele um `twist` quando quiser aumentar a pressao
- use `chat prompts` para instrucoes curtas
- abra um `pronunciation card` apenas quando fizer sentido

### No fechamento

- abra o `debrief`
- use as perguntas de reflexao
- destaque 1 ou 2 pontos de linguagem
- termine com o `confidence close`

## 10. Como adicionar um novo cenario

Voce tem 2 opcoes:

- duplicar um cenario existente dentro de [data.js](/D:/projects/Live_Roleplay_Lab/data.js) e substituir o conteudo
- usar o prompt em [PROMPT_IA_PARA_GERAR_CENARIOS_E_BLOCO_DATAJS.md](/D:/projects/Live_Roleplay_Lab/PROMPT_IA_PARA_GERAR_CENARIOS_E_BLOCO_DATAJS.md)

## 11. Regras de qualidade para novos cenarios

- o aluno precisa ter um objetivo claro
- o professor precisa ter uma restricao secreta real
- os `branches` precisam parecer falas reais
- os `twists` precisam aumentar a tensao, nao destruir a logica
- as frases-alvo precisam ser usaveis na conversa
- os cards de pronuncia precisam focar em pontos pequenos e praticos
- os chat prompts precisam ser curtos
- o debrief precisa ser claro e aplicavel

## 12. Erros comuns para evitar

- cenario muito abstrato
- texto longo demais na missao
- twists exagerados ou irreais
- frases-alvo muito formais ou pouco naturais
- prompts de chat grandes demais
- pronuncia com explicacao tecnica demais
- `heroImagePath` preenchido com caminho errado

## 13. Validacao antes da aula

Confira:

- o cenario certo esta selecionado
- a tela principal esta em ingles
- o `Teacher Console` abriu separado
- o timer funciona
- os `branches` e `twists` estao visiveis no console do professor
- a imagem aparece, se voce configurou uma
- os prompts de midia estao salvos, se voce for usar

## 14. Validacao rapida de teste

1. Abra [index.html](/D:/projects/Live_Roleplay_Lab/index.html)
2. Clique em `Open Teacher Console`
3. Inicie o timer
4. Acione um branch no console do professor
5. Revele um twist
6. Troque de cenario
7. Abra o debrief

Se tudo isso funcionar, o app esta pronto para aula.
