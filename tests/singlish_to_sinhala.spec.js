const { test, expect } = require('@playwright/test');

// POSITIVE FUNCTIONAL (24 needed)
test('Pos_Fun_0001 - Convert a short daily greeting phrase(Formal)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('suBha udhaeesanak veevaa!');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('සුභ උදෑසනක් වේවා!');
});

test('Pos_Fun_0002 - Long mixed-language input with slang + typo causes incorrect conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('machan heta client meeting ekak Teams valin thiyenavaa. mata link eka email karanna puLuvandha? Please share it before 2pm. mama gedhara idhalaa laptop eken join venna hadhannee. Email eka late unoth WhatsApp ekata msg ekak dhaapankoo. ok bro Thnx!');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('මචන් හෙට client meeting එකක් Teams වලින් තියෙනවා. මට link එක email කරන්න පුළුවන්ද? Please share it before 2pm. මම ගෙදර ඉදලා laptop එකෙන් join වෙන්න හදන්නේ. Email එක late උනොත් WhatsApp එකට ම්ස්ග් එකක් දාපන්කෝ. ඔක් bro ථ්නx!');
});


test('Pos_Fun_0003 - numbers', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('mama oyaata poth 50 k dhunnaa.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('මම ඔයාට පොත් 50 ක් දුන්නා.');
});


test('Pos_Fun_0004 - Convert a short request phrase', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('ohuta poddak udhavvak dhenna puLuvandha? ');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('ඔහුට පොඩ්ඩක් උදව්වක් දෙන්න පුළුවන්ද?');
});

test('Pos_Fun_0005 - Date / Time format', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('api tika dhenaa 18/04/2026 dhina udhaeesana 9 ta kaempas ekedhii hamuviimata dhaagaththaa. ');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('අපි ටික දෙනා 18/04/2026 දින උදෑසන 9 ට කැම්පස් එකෙදී හමුවීමට දාගත්තා. ');
});

test('Pos_Fun_0006 - Multiple line Singlish text', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill(`mama adha kaempas ekee innavaa.
    namuth heta mama gedhara yanavaa. 
    ee nisaa adha hamuvenna puLuvan.`);
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain(`මම අද කැම්පස් එකේ ඉන්නවා.`)
  expect(text).toContain(`නමුත් හෙට මම ගෙදර යනවා. `)
  expect(text).toContain(`ඒ නිසා අද හමුවෙන්න පුළුවන්.`);               
                        
});

test('Pos_Fun_0007 - Convert a short daily greeting phrase', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('oyaata dhaen saniipadha?');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('ඔයාට දැන් සනීපද?');
});

test('Pos_Fun_0008 - Interrogative Question', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('oyaata mee prashnaya gaena mokadha hithenne?');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('ඔයාට මේ ප්‍රශ්නය ගැන මොකද හිතෙන්නෙ?');
});

test('Pos_Fun_0009 - Confirmation / Future Response', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('hari, mama eka parikShaa karala passe oyaata dhennam.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('හරි, මම එක පරික්ෂා කරල පස්සෙ ඔයාට දෙන්නම්.');
});

test('Pos_Fun_0010 - Brand / Proper Noun Recognition ', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('Ayiyaa mata carnage eken aedhum vagayak aran dhunna. ');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('අයියා මට carnage එකෙන් ඇදුම් වගයක් අරන් දුන්න.');
});

test('Pos_Fun_0011 - Formal request', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('karuNaakara mata me badutika ikmanin evanna.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('කරුණාකර මට මෙ බඩුටික ඉක්මනින් එවන්න.');
});

test('Pos_Fun_0012 - Simple present tense daily sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('mama udheeta kirithee bonavaa.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('මම උදේට කිරිතේ බොනවා.');
});


test('Pos_Fun_0013 - Negative Request', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('karuNaakaralaa  mata kaeema kanna  dhenna.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('කරුණාකරලා  මට කෑම කන්න  දෙන්න.');
});


