/**
 * Guia Digital da Melhor Idade — registro de acessos
 *
 * Este código fica dentro de uma Planilha Google (Extensões > Apps Script).
 * Cada vez que alguém entra no site, uma linha nova é gravada na aba
 * "Acessos" com: data, horário e primeiro nome.
 *
 * Projeto de extensão — CST em Análise e Desenvolvimento de Sistemas (Uninter)
 */

const NOME_ABA = "Acessos";
const FUSO = "America/Sao_Paulo";

/** Recebe os registros enviados pelo site. */
function doPost(e) {
  const trava = LockService.getScriptLock();
  trava.waitLock(10000);
  try {
    const dados = JSON.parse(e.postData.contents || "{}");
    // Só registra a entrada no site (primeiro acesso ou retorno).
    if (!/^(Entrou|Voltou)/.test(String(dados.evento || ""))) {
      return ContentService.createTextOutput("ignorado");
    }
    const agora = new Date();
    const aba = obterAba_();

    aba.appendRow([
      Utilities.formatDate(agora, FUSO, "dd/MM/yyyy"),
      Utilities.formatDate(agora, FUSO, "HH:mm:ss"),
      limpar_(dados.nome, 40) || "(sem nome)"
    ]);

    return ContentService.createTextOutput("ok");
  } catch (erro) {
    return ContentService.createTextOutput("erro: " + erro);
  } finally {
    trava.releaseLock();
  }
}

/** Permite testar abrindo o link do App da Web no navegador. */
function doGet() {
  return ContentService.createTextOutput(
    "O registro do Guia Digital está funcionando. Os acessos aparecem na aba \"" + NOME_ABA + "\"."
  );
}

/** Cria a aba com cabeçalho na primeira vez. */
function obterAba_() {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  let aba = planilha.getSheetByName(NOME_ABA);
  if (!aba) {
    aba = planilha.insertSheet(NOME_ABA);
    aba.appendRow(["Data", "Horário", "Nome"]);
    aba.getRange(1, 1, 1, 3).setFontWeight("bold").setBackground("#0B4F8A").setFontColor("#FFFFFF");
    aba.setFrozenRows(1);
  }
  return aba;
}

/** Evita textos enormes ou fórmulas sendo gravadas na planilha. */
function limpar_(valor, max) {
  let texto = String(valor == null ? "" : valor).trim().slice(0, max);
  if (/^[=+\-@]/.test(texto)) texto = "'" + texto;
  return texto;
}

/** Rode esta função uma vez pelo editor para testar (grava uma linha de teste). */
function testarRegistro() {
  doPost({ postData: { contents: JSON.stringify({ nome: "Teste", evento: "Entrou no site (teste)" }) } });
}

/** Apaga as linhas de teste e as colunas antigas ("O que fez no site" e "Aparelho"). */
function ajustarPlanilha() {
  const aba = obterAba_();
  if (aba.getMaxColumns() >= 5 && aba.getRange(1, 4).getValue() === "O que fez no site") {
    aba.deleteColumns(4, 2);
  }
  const ultima = aba.getLastRow();
  if (ultima > 1) aba.deleteRows(2, ultima - 1);
}

/** Cria o Google Forms de opinião e liga as respostas a esta planilha. Rodar uma vez só. */
function criarFormulario() {
  const form = FormApp.create("Sua opinião sobre o Guia Digital");
  form.setDescription("Obrigada por usar o Guia Digital da Melhor Idade! São perguntas rápidas. Não pedimos telefone, CPF nem senha.");
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setConfirmationMessage("Muito obrigada pela sua opinião! 💙");

  form.addTextItem().setTitle("Qual é o seu primeiro nome?").setRequired(true);
  form.addMultipleChoiceItem().setTitle("Qual é a sua idade?")
    .setChoiceValues(["Menos de 60 (sou familiar e ajudei)", "60 a 64", "65 a 69", "70 a 79", "80 ou mais"]).setRequired(true);
  form.addMultipleChoiceItem().setTitle("Foi fácil usar o site?")
    .setChoiceValues(["😀 Muito fácil", "🙂 Fácil", "😐 Mais ou menos", "🙁 Difícil"]).setRequired(true);
  form.addCheckboxItem().setTitle("Qual parte mais ajudou você?").setHelpText("Pode marcar mais de uma.")
    .setChoiceValues(["Senhas e biometria", "Baixar o aplicativo do banco", "Jogo dos golpes", "Letras maiores", "Treino de Pix"]).setRequired(true);
  form.addMultipleChoiceItem().setTitle("Depois de usar o site, você se sente mais seguro(a) para usar o celular e o aplicativo do banco?")
    .setChoiceValues(["Sim, bem mais", "Um pouco mais", "Não mudou"]).setRequired(true);
  form.addParagraphTextItem().setTitle("Quer deixar um recado ou uma sugestão?");

  form.setDestination(FormApp.DestinationType.SPREADSHEET, SpreadsheetApp.getActiveSpreadsheet().getId());
  try { form.setPublished(true); } catch (e) { Logger.log("setPublished: " + e); }

  Logger.log("LINK_PARA_RESPONDER: " + form.getPublishedUrl());
  Logger.log("LINK_PARA_EDITAR: " + form.getEditUrl());
}
