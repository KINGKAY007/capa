const SPREADSHEET_ID = "";
const SPREADSHEET_NAME = "Réponses Consultation Parents - Spring of Life COPA 2026-2028";
const RESPONSES_SHEET_NAME = "Réponses";
const CHOICES_SHEET_NAME = "Choix";

const FIELDS = [
  ["submitted_at", "Horodatage"],
  ["school", "Nom de l'école"],
  ["committee", "Comité"],
  ["q01_anciennete", "1. Depuis combien de temps votre famille est-elle à Spring of Life ?"],
  ["q02_niveaux", "2. Votre ou vos enfants fréquentent principalement"],
  ["q03_foyer", "3. Réponse individuelle ou avis partagé au sein du foyer"],
  ["q04_points_forts", "4. Principaux points forts de Spring of Life"],
  ["q05_ameliorations", "5. Principaux domaines à améliorer"],
  ["q06_priorites", "6. Trois priorités pour les deux prochaines années"],
  ["q06_autre", "6. Autre priorité précisée"],
  ["q07_missions_copa", "7. Trois principales missions du COPA"],
  ["q08_sujets_consultation", "8. Sujets pour lesquels le COPA devrait consulter davantage"],
  ["q09_communication_copa", "9. Évaluation de la communication COPA-parents"],
  ["q10_moyens_communication", "10. Moyens de communication préférés"],
  ["q10_autre", "10. Autre moyen de communication précisé"],
  ["q11_contribution", "11. Formes de contribution personnelle"],
  ["q11_autre", "11. Autre forme de contribution précisée"],
  ["q12_disponibilite", "12. Niveau de disponibilité"],
  ["q13_domaine_contribution", "13. Domaine de contribution à la communauté"],
  ["q14_presenter_metier", "14. Disposition à présenter son métier ou parcours aux élèves"],
  ["q15_atelier_parents", "15. Disposition à participer à un atelier pour les parents"],
  ["q16_sujet_atelier", "16. Sujet d'intervention possible"],
  ["q17_activites_liens", "17. Activités pour renforcer les liens entre parents"],
  ["q18_comite_consultatif", "18. Avis sur la création d'un Comité consultatif des parents"],
  ["q19_candidature_comite", "19. Intérêt pour candidater au Comité consultatif"],
  ["q20_priorite_unique", "20. Priorité unique pour le COPA sur deux ans"],
  ["q21_initiative_2028", "21. Initiative COPA marquante d'ici fin 2028"],
  ["q22_preoccupation", "22. Préoccupation importante non abordée"],
  ["q23_recontact", "23. Accord pour être recontacté par le COPA"],
  ["contact_nom", "Nom"],
  ["contact_telephone", "Téléphone"],
  ["contact_email", "E-mail"],
  ["contact_expertise", "Domaine d'expertise"],
  ["whatsapp_telephone", "Numéro de téléphone WhatsApp obligatoire"],
];