test('Pos_Fun_0014 - Translate long paragraph from Singlish to Sinhala', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('apa ratee paasal shiShyinta aDhayaapana pahasukam godak laba dhii thiyenavaa. guruvarun saha lamayin online saha paasal thula igena gannavaa. pusthaka, pariganaka saha internet pahasukam nisaa igena gaenima lesi vii thiyenavaa. ee vagema kriidaa, kalaa saha samaaja sevaa vaedasatahan valin lamayin gee dhakshathaa varDhanaya venavaa. mee haemadheema anaagatha samaajayata hodha padhanamak venavaa. paasal vala naviina thaakShaNika upakaraNa baavithayen igena gaeniima thavath paladhayii venavaa. lamayin group vaeda saha project karamin sahayogayen vaeda karanna igena gannavaa. guruvarun nitharama upadhes saha maga penviim labaa dhii shiShayangee visvaasaya vaedi karanavaa. ee nisaa apa ratee aDhayaapana padhDhathiya dhinayen dhina dhiyuNu venamin lamayinta honda anagathayak hadanavaa.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
  expect(text).toContain('අප රටේ පාසල් ශිෂ්යින්ට අධයාපන පහසුකම් ගොඩක් ලබ දී තියෙනවා. ගුරුවරුන් සහ ලමයින් online සහ පාසල් තුල ඉගෙන ගන්නවා. පුස්තක, පරිගනක සහ internet පහසුකම් නිසා ඉගෙන ගැනිම ලෙසි වී තියෙනවා. ඒ වගෙම ක්‍රීඩා, කලා සහ සමාජ සෙවා වැඩසටහන් වලින් ලමයින් ගේ දක්ශතා වර්ධනය වෙනවා. මේ හැමදේම අනාගත සමාජයට හොද පදනමක් වෙනවා. පාසල් වල නවීන තාක්ෂණික උපකරණ බාවිතයෙන් ඉගෙන ගැනීම තවත් පලදයී වෙනවා. ලමයින් group වැඩ සහ project කරමින් සහයොගයෙන් වැඩ කරන්න ඉගෙන ගන්නවා. ගුරුවරුන් නිතරම උපදෙස් සහ මග පෙන්වීම් ලබා දී ශිෂයන්ගේ විස්වාසය වැඩි කරනවා. ඒ නිසා අප රටේ අධයාපන පද්ධතිය දිනයෙන් දින දියුණු වෙනමින් ලමයින්ට හොන්ඩ අනගතයක් හඩනවා.');
});

test('Pos_Fun_0015 - Line break input handling', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill(`mama udheeta kaeema kalaa
 passee kaempas giyaa.`);
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain(`මම උදේට කෑම කලා`);
 expect(text).toContain(`පස්සේ කැම්පස් ගියා`);
});


test('Pos_Fun_0016 - Pronoun variation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('Mama oyata mee poth tika ikmaninma evannam.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('මම ඔයට මේ පොත් ටික ඉක්මනින්ම එවන්නම්.');
 
});


test('Pos_Fun_0017 - Negative question', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('eyaa adha enne naedhdha?');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('එයා අද එන්නෙ නැද්ද?');
 
});


test('Pos_Fun_0018 - Informal expression with emoji preservation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('mata hodhatama nidhimathayi !!😴😴?');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('මට හොදටම නිදිමතයි !!😴😴');
 
});


test('Pos_Fun_0019 - Negative statement', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('api ee thiiraNayata ekaGA naee.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('අපි ඒ තීරණයට එකඟ නෑ.');
 
});


test('Pos_Fun_0020 - Mixed English brands', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('api adha kofi bonne Grand ekendha? nathnam Barista ekendha ?');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('අපි අද කොෆි බොන්නෙ Grand එකෙන්ද? නත්නම් Barista එකෙන්ද ?');
 
});


test('Pos_Fun_0021 - Politeness emphasis', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('karuNaakara tika dhavasak balanna.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('කරුණාකර ටික දවසක් බලන්න.');
 
});


test('Pos_Fun_0022 - Daily-life sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('mama adha udhee office yanna balaaporoththu unaa namuth vaessa nisaa paara loku thadhabadhayak thibuna ee nisaa mata velaavata yaeemata nohaeki vuNaa.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('මම අද උදේ office යන්න බලාපොරොත්තු උනා නමුත් වැස්ස නිසා පාර ලොකු තදබදයක් තිබුන ඒ නිසා මට වෙලාවට යෑමට නොහැකි වුණා.');
 
});


test('Pos_Fun_0023 - Natural chat with minor repetition', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('hodhaa hodhaa ehenam ehema karamu.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('හොදා හොදා එහෙනම් එහෙම කරමු.');
 
});


test('Pos_Fun_0024 - Polite / Negative Question', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('karuNaakaralaa ohuta mee pilibadhava visthara  karanna puLuvandha?');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('කරුණාකරලා ඔහුට මේ පිලිබදව විස්තර  කරන්න පුළුවන්ද?');
 
});


