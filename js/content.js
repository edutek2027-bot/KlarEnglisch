// Lerninhalte. Zweisprachige Texte: [Deutsch, Türkçe]
// words: [englisch, de, tr, Beispielsatz] · Fragen: [Frage, Optionen, Index der Lösung, Erklärung]
const CONTENT = {
1: {
  level: 'A1', topic: 'My school day',
  words: [
    ['timetable', 'Stundenplan', 'ders programı', 'Look at the timetable: we have Maths at nine.'],
    ['subject', 'Schulfach', 'ders (okul dersi)', 'My favourite subject is Art.'],
    ['break', 'Pause', 'teneffüs', 'We play football in the break.'],
    ['homework', 'Hausübung', 'ev ödevi', 'I do my homework after lunch.'],
    ['pencil case', 'Federpennal', 'kalem kutusu', 'My ruler is in my pencil case.'],
    ['classmate', 'Mitschüler/in', 'sınıf arkadaşı', 'Ben is my new classmate.']],
  grammar: {
    title: 'Present simple',
    rule: ['Das present simple sagt, was man regelmäßig tut. Bei he, she und it kommt ein -s dazu.', 'Present simple, düzenli yapılan şeyleri anlatır. He, she ve it ile fiile -s eklenir.'],
    table: [['I / you / we / they', 'I play. We play.'], ['he / she / it', 'She plays. He goes.'], ['Nein-Satz|Olumsuz', "I don't play. She doesn't play."], ['Frage|Soru', 'Do you play? Does she play?']],
    q: [
      ['Lena ___ to school by bus.', ['go', 'goes', 'going'], 1, ['Lena = she. Go wird zu goes.', 'Lena = she. Go, goes olur.']],
      ['We ___ English on Monday.', ['have', 'has', 'having'], 0, ['Bei we bleibt das Verb ohne -s: we have.', 'We ile fiil ek almaz: we have.']],
      ['He ___ like Maths.', ["don't", "doesn't", "isn't"], 1, ['Bei he heißt die Verneinung doesn’t, danach steht das Verb ohne -s.', 'He ile olumsuzluk doesn’t olur; ardından fiil -s almaz.']],
      ['___ your brother play the guitar?', ['Do', 'Is', 'Does'], 2, ['Your brother = he. Die Frage beginnt mit Does.', 'Your brother = he. Soru Does ile başlar.']],
      ['My friends ___ in the break.', ['talk', 'talks', 'talking'], 0, ['My friends = they. Kein -s.', 'My friends = they. -s eklenmez.']]]},
  listening: {
    title: 'The new classmate',
    lines: [['Mia', 'Hi! Are you new here?'], ['Tom', 'Yes, I am. My name is Tom. I come from Leeds.'], ['Mia', "I'm Mia. We have Science now, in room twelve."], ['Tom', 'Oh good, I love Science! When is lunch?'], ['Mia', "At half past twelve. Do you want to sit with me?"], ['Tom', 'Yes, please!']],
    q: [
      ['Where does Tom come from?', ['London', 'Leeds', 'Linz'], 1, ['Tom sagt: „I come from Leeds.“', 'Tom diyor ki: “I come from Leeds.”']],
      ['Which room is the Science lesson in?', ['Room 2', 'Room 20', 'Room 12'], 2, ['Twelve ist 12. Twenty wäre 20.', 'Twelve 12 demektir. 20 ise twenty.']],
      ['When is lunch?', ['12:30', '11:30', '1:30'], 0, ['Half past twelve = 12:30. Achtung: nicht „halb zwölf“!', 'Half past twelve = 12:30, yani yarım.']]]},
  reading: {
    title: "Emily's day",
    text: 'My name is Emily and I am eleven years old. I get up at seven o’clock and have {toast|Toast|kızarmış ekmek} for breakfast. I wear a {uniform|Schuluniform|okul forması}: a blue jumper and a grey skirt.\nSchool {starts|beginnt|başlar} at ten to nine. My best friend Amir and I always {walk|gehen zu Fuß|yürümek} together. On Wednesdays I stay at school for the {drama club|Theatergruppe|tiyatro kulübü}. I am a pirate in our new play!',
    q: [
      ['How does Emily go to school?', ['By bus', 'By car', 'On foot'], 2, ['„Amir and I always walk together.“ Walk = on foot.', '“Amir and I always walk together.” Walk = on foot.']],
      ['What time does school start?', ['8:50', '9:10', '7:00'], 0, ['Ten to nine = zehn vor neun, also 8:50.', 'Ten to nine = dokuza on var, yani 8:50.']],
      ['What does Emily do on Wednesdays?', ['She plays football.', 'She goes to drama club.', 'She goes home early.'], 1, ['Am Mittwoch bleibt sie für den drama club in der Schule.', 'Çarşamba günü drama club için okulda kalır.']]]},
  writing: {
    title: 'About me', min: 40,
    task: ['Stell dich einer neuen Klasse vor.', 'Kendini yeni bir sınıfa tanıt.'],
    points: [['Wie heißt du und wie alt bist du?', 'Adın ne, kaç yaşındasın?'], ['Welche Fächer magst du, welche nicht?', 'Hangi dersleri seviyorsun, hangilerini sevmiyorsun?'], ['Was machst du nach der Schule?', 'Okuldan sonra ne yapıyorsun?']],
    help: ['My name is', 'My favourite subject is', "I don't like", 'After school I'],
    model: "Hello! My name is Selin and I am ten years old. I live in Graz with my mum and my brother. My favourite subject is Art because I love colours. I don't like Maths, but my teacher is nice. After school I do my homework and then I play basketball."},
  can: [['Ich kann mich vorstellen.', 'Kendimi tanıtabilirim.'], ['Ich kann über meinen Schultag erzählen.', 'Okul günümü anlatabilirim.'], ['Ich kann die Uhrzeit verstehen und sagen.', 'Saati anlayıp söyleyebilirim.'], ['Ich kann einfache Fragen stellen.', 'Basit sorular sorabilirim.']],
  plan: [['Hello and welcome', 'to be, a / an'], ['My school day', 'present simple'], ['Family and friends', "have got, 's"], ['My home', 'there is / there are, prepositions'], ['Food and shopping', 'some / any, how much / how many'], ['Animals', 'can / can’t, plurals'], ['Free time', 'present continuous'], ['Seasons and holidays', 'dates, simple past: was / were']]
},
2: {
  level: 'A1 – A2', topic: 'A weekend in London',
  words: [
    ['ticket', 'Fahrkarte', 'bilet', 'We bought a ticket for the Tube.'],
    ['journey', 'Reise, Fahrt', 'yolculuk', 'The journey took two hours.'],
    ['bridge', 'Brücke', 'köprü', 'We walked across the bridge.'],
    ['sight', 'Sehenswürdigkeit', 'gezilecek yer', 'The Tower is a famous sight.'],
    ['crowded', 'überfüllt', 'kalabalık', 'The bus was very crowded.'],
    ['souvenir', 'Andenken', 'hediyelik eşya', 'I bought a souvenir for my gran.']],
  grammar: {
    title: 'Past simple',
    rule: ['Das past simple erzählt, was vorbei ist: yesterday, last week, in 2024. Viele Verben sind unregelmäßig und müssen gelernt werden.', 'Past simple, bitmiş olayları anlatır: yesterday, last week, in 2024. Birçok fiil düzensizdir ve ezberlenmelidir.'],
    table: [['Regelmäßig|Düzenli', 'walk → walked'], ['Unregelmäßig|Düzensiz', 'go → went, see → saw, buy → bought'], ['Nein-Satz|Olumsuz', "I didn't go."], ['Frage|Soru', 'Did you go?']],
    q: [
      ['Last summer we ___ to London.', ['go', 'went', 'gone'], 1, ['Last summer ist vorbei. Go wird zu went.', 'Last summer geçmiştir. Go, went olur.']],
      ["I didn't ___ the King's Guard.", ['see', 'saw', 'seen'], 0, ['Nach didn’t steht immer die Grundform: see.', 'Didn’t’ten sonra fiil yalın kalır: see.']],
      ['___ you buy a souvenir?', ['Do', 'Were', 'Did'], 2, ['Die Frage in der Vergangenheit: Did + Grundform.', 'Geçmiş zamanda soru: Did + yalın fiil.']],
      ['The bus ___ very crowded yesterday.', ['is', 'was', 'were'], 1, ['The bus = it. In der Vergangenheit: it was.', 'The bus = it. Geçmişte: it was.']],
      ['She ___ across the bridge.', ['walked', 'walkd', 'did walked'], 0, ['Regelmäßiges Verb: walk + ed.', 'Düzenli fiil: walk + ed.']]]},
  listening: {
    title: 'How was your weekend?',
    lines: [['Jack', 'Hey Ella, how was your weekend in London?'], ['Ella', 'It was great! We went by train on Saturday morning.'], ['Jack', 'Did you see Tower Bridge?'], ['Ella', 'Yes, but we didn’t go on the London Eye. It was too expensive.'], ['Jack', 'What did you like best?'], ['Ella', 'The Natural History Museum. The dinosaurs were amazing!']],
    q: [
      ['How did Ella go to London?', ['By train', 'By car', 'By plane'], 0, ['„We went by train.“', '“We went by train.”']],
      ['Why didn’t they go on the London Eye?', ['It was closed.', 'It rained.', 'It cost too much.'], 2, ['Too expensive = zu teuer = it cost too much.', 'Too expensive = çok pahalı = it cost too much.']],
      ['What did Ella like best?', ['The bridge', 'The museum', 'The train'], 1, ['Am besten gefiel ihr das Natural History Museum.', 'En çok Natural History Museum’u beğendi.']]]},
  reading: {
    title: 'Lost on the Tube',
    text: 'Last Saturday Noah visited London with his class. In the afternoon they took the Tube. The {platform|Bahnsteig|peron} was full of people. Noah stopped to look at a {poster|Plakat|afiş}, and suddenly his class was {gone|weg|gitmiş}!\nNoah was {scared|verängstigt|korkmuş}, but he stayed calm. He talked to a woman in a blue uniform. She called his teacher, and ten minutes later the class came back. “Next time,” Mr Hill said, “look at posters on the internet!”',
    q: [
      ['Why did Noah lose his class?', ['He took the wrong train.', 'He looked at a poster.', 'He bought a ticket.'], 1, ['„Noah stopped to look at a poster.“', '“Noah stopped to look at a poster.”']],
      ['Who helped Noah?', ['A woman who worked there', 'Another pupil', 'A policeman'], 0, ['Die Frau in blauer Uniform rief den Lehrer an.', 'Mavi üniformalı kadın öğretmeni aradı.']],
      ['How long did Noah wait?', ['Two minutes', 'An hour', 'Ten minutes'], 2, ['„Ten minutes later the class came back.“', '“Ten minutes later the class came back.”']]]},
  writing: {
    title: 'A postcard', min: 60,
    task: ['Schreib einer Freundin oder einem Freund eine Postkarte über einen Ausflug.', 'Bir arkadaşına, yaptığın bir gezi hakkında kartpostal yaz.'],
    points: [['Wo warst du und mit wem?', 'Neredeydin ve kiminleydin?'], ['Was hast du gesehen und gemacht?', 'Neler gördün, neler yaptın?'], ['Was war lustig oder schlecht?', 'Ne komikti ya da kötüydü?']],
    help: ['Dear Sam,', 'Last weekend we went to', 'First we', 'Then we', 'The best thing was', 'See you soon,'],
    model: "Dear Sam,\nLast weekend we went to Salzburg with my aunt. First we walked up to the castle. The view was fantastic! Then we ate some ice cream near the river, but a bird took my brother's cone. We laughed so much! The weather was bad on Sunday, so we visited a museum. The best thing was the train ride home because we played cards.\nSee you soon,\nEmre"},
  can: [['Ich kann erzählen, was ich am Wochenende gemacht habe.', 'Hafta sonu ne yaptığımı anlatabilirim.'], ['Ich kann nach dem Weg fragen.', 'Yol sorabilirim.'], ['Ich kann eine Postkarte schreiben.', 'Kartpostal yazabilirim.'], ['Ich kann eine kurze Geschichte verstehen.', 'Kısa bir hikâyeyi anlayabilirim.']],
  plan: [['Back to school', 'present simple / continuous'], ['A weekend in London', 'past simple'], ['In town', 'directions, prepositions'], ['Feeling ill', 'should / shouldn’t'], ['Sports and records', 'comparison of adjectives'], ['Plans and parties', 'going to'], ['Wild animals', 'adverbs of manner'], ['Stories and mysteries', 'past simple, linking words']]
},
3: {
  level: 'A2', topic: 'Adventure and sport',
  words: [
    ['climb', 'klettern', 'tırmanmak', 'Have you ever climbed a mountain?'],
    ['injury', 'Verletzung', 'yaralanma', 'She stopped because of a knee injury.'],
    ['equipment', 'Ausrüstung', 'ekipman', 'You need good equipment for diving.'],
    ['brave', 'mutig', 'cesur', 'It was brave to ask for help.'],
    ['competition', 'Wettbewerb', 'yarışma', 'Our team won the competition.'],
    ['give up', 'aufgeben', 'pes etmek', "Don't give up, you're nearly there!"]],
  grammar: {
    title: 'Present perfect',
    rule: ['Have / has + 3. Form. Es verbindet Vergangenheit und Jetzt: Erfahrungen (ever, never), gerade Passiertes (just) und Dauer (for, since). Mit einer genauen Zeit wie yesterday steht past simple.', 'Have / has + fiilin 3. hâli. Geçmişi şimdiye bağlar: deneyimler (ever, never), az önce olanlar (just) ve süre (for, since). Yesterday gibi kesin zamanla past simple kullanılır.'],
    table: [['Erfahrung|Deneyim', 'I have never tried it.'], ['Gerade eben|Az önce', 'She has just arrived.'], ['for + Dauer|for + süre', 'for two years'], ['since + Beginn|since + başlangıç', 'since 2024']],
    q: [
      ['Have you ever ___ a horse?', ['ride', 'rode', 'ridden'], 2, ['Nach have steht die 3. Form: ride, rode, ridden.', 'Have’den sonra 3. hâl gelir: ride, rode, ridden.']],
      ['I have played tennis ___ three years.', ['for', 'since', 'ago'], 0, ['Three years ist eine Dauer: for.', 'Three years bir süredir: for.']],
      ['We ___ the match yesterday.', ['have won', 'won', 'has won'], 1, ['Yesterday ist ein genauer Zeitpunkt: past simple.', 'Yesterday kesin bir zamandır: past simple.']],
      ['Amy ___ just finished the race.', ['have', 'is', 'has'], 2, ['Amy = she: has finished.', 'Amy = she: has finished.']],
      ['He has lived here ___ 2023.', ['since', 'for', 'in'], 0, ['2023 ist der Beginn: since.', '2023 başlangıç noktasıdır: since.']]]},
  listening: {
    title: 'An interview with a climber',
    lines: [['Host', 'Welcome, Zoe! You are fifteen and you have already climbed in four countries. When did you start?'], ['Zoe', 'I started when I was eight. My uncle took me to a climbing hall.'], ['Host', 'Have you ever had an accident?'], ['Zoe', 'I broke my arm two years ago. I couldn’t train for three months.'], ['Host', 'Did you think about giving up?'], ['Zoe', 'Never. But now I always check my equipment twice.']],
    q: [
      ['Who introduced Zoe to climbing?', ['Her uncle', 'Her teacher', 'Her father'], 0, ['„My uncle took me to a climbing hall.“', '“My uncle took me to a climbing hall.”']],
      ['How long was her break from training?', ['Two years', 'Three months', 'Four months'], 1, ['Der Unfall war vor zwei Jahren, die Pause dauerte drei Monate.', 'Kaza iki yıl önceydi, ara üç ay sürdü.']],
      ['What does she do differently now?', ['She climbs alone.', 'She trains less.', 'She checks her equipment twice.'], 2, ['„Now I always check my equipment twice.“', '“Now I always check my equipment twice.”']]]},
  reading: {
    title: 'The slowest runner',
    text: 'When Daniel, 13, joined the running club, he was the slowest in the group. “I came last in every race,” he {remembers|erinnert sich|hatırlıyor}. Some boys laughed at him, and he {almost|fast|neredeyse} gave up.\nThen his {coach|Trainerin|antrenör} gave him some advice: “Don’t run against them. Run against your own time.” Daniel wrote down his times in a notebook. In six months he {improved|verbesserte sich|gelişti} by four minutes over five kilometres. He still hasn’t won a race, but he doesn’t mind. Last week a new girl joined the club, and Daniel has offered to train with her.',
    q: [
      ['What was the coach’s advice?', ['Try another sport', 'Compare yourself with yourself', 'Run with faster people'], 1, ['„Run against your own time“: sich mit sich selbst vergleichen.', '“Run against your own time”: kendini kendinle karşılaştır.']],
      ['Which sentence is true?', ['Daniel has won a race.', 'Daniel left the club.', 'Daniel has become faster.'], 2, ['Er wurde vier Minuten schneller, hat aber noch nie gewonnen.', 'Dört dakika hızlandı ama henüz hiç kazanmadı.']],
      ['What does the ending show about Daniel?', ['He is helpful.', 'He is bored.', 'He is jealous.'], 0, ['Er bietet der Neuen an, mit ihr zu trainieren.', 'Yeni gelen kıza birlikte çalışmayı teklif ediyor.']]]},
  writing: {
    title: 'A blog post', min: 90,
    task: ['Schreib einen Blogeintrag: „Something I have never done before“.', 'Bir blog yazısı yaz: “Something I have never done before”.'],
    points: [['Was hast du zum ersten Mal ausprobiert?', 'İlk kez neyi denedin?'], ['Wie hast du dich davor und danach gefühlt?', 'Öncesinde ve sonrasında ne hissettin?'], ['Würdest du es weiterempfehlen? Warum?', 'Başkalarına önerir misin? Neden?']],
    help: ['I have always wanted to', 'At first I was nervous because', 'However,', 'In the end', 'If you get the chance,'],
    model: "Have you ever been in a kayak? I hadn't, until last Saturday! I have always wanted to try it, so my cousin took me to a lake near Villach.\nAt first I was nervous because the water was very cold. The teacher showed us how to hold the paddle and how to turn. However, after five minutes I fell in! Everybody laughed, and I laughed too.\nIn the end I paddled across the whole lake. My arms hurt, but I felt really proud. If you get the chance, try it. You don't need to be strong, but you should bring dry clothes!"},
  can: [['Ich kann über Erfahrungen sprechen.', 'Deneyimlerim hakkında konuşabilirim.'], ['Ich kann ein kurzes Interview verstehen.', 'Kısa bir röportajı anlayabilirim.'], ['Ich kann meine Meinung begründen.', 'Fikrimi gerekçelendirebilirim.'], ['Ich kann einen Blogeintrag schreiben.', 'Blog yazısı yazabilirim.']],
  plan: [['Teen life', 'present tenses, adverbs of frequency'], ['Adventure and sport', 'present perfect'], ['Media and me', 'present perfect / past simple'], ['Food around the world', 'countable / uncountable, passive (intro)'], ['Our planet', 'will, if-clauses type 1'], ['Accidents and heroes', 'past continuous'], ['The USA', 'relative clauses'], ['Rules and rights', 'must, have to, be allowed to']]
},
4: {
  level: 'A2 – B1', topic: 'My future job',
  words: [
    ['apprenticeship', 'Lehre', 'çıraklık eğitimi', 'She did an apprenticeship as an electrician.'],
    ['application', 'Bewerbung', 'iş başvurusu', 'Send your application by Friday.'],
    ['skill', 'Fähigkeit', 'beceri', 'Listening is an important skill.'],
    ['reliable', 'zuverlässig', 'güvenilir', 'We need someone who is reliable.'],
    ['salary', 'Gehalt', 'maaş', 'The salary is paid every month.'],
    ['experience', 'Erfahrung', 'deneyim', 'Do you have any work experience?']],
  grammar: {
    title: 'If-clauses, type 1 and 2',
    rule: ['Type 1 ist möglich und realistisch, type 2 ist vorgestellt oder unwahrscheinlich. Im if-Teil steht nie will oder would.', 'Type 1 mümkün ve gerçekçi, type 2 ise hayalî ya da düşük olasılıklıdır. If bölümünde will ya da would kullanılmaz.'],
    table: [['Type 1', 'If I work hard, I will pass.'], ['Type 2', 'If I had more time, I would help you.'], ['Rat|Öğüt', 'If I were you, I would ask.']],
    q: [
      ['If you ___ on time, you will get the job.', ['will be', 'are', 'were'], 1, ['Type 1: im if-Teil steht present simple.', 'Type 1: if bölümünde present simple kullanılır.']],
      ['If I were rich, I ___ a school.', ['would build', 'will build', 'built'], 0, ['Type 2: if + past, dann would + Grundform.', 'Type 2: if + past, ardından would + yalın fiil.']],
      ['If I ___ you, I would call them.', ['am', 'would be', 'were'], 2, ['Fester Ausdruck für Ratschläge: If I were you.', 'Öğüt verirken kalıp: If I were you.']],
      ['She will be angry if we ___ late.', ['will be', 'are', 'would be'], 1, ['Das if steht hier hinten, trotzdem kein will im if-Teil.', 'If sonda olsa da if bölümünde will olmaz.']],
      ['What would you do if you ___ your job?', ['lost', 'lose', 'would lose'], 0, ['Would im Hauptsatz verlangt past simple im if-Teil.', 'Ana cümlede would varsa if bölümünde past simple gelir.']]]},
  listening: {
    title: 'The job interview',
    lines: [['Ms Grant', 'Good morning, Leon. Why would you like to do your work experience at our animal clinic?'], ['Leon', 'I have looked after my neighbours’ dogs since I was eleven, and I enjoy it a lot.'], ['Ms Grant', 'The work isn’t always nice. You would mostly clean cages in the first week.'], ['Leon', 'That’s fine. I don’t mind cleaning if I can learn something.'], ['Ms Grant', 'Good. We start at half past seven. Is that a problem?'], ['Leon', 'No, if I take the first bus, I will be here at quarter past seven.']],
    q: [
      ['What experience does Leon have?', ['He has worked in a clinic.', 'He has his own dog.', 'He has looked after dogs.'], 2, ['Er kümmert sich um die Hunde der Nachbarn, nicht um einen eigenen.', 'Kendi köpeğine değil, komşularının köpeklerine bakıyor.']],
      ['What would he do in the first week?', ['Mostly clean', 'Help the vet', 'Answer the phone'], 0, ['„You would mostly clean cages.“', '“You would mostly clean cages.”']],
      ['When would Leon arrive?', ['At 7:30', 'At 7:15', 'At 7:45'], 1, ['Quarter past seven = 7:15. Um 7:30 beginnt die Arbeit.', 'Quarter past seven = 7:15. İş 7:30’da başlıyor.']]]},
  reading: {
    title: 'School or work at fifteen?',
    text: 'Sara and Finn have been friends since primary school, but next autumn their ways will {part|sich trennen|ayrılmak}. Sara is starting an apprenticeship as a {carpenter|Tischlerin|marangoz}. “I learn best when I use my hands,” she explains. “And I will earn my own money.” Her parents were {worried|besorgt|endişeli} at first, because there are few girls in her workshop.\nFinn is going to a business college. He would like to run his own café one day. “If I started now, I would make too many {mistakes|Fehler|hata},” he says. {Although|obwohl|-e rağmen} they have chosen different paths, they agree on one thing: nobody should choose a job just because their friends do.',
    q: [
      ['Why did Sara choose an apprenticeship?', ['Her parents wanted it.', 'She prefers practical learning.', 'Her friends did it too.'], 1, ['„I learn best when I use my hands.“', '“I learn best when I use my hands.”']],
      ['Why does Finn go to college first?', ['He wants to be prepared.', 'He has no other plan.', 'He dislikes cafés.'], 0, ['Er glaubt, jetzt noch zu viele Fehler zu machen.', 'Şimdi başlarsa çok hata yapacağını düşünüyor.']],
      ['What do both of them think?', ['College is better.', 'Money matters most.', 'You should make your own choice.'], 2, ['Niemand soll einen Beruf nur wegen der Freunde wählen.', 'Kimse sırf arkadaşları yüzünden meslek seçmemeli.']]]},
  writing: {
    title: 'An application email', min: 120,
    task: ['Bewirb dich per E-Mail um eine Schnupperlehre.', 'E-posta ile kısa süreli bir iş deneyimi (Schnupperlehre) için başvur.'],
    points: [['Wer bist du und worum bewirbst du dich?', 'Kimsin ve neye başvuruyorsun?'], ['Welche Fähigkeiten und Erfahrungen hast du?', 'Hangi becerilerin ve deneyimlerin var?'], ['Warum passt der Betrieb zu dir?', 'Bu iş yeri neden sana uygun?'], ['Wann hast du Zeit?', 'Ne zaman uygunsun?']],
    help: ['Dear Sir or Madam,', 'I am writing to apply for', 'I have experience in', 'I would be grateful if', 'I look forward to hearing from you.', 'Yours faithfully,'],
    model: "Dear Sir or Madam,\nMy name is Elif Kaya and I am fourteen years old. I am writing to apply for a week of work experience at your bakery in April.\nI am in my last year at Mittelschule in Wels. I am reliable and friendly, and I enjoy working in a team. I have helped at our school café since September, so I have some experience in selling food. I also bake at home every weekend.\nI would like to work at your bakery because you make everything by hand. If I liked the job, I would apply for an apprenticeship next year.\nI am free from 12 to 16 April. I would be grateful if you could tell me what I should bring.\nI look forward to hearing from you.\nYours faithfully,\nElif Kaya"},
  can: [['Ich kann über Berufswünsche sprechen.', 'Meslek hedeflerim hakkında konuşabilirim.'], ['Ich kann eine formelle E-Mail schreiben.', 'Resmî bir e-posta yazabilirim.'], ['Ich kann ein Bewerbungsgespräch verstehen.', 'Bir iş görüşmesini anlayabilirim.'], ['Ich kann über Möglichkeiten und Träume sprechen.', 'Olasılıklar ve hayaller hakkında konuşabilirim.']],
  plan: [['Who I am', 'tense review'], ['My future job', 'if-clauses type 1 and 2'], ['Science and inventions', 'passive'], ['Living together', 'reported speech'], ['Travel and cultures', 'past perfect'], ['News and fake news', 'question tags, linking words'], ['Protecting nature', 'modal verbs, gerund / infinitive'], ['Ready for what’s next', 'exam practice, all skills']]
}};