const CHOICES = [
  ["Votre profil", "1. Ancienneté", "Première année"],
  ["Votre profil", "1. Ancienneté", "2 à 3 ans"],
  ["Votre profil", "1. Ancienneté", "4 à 5 ans"],
  ["Votre profil", "1. Ancienneté", "Plus de 5 ans"],
  ["Votre profil", "2. Niveau", "Maternelle"],
  ["Votre profil", "2. Niveau", "Primaire"],
  ["Votre profil", "2. Niveau", "Secondaire"],
  ["Votre profil", "2. Niveau", "Plusieurs niveaux"],
  ["Votre profil", "3. Foyer", "À titre individuel"],
  ["Votre profil", "3. Foyer", "Avis partagé au sein du foyer"],
  ["Vie scolaire", "6. Priorités", "Qualité des apprentissages"],
  ["Vie scolaire", "6. Priorités", "Discipline et comportement"],
  ["Vie scolaire", "6. Priorités", "Bien-être des élèves"],
  ["Vie scolaire", "6. Priorités", "Sécurité"],
  ["Vie scolaire", "6. Priorités", "Hygiène"],
  ["Vie scolaire", "6. Priorités", "Infrastructures"],
  ["Vie scolaire", "6. Priorités", "Activités sportives"],
  ["Vie scolaire", "6. Priorités", "Activités culturelles et artistiques"],
  ["Vie scolaire", "6. Priorités", "Orientation scolaire et professionnelle"],
  ["Vie scolaire", "6. Priorités", "Usage du téléphone et des technologies"],
  ["Vie scolaire", "6. Priorités", "Communication école-parents"],
  ["Vie scolaire", "6. Priorités", "Accompagnement des devoirs"],
  ["Vie scolaire", "6. Priorités", "Développement du leadership des élèves"],
  ["Vie scolaire", "6. Priorités", "Préparation à l'avenir"],
  ["Vie scolaire", "6. Priorités", "Solidarité entre familles"],
  ["Vie scolaire", "6. Priorités", "Vie communautaire"],
  ["Vie scolaire", "6. Priorités", "Autre"],
  ["COPA", "9. Communication", "Très satisfaisante"],
  ["COPA", "9. Communication", "Satisfaisante"],
  ["COPA", "9. Communication", "Moyenne"],
  ["COPA", "9. Communication", "Insuffisante"],
  ["COPA", "9. Communication", "Très insuffisante"],
  ["COPA", "10. Moyens", "WhatsApp"],
  ["COPA", "10. Moyens", "E-mail"],
  ["COPA", "10. Moyens", "Newsletter"],
  ["COPA", "10. Moyens", "Réunions en présentiel"],
  ["COPA", "10. Moyens", "Réunions en ligne"],
  ["COPA", "10. Moyens", "Site/plateforme de l'école"],
  ["COPA", "10. Moyens", "Autre"],
  ["Participation", "11. Contribution", "Participer à une consultation"],
  ["Participation", "11. Contribution", "Participer à un événement"],
  ["Participation", "11. Contribution", "Participer à une commission"],
  ["Participation", "11. Contribution", "Animer un atelier"],
  ["Participation", "11. Contribution", "Partager mon expertise professionnelle"],
  ["Participation", "11. Contribution", "Accompagner un projet"],
  ["Participation", "11. Contribution", "Être Parent Ressource"],
  ["Participation", "11. Contribution", "Participer au Comité consultatif"],
  ["Participation", "11. Contribution", "Participer à un programme de mentorat"],
  ["Participation", "11. Contribution", "Contribuer à une initiative de solidarité"],
  ["Participation", "11. Contribution", "Je ne suis pas disponible actuellement"],
  ["Participation", "11. Contribution", "Autre"],
  ["Participation", "12. Disponibilité", "Moins d'une heure par mois"],
  ["Participation", "12. Disponibilité", "1 à 2 heures par mois"],
  ["Participation", "12. Disponibilité", "Quelques heures par trimestre"],
  ["Participation", "12. Disponibilité", "Ponctuellement selon les projets"],
  ["Participation", "12. Disponibilité", "Je peux m'engager davantage sur un projet précis"],
  ["Expertises", "14. Présenter son métier", "Oui"],
  ["Expertises", "14. Présenter son métier", "Peut-être"],
  ["Expertises", "14. Présenter son métier", "Non"],
  ["Expertises", "15. Atelier parents", "Oui"],
  ["Expertises", "15. Atelier parents", "Peut-être"],
  ["Expertises", "15. Atelier parents", "Non"],
  ["Communauté", "18. Comité consultatif", "Très favorable"],
  ["Communauté", "18. Comité consultatif", "Favorable"],
  ["Communauté", "18. Comité consultatif", "Sans opinion"],
  ["Communauté", "18. Comité consultatif", "Peu favorable"],
  ["Communauté", "18. Comité consultatif", "Pas favorable"],
  ["Communauté", "19. Candidature", "Oui"],
  ["Communauté", "19. Candidature", "Peut-être"],
  ["Communauté", "19. Candidature", "Non"],
  ["Question finale", "23. Recontact", "Oui"],
  ["Question finale", "23. Recontact", "Non"],
];

