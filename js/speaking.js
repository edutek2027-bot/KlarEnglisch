// Sprechen. turns: [Satz des Gegenübers, Hinweis de, Hinweis tr, Beispielantwort] · talk: zusammenhängend sprechen
Object.entries({
1: {title: 'Meeting a new friend', turns: [
    ["Hi! What's your name?", 'Sag deinen Namen und frag zurück.', 'Adını söyle ve sen de sor.', "Hi! I'm Lena. What's your name?"],
    ["I'm Oliver. How old are you?", 'Sag dein Alter.', 'Yaşını söyle.', "I'm eleven years old."],
    ["What's your favourite subject?", 'Nenne ein Fach und einen Grund.', 'Bir ders ve bir neden söyle.', "My favourite subject is Art because it's fun."],
    ['What do you do after school?', 'Nenne zwei Dinge.', 'İki şey söyle.', 'I do my homework and then I play football.'],
    ['Do you want to play with us?', 'Nimm die Einladung an.', 'Daveti kabul et.', "Yes, please! I'd love to."]],
  talk: ['Erzähl 30 Sekunden lang von deinem Schultag.', '30 saniye boyunca okul gününü anlat.', 'I get up at half past six. I go to school by bus. School starts at eight. In the break I talk to my friends. After lunch I do my homework.']},
2: {title: 'Asking the way', turns: [
    ['Hello, can I help you?', 'Sag, dass du dich verlaufen hast.', 'Kaybolduğunu söyle.', "Yes, please. I'm lost."],
    ['Where would you like to go?', 'Du willst zum Museum.', 'Müzeye gitmek istiyorsun.', "I'd like to go to the museum. How do I get there?"],
    ['Go straight on and turn left at the bridge.', 'Wiederhole den Weg zur Kontrolle.', 'Emin olmak için yolu tekrarla.', 'So I go straight on and then turn left at the bridge?'],
    ['Exactly. Did you come here by train?', 'Sag, wie du gekommen bist.', 'Nasıl geldiğini söyle.', 'No, I came by bus with my family.'],
    ['Well, have a nice day!', 'Bedanke und verabschiede dich.', 'Teşekkür et ve vedalaş.', 'Thank you very much for your help. Goodbye!']],
  talk: ['Erzähl 45 Sekunden lang, was du letztes Wochenende gemacht hast.', '45 saniye boyunca geçen hafta sonu ne yaptığını anlat.', 'Last Saturday I went to the cinema with my cousin. We saw a funny film and ate popcorn. After that we walked home because we missed the bus. On Sunday I stayed at home and played games.']},
3: {title: 'Making plans', turns: [
    ['Have you ever tried climbing?', 'Antworte mit „never“ oder „once“.', '“Never” ya da “once” kullanarak cevap ver.', "No, I've never tried it, but I'd like to."],
    ["There's a climbing hall in town. Shall we go on Saturday?", 'Du kannst am Samstag nicht. Schlag einen anderen Tag vor.', 'Cumartesi gidemiyorsun. Başka bir gün öner.', "I'm sorry, I can't on Saturday. How about Sunday?"],
    ['Sunday is fine. But isn’t it dangerous?', 'Beruhige und begründe.', 'Rahatlat ve nedenini söyle.', "I don't think so, because there is always a trainer who helps you."],
    ['OK. What do we need to bring?', 'Nenne zwei Dinge.', 'İki şey söyle.', 'We need sports clothes and something to drink.'],
    ['Great. When and where do we meet?', 'Mach Zeit und Ort aus.', 'Zamanı ve yeri kararlaştır.', "Let's meet at two o'clock in front of the station."]],
  talk: ['Sprich eine Minute über eine Erfahrung, die du nie vergessen wirst.', 'Bir dakika boyunca hiç unutmayacağın bir deneyimi anlat.', "I'll never forget my first night in a tent. We were at a lake, and suddenly it started to rain. At first I was scared because of the thunder. But my sister told jokes, and in the end we laughed a lot. Since then I have always loved camping."]},
4: {title: 'A job interview', turns: [
    ['Good morning. Please tell me something about yourself.', 'Stell dich in zwei bis drei Sätzen vor.', 'Kendini iki üç cümleyle tanıt.', "Good morning. My name is Elif and I'm fourteen. I'm in my last year at Mittelschule, and I enjoy working with people."],
    ['Why are you interested in this job?', 'Nenne einen Grund.', 'Bir neden söyle.', "I'm interested in it because I like solving practical problems."],
    ['What are your strengths?', 'Nenne eine Stärke mit einem Beispiel.', 'Güçlü bir yönünü örnekle anlat.', "I'm reliable. For example, I have never missed a training session."],
    ['What would you do if a customer was angry?', 'Antworte mit „I would …“.', '“I would …” ile cevap ver.', 'I would stay calm, listen and try to find a solution.'],
    ['Do you have any questions for us?', 'Stell eine höfliche Frage.', 'Kibar bir soru sor.', 'Yes. Could you tell me what a typical day looks like?']],
  talk: ['Sprich ein bis zwei Minuten: Schule oder Lehre nach der 4. Klasse? Begründe deine Meinung.', 'Bir iki dakika konuş: 4. sınıftan sonra okul mu, çıraklık mı? Fikrini gerekçelendir.', "In my opinion, an apprenticeship is a good choice for people who like practical work. On the one hand, you earn money and get experience early. On the other hand, school gives you more time to decide. If I had to choose today, I would stay at school because I don't know yet which job I want."]}
}).forEach(([c, s]) => CONTENT[c].speaking = s);
