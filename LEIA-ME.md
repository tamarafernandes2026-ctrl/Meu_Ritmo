# Meu Ritmo

Um dia de cada vez, no seu ritmo.

## Instalar no celular Android

O app precisa estar em um endereço **https**. Abrir o `index.html` direto do arquivo não permite instalar.

1. Extraia o arquivo .zip no computador.
2. Publique a pasta `meu-ritmo` em uma hospedagem de site estático. Opções com plano gratuito: Netlify (arrastar a pasta em app.netlify.com/drop), GitHub Pages ou Cloudflare Pages. Confira as condições atuais de cada serviço.
3. No celular, abra o endereço no Chrome, toque no menu ⋮ e em **Instalar app**.
4. Abra o app uma vez com internet. Depois disso ele funciona sem conexão.
5. Em Perfil > Configurações, ative as notificações e toque em **Testar um aviso**.

Publicar o app não publica os registros dela: eles ficam somente no aparelho.

Use sempre o mesmo endereço. Os dados pertencem ao endereço: se ele mudar, faça backup antes e restaure no novo.

Para atualizar o app, envie os arquivos novos e aumente o número de versão em `CACHE` no `sw.js`.

## Atualizar quem já usa a versão 1

Publique os arquivos novos **no mesmo endereço**. Os dados ficam no aparelho, ligados ao endereço, e a versão 2.0 usa o mesmo local de armazenamento: campos novos são acrescentados e o que já existia é mantido. Antes de publicar, peça um backup em Perfil. Depois da atualização, o app mostra um aviso com o botão de backup. Se o app antigo continuar aparecendo, feche e abra de novo com internet.

Um backup feito na versão 2.0 não deve ser restaurado na versão 1.

## Novidades da versão 2.0

- **Painel:** atividade atual, próxima e posteriores, relógio, relógio de 24 horas, contagem regressiva, conflitos de horário, preparo e deslocamento.
- **Preciso de ajuda agora:** 8 situações com passos curtos e ações diretas.
- **Recuperar o foco:** registro de distração, ponto de parada, tarefas pausadas, sessões personalizadas e tela calma.
- **Planejamento:** versões completa, reduzida e essencial; proposta com o que é mantido, adiado e removido; modelos de dias úteis, fins de semana e férias; aprovação da rotina de amanhã; cadastro por voz ou frase.
- **Rotinas guiadas:** 8 sequências editáveis, uma etapa por vez.
- **Faculdade:** calendário por disciplina, notas, plano de estudo, leitura de texto de PDF, IA com autorização, mapas mentais, cartões, questionários, revisões, sala de aula, dúvidas e ensaio de apresentações.
- **Trabalho:** fila, aguardando retorno, recorrentes, checklists reutilizáveis, interrupções e “Onde eu parei?”.
- **Conversas:** preparação de reuniões, conversas, mensagens e roteiros.
- **Sugestões:** regras no aparelho, desligadas até ela autorizar cada tipo de registro.
- **Jardim:** flores, cores, céu e decorações; nada é perdido.
- **Conforto sensorial:** cores, letras, quantidade de informação, sons, vibração, animações, frequência de avisos, silêncio, contraste e temas.

## Meu diário

Em Atividades > Meu diário há três cadernos separados: pensamentos, coisas que aprendi e coisas que superei. Eles têm rascunho automático, busca, favoritas e exportação em PDF por caderno. Não entram nos relatórios. Cada anotação aceita até 6 imagens: o app guarda uma cópia reduzida (JPEG, até 1600 px; animações ficam paradas e fundo transparente fica branco). As imagens entram no PDF do caderno e no backup, que não tem senha.

## Notificações: limitações

| Situação | PWA (versão atual) | APK com Capacitor |
|---|---|---|
| App aberto | Funciona | Funciona |
| App em segundo plano | Pode atrasar ou falhar | Agendado no Android |
| App fechado | Não há garantia; considere que não chega | Agendado no Android, para os próximos 7 dias (máximo de 200 avisos) |

Mesmo no APK, a economia de bateria de alguns aparelhos pode atrasar avisos. Abra o app ao menos uma vez por semana para renovar a agenda. Para o que não pode falhar, use também o alarme do celular.

## Gerar o APK (para quem desenvolve)

O projeto está preparado, mas **o APK não foi gerado nem testado em aparelho**.
Requer Node.js, Android Studio e o SDK do Android.

    npm install
    npm run apk:copiar
    npx cap add android
    npx cap sync
    npx cap open android

No Android Studio: Build > Build APK(s). O código já usa o plugin LocalNotifications quando ele existe.
Ajuste os ícones no Android Studio (New > Image Asset). No APK, teste em especial backup, exportação de PDF e .ics, importação de arquivos e voz: o WebView do Android pode exigir os plugins Filesystem e Share para salvar arquivos, e um plugin próprio para voz.

Outra opção, depois de publicar a PWA, é o PWABuilder (pwabuilder.com), que empacota o site como app Android. Nesse caso os avisos continuam com as limitações da PWA.

## Dados e privacidade

- Salvamento automático no aparelho (localStorage; PDFs em IndexedDB). Não há servidor, conta, anúncios nem rastreamento.
- Limpar os dados do navegador ou desinstalar pode apagar tudo. **Faça backup com frequência.**
- PIN opcional: criptografa os registros (AES-GCM, chave derivada por PBKDF2). PDFs, imagens do diário e arquivos de backup não são criptografados. PIN esquecido não tem recuperação. Um PIN curto protege contra curiosos, mas não contra um ataque dedicado: uma senha longa é mais segura.

## O que esta versão não faz

- **Sincronização automática entre aparelhos:** não há. Use backup e restauração.
- **Google Calendar:** não há acesso à conta nem sincronização. Há link para criar um compromisso por vez na Agenda (envia título e horário ao Google) e arquivos .ics. A importação aceita eventos únicos e repetições diárias ou semanais simples; ficam de fora eventos de dia inteiro, mensais, anuais, com intervalo ou com número fixo de repetições. Horários com fuso nomeado são lidos como hora local. Exportar e importar de novo pode duplicar eventos no Google: use uma agenda separada.
- **IA no app instalado:** não há. A IA integrada só funciona na versão publicada dentro do Claude, usa a conta de quem está vendo e pede autorização a cada envio. No app instalado há o botão para copiar o pedido. Para integrar IA no app instalado seria preciso um servidor próprio que guarde a chave da API.
- **PDF:** extrai texto de até 30 páginas por vez, no aparelho, com a biblioteca pdf.js (licença Apache 2.0, em `vendor/`). Não lê imagem digitalizada (sem OCR) nem arquivo com senha.
- **Sugestões:** não são IA; são contagens e regras simples.
- **Voz:** depende do navegador e pode usar a internet. O ditado do teclado é uma alternativa.

O Meu Ritmo é uma ferramenta de organização e acessibilidade. Não faz diagnósticos nem substitui acompanhamento profissional.
