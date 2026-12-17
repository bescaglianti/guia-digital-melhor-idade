# Guia Digital da Melhor Idade

Site educativo e acessível para apoiar pessoas idosas do bairro **Jardim Orquídeas, em Sumaré/SP**, no uso do smartphone e de aplicativos bancários com segurança.

Projeto desenvolvido na disciplina **Atividade Extensionista II: Tecnologia Aplicada à Inclusão Digital – Projeto**, do CST em Análise e Desenvolvimento de Sistemas (Uninter). Ele dá continuidade ao levantamento feito na Atividade Extensionista I (*Mapeamento das dificuldades de idosos no uso de smartphones e aplicativos bancários*).

**Objetivos de Desenvolvimento Sustentável:** ODS 4 (Educação de qualidade) e ODS 10 (Redução das desigualdades).

## Problema → solução

| Dificuldade levantada na AE I | Funcionalidade do site |
|---|---|
| Esquecimento de senhas e medo de bloqueio | Módulo 1: ativar a biometria no celular e no app do banco; como guardar a senha com segurança |
| Dificuldade para baixar e instalar aplicativos | Módulo 2: passo a passo na Play Store e na App Store, com dicas para reconhecer o app oficial |
| Medo de golpes virtuais | Módulo 3: jogo “É golpe ou não?” com 7 situações reais e orientações sobre o que fazer após um golpe |
| Dificuldade em ler textos e entender ícones | Módulo 4: aumentar fonte e brilho do celular; barra do site com A+/A−, alto contraste e leitura em voz alta |
| Falta de prática e insegurança | Módulo 5: simulador de Pix em modo treino, que ensina a conferir o nome do recebedor |

## Acessibilidade (Desenho Universal)

- Letra grande por padrão (22 px), ajustável pelos botões **A+ / A−**
- Modo de **alto contraste** (amarelo sobre preto)
- **Leitura em voz alta** da página (Web Speech API, voz em português)
- Botões grandes (mínimo de 64 px de altura) e um assunto por tela
- Instruções separadas para Android e iPhone
- Linguagem simples, sem termos técnicos
- Tolerância ao erro: quiz e Pix em modo treino, sem consequência real

## Tecnologias

- **HTML5, CSS3 e JavaScript puro** em um único arquivo (`index.html`), sem bibliotecas externas
- **GitHub Pages** para hospedagem gratuita
- **Google Apps Script + Planilhas Google** para registrar os acessos (primeiro nome, data e horário)
- **Google Forms** para coletar o feedback das pessoas usuárias

## Estrutura

```
index.html            → o site completo
apps-script/Codigo.gs → código que grava os acessos na planilha Google
```

## Como executar

1. Abra `index.html` em qualquer navegador (ou acesse o link do GitHub Pages).
2. Para gravar os acessos, configure o Apps Script e cole a URL dele em `CONFIG.URL_REGISTRO`, no começo do `<script>`.
3. Cole o link do Google Forms em `CONFIG.URL_FORMULARIO`.

## Privacidade (LGPD)

O site pede somente o **primeiro nome** e avisa a pessoa para que ele será usado. Não são coletados telefone, CPF, e-mail, senha ou dados bancários.

## Autoria

Beatriz Scaglianti de Souza — RU 1093081