function setup() {
  const spreadsheet = getSpreadsheet_();
  ensureWorkbook_(spreadsheet);
  Logger.log(spreadsheet.getUrl());
  return spreadsheet.getUrl();
}

function doGet() {
  const spreadsheet = getSpreadsheet_();
  ensureWorkbook_(spreadsheet);
  return json_({
    ok: true,
    spreadsheetId: spreadsheet.getId(),
    spreadsheetUrl: spreadsheet.getUrl(),
  });
}

function doPost(event) {
  const payload = parsePayload_(event);
  const submissions = Array.isArray(payload.submissions)
    ? payload.submissions
    : [payload.answers || payload];

  const spreadsheet = getSpreadsheet_();
  ensureWorkbook_(spreadsheet);
  const sheet = spreadsheet.getSheetByName(RESPONSES_SHEET_NAME);

  const rows = submissions.map((submission) => rowFromSubmission_(submission || {}));
  if (rows.length) {
    sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, FIELDS.length).setValues(rows);
  }

  return json_({
    ok: true,
    inserted: rows.length,
    spreadsheetId: spreadsheet.getId(),
    spreadsheetUrl: spreadsheet.getUrl(),
  });
}

function parsePayload_(event) {
  if (!event || !event.postData || !event.postData.contents) return {};
  try {
    return JSON.parse(event.postData.contents);
  } catch (error) {
    return {};
  }
}

function getSpreadsheet_() {
  if (SPREADSHEET_ID) {
    return SpreadsheetApp.openById(SPREADSHEET_ID);
  }

  const properties = PropertiesService.getScriptProperties();
  const existingId = properties.getProperty("SPREADSHEET_ID");
  if (existingId) {
    return SpreadsheetApp.openById(existingId);
  }

  const spreadsheet = SpreadsheetApp.create(SPREADSHEET_NAME);
  properties.setProperty("SPREADSHEET_ID", spreadsheet.getId());
  return spreadsheet;
}

function ensureWorkbook_(spreadsheet) {
  const responses = getOrCreateSheet_(spreadsheet, RESPONSES_SHEET_NAME);
  responses.getRange(1, 1, 1, FIELDS.length).setValues([FIELDS.map((field) => field[1])]);
  responses.setFrozenRows(1);
  responses.getRange(1, 1, 1, FIELDS.length)
    .setBackground("#16375b")
    .setFontColor("#ffffff")
    .setFontWeight("bold")
    .setWrap(true);
  responses.getRange(1, 1, Math.max(250, responses.getMaxRows()), FIELDS.length).setNumberFormat("@");
  responses.autoResizeColumns(1, FIELDS.length);

  const choices = getOrCreateSheet_(spreadsheet, CHOICES_SHEET_NAME);
  choices.clear();
  choices.getRange(1, 1, 1, 3).setValues([["Section", "Question", "Choix"]]);
  choices.getRange(2, 1, CHOICES.length, 3).setValues(CHOICES);
  choices.setFrozenRows(1);
  choices.getRange(1, 1, 1, 3)
    .setBackground("#2f8f6b")
    .setFontColor("#ffffff")
    .setFontWeight("bold");
  choices.autoResizeColumns(1, 3);

  const firstSheet = spreadsheet.getSheets()[0];
  if (
    firstSheet &&
    firstSheet.getLastRow() === 0 &&
    ![RESPONSES_SHEET_NAME, CHOICES_SHEET_NAME].includes(firstSheet.getName())
  ) {
    spreadsheet.deleteSheet(firstSheet);
  }
}

function getOrCreateSheet_(spreadsheet, name) {
  return spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);
}

function rowFromSubmission_(submission) {
  const normalized = Object.assign({}, submission);
  if (!normalized.submitted_at) {
    normalized.submitted_at = new Date().toISOString();
  }
  return FIELDS.map((field) => normalized[field[0]] || "");
}

function json_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