// NEGATIVE FUNCTIONAL (10 needed)
test('Neg_Fun_0001 - Joined words without spaces', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('ohutameekatherumgannabe');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('ඔහුටමේකතෙරුම්ගන්නබෙ');
 
});


test('Neg_Fun_0002 - Incorrect spelling in long Singlish paragraph', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('Colombo kiyala kiyanne Sri Lakaave thiyena loku city ekak. me nagarayetraffic hari adhi, namuth people la hari active. ude udema offis yanna minisun bus, train saha threewheel walin yanne loku adhyayak widihata. shopping mall, school, hospital saha park wadiya thiyana nisa city life eka hari busy. namuth samahara welawata pollution saha noise eka loku prashnayak wenawa. ehema unath Colombo kiyanne job, education saha business walata honda avastha labena nagarayak kiyala kiyanna puluwan.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('Colombo කියල කියන්නෙ ස්‍රි ළකාවෙ තියෙන ලොකු city එකක්. මෙ නගරයෙට්‍රෆ්ෆිc හරි අදි, නමුත් people ල හරි active. උඩෙ උඩෙම ඔෆ්ෆිස් යන්න මිනිසුන් bus, train සහ ත්‍රේwහේල් wඅලින් යන්නෙ ලොකු අද්යයක් wඉඩිහට. shopping mall, school, hospital සහ park wඅඩිය තියන නිස city life එක හරි busy. නමුත් සමහර wඑලwඅට pollution සහ noise එක ලොකු ප්‍රශ්නයක් wඑනwඅ. එහෙම උනත් Colombo කියන්නෙ job, education සහ business wඅලට හොන්ඩ අවස්ත ලබෙන නගරයක් කියල කියන්න පුලුwඅන්.');
 
});


test('Neg_Fun_0003 - Slang overload', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('ubata prashnayakdha? ow mata prashnayak.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('උබට ප්‍රශ්නයක්ද? ow මට ප්‍රශ්නයක්.');
 
});


test('Neg_Fun_0004 - Mixed Singlish + Sinhala greeting', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('halo suba udhaeesanak machan.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('halo සුබ උදෑසනක් මචන්.');
 
});


test('Neg_Fun_0005 - Mixed casing causes incorrect conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('halo suba udhaeesanak machan.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('halo සුබ උදෑසනක් මචන්.');
 
});


test('Neg_Fun_0006 - Sinhala output updates automatically in real-time', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('ibba diye demma wage.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('ඉබ්බ ඩියෙ ඩෙම්ම wage.');
 
});


test('Neg_Fun_0007 - Slang overload in daily conversation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('machan ada  lectures nam mara boring bn, assignment set eka dekala mind eka fully crash.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('මචන් අඩ  lectures නම් මර boring බ්න්, assignment සෙට් එක ඩෙකල mind එක fully crash.');
 
});


test('Neg_Fun_0008 - Joined words variation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('Oyaataaeekaehemakarannaberiaeyi?');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('ඔයාටාඒකැහෙමකරන්නබෙරිඇයි?');
 
});


test('Neg_Fun_0009 - Long mixed-language input with slang + typo causes incorrect conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('mama yesterday campus giyala awilla full exhausted bn, lecture eka 8ta start una nisa notes tika miss una. project ek submit krnn try kalaa namuth system eka hang unaa, file upload wenne na. sir ta msg ekak dnn hithuna bt time madi bro.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('මම yesterday campus ගියල අwඉල්ල full exhausted බ්න්, lecture එක 8ට start උන නිස notes ටික miss උන. project එක් submit ක්‍රන්න් try කලා නමුත් system එක hang උනා, file upload wඑන්නෙ න. sir ට ම්ස්ග් එකක් ඩ්න්න් හිතුන බ්ට් time මඩි bro.');
 
});


test('Neg_Fun_0010 - Typographical error in Singlish input', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('ohu ada kaempas giya.');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('ඔහු අඩ කැම්පස් ගිය.');
 
});

// POSITIVE UI  (1 needed)

test('Pos_UI_0001 - Sinhala output updates automatically in real-time', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill('mama panthi karanavaa');
  await page.waitForTimeout(3000);
  const text = await page.textContent('body');
 expect(text).toContain('මම පන්ති කරනවා');
 
});