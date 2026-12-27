// Jahresplan: [Thema, Themenbereich de, tr, Grammatik]
// Themenbereiche: Lehrplan der Mittelschule, Lebende Fremdsprache (didaktische Grundsätze).
// Grammatik je Klasse: Kernstoff Englisch Unterstufe (BORG Wiener Neustadt) und Grammatikübersicht zur Reihe MORE! 1–4.
Object.entries({
1: [
  ['Hello, this is me', 'Familie und Freunde', 'Aile ve arkadaşlar', 'to be, a / an, personal pronouns'],
  ['My school day', 'Schule, Tagesablauf', 'Okul, günlük yaşam', 'present simple'],
  ['Family and friends', 'Familie und Freunde', 'Aile ve arkadaşlar', 'have got, possessives'],
  ['My home', 'Wohnen und Umgebung', 'Ev ve çevre', 'there is / there are, prepositions of place'],
  ['Food and shopping', 'Essen und Trinken, Umgang mit Geld', 'Yiyecek ve içecek, parayla alışveriş', 'plurals, numbers, questions'],
  ['Clothes and colours', 'Kleidung', 'Giyim', 'present continuous'],
  ['Hobbies and animals', 'Hobbys und Interessen', 'Hobiler ve ilgi alanları', 'can / can’t, present simple or continuous'],
  ['Birthdays and festivals', 'Feste und Feiern, Jahresablauf', 'Bayramlar ve kutlamalar, yılın akışı', 'dates, prepositions of time']],
2: [
  ['Holiday stories', 'Erlebnisse', 'Yaşananlar', 'past simple: was / were, regular verbs'],
  ['A weekend in London', 'Erlebnisse, Kultur', 'Yaşananlar, kültür', 'past simple: irregular verbs, questions, negatives'],
  ['In town', 'Wohnen und Umgebung', 'Ev ve çevre', 'this / that / these / those, giving directions'],
  ['Eating out', 'Essen und Trinken, Umgang mit Geld', 'Yiyecek ve içecek, para kullanımı', 'ordering politely, -ing form'],
  ['Feeling ill', 'Körper und Gesundheit', 'Vücut ve sağlık', 'should, must, have to'],
  ['Records and sports', 'Hobbys und Interessen', 'Hobiler ve ilgi alanları', 'comparison of adjectives'],
  ['Plans and parties', 'Feste und Feiern', 'Bayramlar ve kutlamalar', 'going to, will'],
  ['Have you ever …?', 'Erlebnisse und Fantasiewelt', 'Yaşananlar ve hayal dünyası', 'present perfect (introduction)']],
3: [
  ['Growing up', 'Kindheit und Erwachsenwerden', 'Çocukluk ve büyümek', 'past continuous and past simple'],
  ['Adventure and sport', 'Erlebnisse, Hobbys', 'Yaşananlar, hobiler', 'present perfect or past simple'],
  ['Feelings and friendship', 'Gedanken und Gefühle', 'Düşünceler ve duygular', 'adverbs, modal verbs'],
  ['Media and me', 'Medien', 'Medya', 'question tags, linking words'],
  ['Inventions', 'Umwelt und Gesellschaft', 'Çevre ve toplum', 'passive'],
  ['Our planet', 'Umwelt und Gesellschaft', 'Çevre ve toplum', 'if-clauses type 1'],
  ['What would you do?', 'Gedanken und Gefühle', 'Düşünceler ve duygular', 'if-clauses type 2'],
  ['Heroes and stories', 'Kultur, Literatur', 'Kültür, edebiyat', 'relative clauses']],
4: [
  ['Looking back', 'Kindheit und Erwachsenwerden', 'Çocukluk ve büyümek', 'used to, past perfect'],
  ['My future job', 'Schule und Arbeitswelt', 'Okul ve iş hayatı', 'reported speech'],
  ['Travel and tourism', 'Kultur, Umgebung', 'Kültür, çevre', 'indirect questions, quantifiers'],
  ['A sustainable world', 'Umwelt und Gesellschaft', 'Çevre ve toplum', 'passive (revision), so / such'],
  ['News and media', 'Medien', 'Medya', 'reported questions, reported requests'],
  ['Living together', 'Gedanken und Gefühle, Gesellschaft', 'Düşünceler ve duygular, toplum', 'reflexive pronouns'],
  ['Missed chances', 'Erlebnisse und Fantasiewelt', 'Yaşananlar ve hayal dünyası', 'if-clauses type 3'],
  ['Books and films', 'Kultur, Literatur', 'Kültür, edebiyat', 'phrasal verbs, idioms, revision']]
}).forEach(([c, p]) => CONTENT[c].plan = p);
