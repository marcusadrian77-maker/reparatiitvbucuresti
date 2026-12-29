export type Brand = {
  slug: string;
  nume: string;
  titlu: string;
  descriere: string;
  intro: string;
  context: string;
  serii: string;
  defecte: [string, string][];
  serii_lista: string[];
  faq: [string, string][];
  // Secțiuni suplimentare, proprii unei singure mărci. [titlu H2, paragrafe HTML].
  // Opțional: mărcile fără secțiuni proprii se randează exact ca înainte.
  sectiuni?: [string, string[]][];
};

export const BRANDURI: Record<string, Brand> = {
  samsung: {
    slug: 'reparatii-televizoare-samsung',
    nume: 'Samsung',
    titlu: 'Reparații TV Samsung București | Diagnostic Gratuit, Azi',
    descriere: 'Televizor Samsung care nu pornește, ecran negru sau blocat la siglă? Venim acasă în București și Ilfov, de regulă azi. Diagnostic gratuit, garanție scrisă.',
    intro: 'Samsung este marca pe care o vedem cel mai des în casele din București, iar asta ne-a dat timp să învățăm foarte bine cum se strică. Cele mai multe apeluri sunt pentru televizoare care nu mai pornesc, pentru ecrane negre cu sunet prezent și pentru aparate blocate la sigla de pornire — trei defecțiuni pe care le rezolvăm, de regulă, la prima vizită și fără să scoatem televizorul din casă.',
    context: 'Lucrăm pe toată gama Samsung din ultimii cincisprezece ani: seriile Crystal UHD (AU, BU, CU, DU), QLED (Q6, Q7, Q8, Q9), Neo QLED (QN85, QN90, QN95), The Frame, The Serif și modelele Full HD mai vechi din seriile J, K, M și N.',
    serii: 'Seriile Samsung pe care intervenim curent',
    serii_lista: ['Crystal UHD — AU7000, AU8000, BU8000, CU7000, CU8000, DU7000', 'QLED — Q60, Q65, Q70, Q80, Q90 (toate generațiile)', 'Neo QLED — QN85, QN90, QN95, QN800, QN900', 'The Frame — LS03 toate generațiile', 'The Serif, The Sero, The Terrace', 'Serii mai vechi — J5200, K5500, M5500, N5300, NU7100, RU7100'],
    defecte: [
      ['Nu pornește, LED-ul roșu clipește', 'Aproape întotdeauna sursa de alimentare. Condensatorii de pe linia de standby cedează primii. Se înlocuiesc componentele, nu placa întreagă — reparație de 45–90 de minute.'],
      ['Ecran negru, sunetul se aude', 'Baretele LED de iluminare s-au ars. Pe modelele Samsung de 43–65 de inch este cea mai frecventă defecțiune după 5–7 ani. Înlocuim doar baretele afectate.'],
      ['Blocat la logo-ul Samsung', 'Memoria eMMC are sectoare corupte. Nu se rezolvă cu resetare din meniu — rescriem firmware-ul original cu programator dedicat.'],
      ['Smart Hub nu se încarcă / aplicații care crapă', 'Firmware vechi sau memorie internă plină. Curățăm, actualizăm și, dacă e nevoie, reinstalăm software-ul complet.'],
      ['Linii verticale pe QLED', 'Placa T-CON sau contactul cu panoul. Refacem lipiturile sau înlocuim placa T-CON — mult mai ieftin decât panoul.'],
      ['One Connect Box defect', 'Pe modelele QLED și The Frame, cutia externă poate ceda separat de televizor. O reparăm sau o înlocuim, fără să atingem panoul.'],
      ['Nu recunoaște telecomanda', 'Receptorul IR sau modulul Bluetooth de pe placa principală. Testăm întâi telecomanda, ca să nu schimbăm degeaba componente.'],
      ['Porturi HDMI arse', 'Tipic după o supratensiune din rețea. Se reface circuitul de intrare, fără schimbarea plăcii principale.'],
    ],
    faq: [
      ['Reparați și televizoare Samsung aflate în garanție?', 'Vă recomandăm să apelați mai întâi la service-ul autorizat, pentru că o intervenție externă anulează garanția producătorului. Vă spunem asta din prima, înainte să atingem aparatul.'],
      ['Cât costă înlocuirea baretelor LED la un Samsung de 55"?', 'Între 250 și 1.000 de lei, manoperă inclusă, în funcție de câte barete sunt afectate și de model. Prețul exact îl aflați după diagnosticarea gratuită.'],
      ['Aveți piese pentru modele Samsung mai vechi?', 'Pentru surse, barete LED și componente de placă, da. Panourile pentru modele scoase din producție sunt greu de găsit și, de obicei, nu merită economic.'],
      ['Reparați The Frame montat pe perete?', 'Da. Îl demontăm și îl remontăm noi, fără cost suplimentar.'],
    ],
    sectiuni: [
      ['Service Samsung autorizat sau service independent', [
        'Este prima întrebare pe care o pun oamenii care caută un service Samsung în București, așa că merită un răspuns limpede. Dacă televizorul este încă în garanție, mergeți la service-ul autorizat. Orice intervenție din afară anulează garanția producătorului, iar noi vă spunem asta din prima, înainte să deschidem aparatul. La fel, dacă defectul este chiar panoul — pete mari, zone moarte, ecran spart — centrul autorizat are acces la panouri originale pe care piața liberă nu le are.',
        'În rest, diferența reală nu este între „autorizat" și „neautorizat", ci între două moduri de a repara. Procedura standard într-un centru de service este înlocuirea subansamblului: se identifică placa vinovată și se schimbă întreagă, pentru că așa e mai rapid și așa cere producătorul. Noi lucrăm pe componentă — găsim condensatorul, tranzistorul sau bareta LED care a cedat și schimbăm exact piesa aceea. De aici vine diferența de preț, care la o sursă de alimentare poate fi de câteva ori mai mare într-un sens sau în altul.',
        'Pentru un televizor Samsung ieșit din garanție, cu o defecțiune obișnuită — sursă, iluminare de fundal, placă T-CON, memorie blocată la siglă — reparația pe componentă este aproape întotdeauna varianta rezonabilă. Atelierul nostru este pe Str. Moinești, în Militari, sectorul 6, dar în cele mai multe cazuri nici nu ajungeți până aici: venim noi, iar deplasarea și diagnosticarea sunt gratuite în tot Bucureștiul și în Ilfov.',
      ]],
      ['Ce se defectează, pe generații de televizoare Samsung', [
        '<strong>Seriile J, K, M și N (2015–2018).</strong> Aparate care au trecut de opt ani și la care se vede vârsta componentelor. Aici vedem cel mai des condensatori uscați pe sursă — televizorul nu mai pornește sau pornește după mai multe încercări — și barete LED cu diode arse, la diagonale de 40–48 de inch. Ambele se repară, iar piesele se găsesc.',
        '<strong>Seriile NU, RU și TU (2018–2020).</strong> Generația la care iluminarea de fundal cedează cel mai frecvent, mai ales pe 50, 55 și 65 de inch. Simptomul este clasic: sunetul se aude normal, ecranul pare negru, dar dacă îl luminați cu o lanternă se vede imaginea. Tot aici apare și blocarea la sigla Samsung, din memoria eMMC — se rezolvă prin rescrierea firmware-ului, nu prin resetare din meniu.',
        '<strong>Seriile AU, BU, CU și QLED Q6–Q9 (2021–2023).</strong> Televizoare încă tinere, la care defectele sunt mai degrabă pe alimentare și pe partea de conectivitate decât pe uzura panoului. La modelele QLED și The Frame se adaugă One Connect Box, cutia externă care poate ceda separat de televizor și pe care o reparăm fără să atingem panoul.',
        '<strong>Seriile DU și Neo QLED QN85–QN95 (2024 încoace).</strong> Prea noi ca să aibă uzură. Ce vedem la ele ține de software, de porturi HDMI arse după o supratensiune și, ocazional, de accidente casnice. Multe sunt încă în garanție, caz în care vă trimitem la service-ul autorizat.',
      ]],
      ['Cât costă reparația unui televizor Samsung', [
        'Prețurile de mai jos sunt cele pe care le plătesc de obicei clienții noștri cu televizoare Samsung, cu piesă și manoperă incluse. Pot varia în funcție de model și diagonală, iar suma exactă o aflați după diagnosticarea gratuită, înainte să înceapă lucrul — dacă nu sunteți de acord, nu plătiți nimic.',
        '<strong>Sursă de alimentare</strong> (nu pornește, LED-ul clipește): 230–530 lei. <strong>Barete LED</strong> (sunet fără imagine): 250–600 lei la 32–43 inch, 600–1.000 lei la 50–55 inch, de la 1.000 lei la 65–75 inch. <strong>Placă T-CON</strong> (dungi, imagine parțială): 180–450 lei. <strong>Software, Smart Hub, aplicații</strong>: 80–230 lei. <strong>Placă principală</strong>: 300–750 lei.',
        'Peste 90% dintre televizoarele Samsung le reparăm direct la dumneavoastră acasă, cu piese pe care le avem pe stoc. Excepția sunt reparațiile pe placa principală și cele pentru care piesa trebuie comandată: atunci luăm noi televizorul la atelier și vi-l aducem înapoi reparat.',
      ]],
      ['Ce puteți verifica singur înainte să ne sunați', [
        'Câteva verificări simple vă pot economisi o deplasare, iar pe noi ne ajută să venim cu piesa potrivită în mașină. Dacă televizorul are sunet dar nu are imagine, luminați ecranul din lateral cu lanterna telefonului, în întuneric: dacă se distinge imaginea, problema este iluminarea de fundal, nu panoul — adică o reparație accesibilă.',
        'Pentru problemele care pot fi doar de setări sau de software am scris pagini separate, cu pașii exacți din meniul Samsung: <a href="/resetarea-din-fabrica-si-instrumente-de-autodiagnosticare-pe-televizorul-samsung-partea-i/">cum resetați un televizor Samsung la setările din fabrică</a>, <a href="/diagnosticare-probleme-de-sunet-la-un-tv-samsung/">ce faceți când nu se aude sunetul</a> și <a href="/resetarea-din-fabrica-si-instrumente-de-autodiagnosticare-pe-televizorul-samsung-partea-ii/">de ce tremură sau pâlpâie imaginea</a>. Televizoarele Samsung au și un test de imagine și unul de sunet în meniul de asistență, care separă destul de bine o problemă de semnal de una de aparat.',
        'Dacă aparatul nu dă niciun semn la priză sau face un clic repetat din spate, verificările din meniu nu vă ajută — acolo e vorba de alimentare, iar cazul este explicat pas cu pas pe pagina <a href="/televizorul-samsung-nu-se-aprinde/">televizorul Samsung nu se aprinde</a>.',
        'Nu insistați însă dacă simțiți miros de ars, dacă auziți pârâituri din carcasă sau dacă televizorul pornește și se oprește în buclă. Scoateți-l din priză și sunați-ne — sunt situații care se agravează repede.',
      ]],
    ],
  },
  lg: {
    slug: 'reparatii-televizoare-lg',
    nume: 'LG',
    titlu: 'Reparații TV LG București | OLED, NanoCell – Diagnostic Gratuit',
    descriere: 'Service LG la domiciliu în București și Ilfov: OLED, NanoCell, QNED. Deplasare și diagnostic gratuite, reparații de la 180 lei, garanție scrisă. ☎ 0765.461.357',
    intro: 'LG este a doua marcă ca frecvență în intervențiile noastre și prima când vine vorba de OLED. Panourile OLED sunt excelente, dar electronica din jurul lor — sursa, placa principală, modulul de alimentare al panoului — se defectează la fel ca la orice alt televizor. Vestea bună este că majoritatea acestor defecțiuni se repară, iar costul este o fracțiune din prețul unui OLED nou.',
    context: 'Intervenim pe toate seriile LG din ultimii ani: OLED (B, C, G, A, Z), QNED, NanoCell (NANO75–NANO99), UHD (UP, UQ, UR) și modelele mai vechi din seriile LJ, UJ, UK și UM.',
    serii: 'Seriile LG pe care intervenim curent',
    serii_lista: ['OLED — seria C (C1, C2, C3, C4), seria B, seria G, seria A, seria Z', 'QNED — QNED80, QNED85, QNED90, MiniLED', 'NanoCell — NANO75, NANO80, NANO86, NANO90, NANO99', 'UHD — UP75, UP78, UQ75, UQ80, UR78, UR80', 'Serii mai vechi — LJ, UJ, UK, UM, SM'],
    defecte: [
      ['OLED care nu mai pornește', 'De obicei sursa sau modulul de alimentare al panoului. Ambele se repară la domiciliu, fără atingerea panoului OLED.'],
      ['Imagine remanentă (burn-in) pe OLED', 'Rulăm rutina de compensare a pixelilor din meniul de service. Dacă remanența este permanentă, vă spunem sincer — panoul nu se repară, se înlocuiește, iar asta rareori merită.'],
      ['Ecran negru pe NanoCell și UHD', 'Baretele LED de iluminare. Le înlocuim doar pe cele arse, cu piese noi.'],
      ['webOS blocat sau aplicații care nu pornesc', 'Reinstalăm sau actualizăm firmware-ul. Pe modelele mai vechi eliberăm și memoria internă, care se umple cu timpul.'],
      ['Linii orizontale sau benzi colorate', 'Placa T-CON sau conexiunea LVDS. Refacem contactul sau înlocuim placa.'],
      ['Se oprește singur după câteva minute', 'Protecția sursei intră în funcțiune. Măsurăm fiecare linie de tensiune și găsim consumatorul defect.'],
      ['Magic Remote nu mai funcționează', 'Modulul Bluetooth de pe placa principală sau reasocierea telecomenzii. Testăm ambele variante.'],
      ['Sunet lipsă sau distorsionat', 'Amplificatorul audio de pe placa principală ori difuzoarele. Se înlocuiesc la domiciliu.'],
    ],
    faq: [
      ['Se poate repara un panou OLED zgâriat sau spart?', 'Nu. Panoul OLED nu se repară, iar înlocuirea lui costă, de obicei, mai mult decât un televizor nou. Vă spunem asta imediat, ca să nu pierdeți timp.'],
      ['Cât costă o reparație de sursă la un LG OLED?', 'Între 230 și 530 de lei pentru sursă, manoperă inclusă. Prețul final se stabilește după diagnosticarea gratuită.'],
      ['Reparați televizoare LG cu burn-in?', 'Putem rula rutinele de compensare, care ajută în cazurile ușoare. Burn-in-ul avansat este permanent și nu are soluție de reparație.'],
      ['Ajungeți în aceeași zi?', 'De regulă da, dacă sunați în prima parte a zilei. Deplasarea în București și Ilfov este gratuită.'],
    ],
    sectiuni: [
      ['Service LG în București: cu ce venim la dumneavoastră', [
        'Un service LG bun se vede cel mai bine la OLED, pentru că acolo greșelile costă. Un televizor OLED care nu mai pornește este dus uneori direct în zona „panou defect", ceea ce înseamnă un deviz cât un aparat nou. În realitate, la majoritatea OLED-urilor aduse la noi problema era în afara panoului: sursa principală, modulul care alimentează panoul sau placa de comandă. Toate trei se repară, iar aparatul rămâne al dumneavoastră.',
        'Cât timp televizorul este în garanție, drumul corect este service-ul autorizat LG — orice desfacere din exterior vă anulează garanția, iar noi vă oprim din start dacă vedem că e cazul. După garanție, diferența ține de metodă: înlocuirea plăcii întregi este rapidă, dar plătiți o placă; reparația pe componentă cere măsurători și o stație de lipit bună, dar schimbă doar piesa care a cedat.',
        'Lucrăm pe toată gama, nu doar pe OLED: NanoCell, QNED, seriile UHD și modelele mai vechi LJ, UJ, UK și UM. Venim cu trusa completă în toate sectoarele Bucureștiului și în Ilfov, iar deplasarea și verificarea nu se plătesc, indiferent de ce iese la diagnostic.',
      ]],
      ['Ce se defectează, pe generații de televizoare LG', [
        '<strong>Seriile LJ, UJ, UK și SM (2017–2019).</strong> Aparate ajunse la vârsta la care cedează alimentarea. Vedem des condensatori obosiți pe sursă și benzi de iluminare cu diode arse pe diagonalele de 43 și 49 de inch. Tot la generația asta webOS-ul începe să se miște greu, pentru că memoria internă rămâne fără spațiu.',
        '<strong>NanoCell și UHD, seriile UM, UN, UP și UQ (2019–2022).</strong> Aici predomină iluminarea de fundal și placa T-CON. Simptomul tipic pentru T-CON este imaginea cu dungi verticale sau cu jumătate de ecran diferită, nu ecranul negru. Se schimbă placa, nu panoul, iar costul nu are legătură cu diagonala.',
        '<strong>OLED, seriile B, C, G și A (2018 încoace).</strong> Panoul în sine rezistă bine. Ce cedează este electronica din jur: modulul de alimentare al panoului, sursa principală și, mai rar, placa de comandă. Remanența de imagine este altceva — pe cazurile ușoare rulăm rutina de compensare a pixelilor din meniul de service, iar dacă urma a rămas permanentă vă spunem direct că nu are reparație.',
        '<strong>QNED și Mini-LED (2021 încoace).</strong> Prea noi pentru uzură. Ce apare sunt defecte de alimentare, porturi arse după o supratensiune și probleme de software. O parte sunt încă în garanție, iar atunci vă îndrumăm către service-ul autorizat.',
      ]],
      ['webOS, Magic Remote și ce se rezolvă fără piese', [
        'O parte dintre apelurile pentru televizoare LG nu sunt defecte de hardware. Un webOS care pornește greu, aplicații care se închid singure sau un aparat care nu mai intră pe internet se rezolvă de obicei prin eliberarea memoriei interne și actualizarea software-ului — fără nicio piesă schimbată și, de regulă, într-o singură vizită.',
        'La fel stau lucrurile cu Magic Remote, telecomanda cu cursor. Când nu mai răspunde, cauza este fie pierderea asocierii — se reface ținând apăsat butonul rotiței câteva secunde, îndreptată spre televizor —, fie modulul Bluetooth de pe placa principală. Verificăm întâi varianta gratuită. Am scris separat și <a href="/magic-remote-lg/">cum funcționează Magic Remote</a>, dacă vreți să încercați singur înainte.',
        'Ce nu se rezolvă din software: ecranul negru cu sunet prezent, dungile fixe pe imagine, aparatul care nu dă niciun semn la priză. Acolo e nevoie de măsurători, iar o resetare repetată nu face decât să vă consume timpul.',
      ]],
    ],
  },
  sony: {
    slug: 'reparatii-televizoare-sony',
    nume: 'Sony',
    titlu: 'Reparații TV Sony București – Service Bravia la Domiciliu',
    descriere: 'Service Sony Bravia la domiciliu în București și Ilfov. Sursă 230–530 lei, leduri 250–1.000 lei, placă principală 300–750 lei. Diagnosticare gratuită.',
    intro: 'Televizoarele Sony Bravia sunt construite solid și ajung rar la service înainte de a împlini șapte-opt ani. Când ajung, cauzele sunt aproape mereu aceleași: sursa de alimentare, baretele de iluminare sau software-ul Android TV, care pe generațiile mai vechi devine lent și instabil. Toate trei se rezolvă la domiciliu.',
    context: 'Lucrăm pe seriile Bravia XR, A (OLED), X (LED 4K), W și R, atât pe modelele cu Android TV, cât și pe cele mai noi cu Google TV.',
    serii: 'Seriile Sony pe care intervenim curent',
    serii_lista: ['Bravia XR — A80, A90, A95 (OLED), X90, X92, X95 (LED)', 'Bravia OLED — AF, AG, A8, A9, A1', 'Bravia LED 4K — XE, XF, XG, XH, X80, X85', 'Modele mai vechi — seriile W, R, KDL Full HD', 'Android TV și Google TV, toate generațiile'],
    defecte: [
      ['Android TV lent sau blocat', 'Pe generațiile 2015–2019, memoria internă se umple și sistemul devine inutilizabil. Curățăm, actualizăm firmware-ul și, la nevoie, reinstalăm software-ul.'],
      ['Nu pornește, LED-ul clipește de un anumit număr de ori', 'Sony folosește coduri de eroare prin clipiri. Le numărăm, identificăm modulul care raportează problema și reparăm exact acolo.'],
      ['Ecran negru cu sunet prezent', 'Baretele LED sau driverul de backlight. Testăm cu sursă externă înainte de a înlocui ceva.'],
      ['Imagine cu pete sau zone mai închise', 'Difuzorul optic sau lentilele LED s-au deplasat. Se corectează prin repoziționare și înlocuirea pieselor defecte.'],
      ['Nu se conectează la Wi-Fi', 'Modul Wi-Fi defect sau firmware vechi. Verificăm în această ordine.'],
      ['Sunet fără imagine pe OLED Bravia', 'Placa principală sau conexiunea către panou. Reparabil fără înlocuirea panoului în majoritatea cazurilor.'],
      ['Porturi HDMI care nu mai răspund', 'Circuitul de intrare s-a defectat după o supratensiune. Se reface fără schimbarea plăcii.'],
      ['Se repornește singur în buclă', 'Sursă instabilă sau firmware corupt. Diagnosticăm ambele înainte de a interveni.'],
    ],
    faq: [
      ['Cât costă reparația unui televizor Sony?', 'Orientativ, înlocuirea sursei costă 230–530 de lei, baretele LED 250–1.000 de lei, iar placa principală 300–750 de lei. Prețul variază după model și diagonală, iar pe cel exact îl aflați după diagnosticare, care este gratuită.'],
      ['Sunteți service autorizat Sony?', 'Nu, suntem un service independent, specializat pe televizoare. Dacă aparatul este încă în garanție, mergeți la service-ul autorizat Sony. După expirarea garanției, venim noi la dumneavoastră și reparăm pe componentă acolo unde se poate, fără să schimbăm toată placa.'],
      ['Reparați și modele Sony Bravia foarte vechi?', 'Da, atât timp cât piesele necesare încă se găsesc. Pentru modelele scoase din producție vă spunem din prima dacă merită.'],
      ['Android TV-ul meu Sony e foarte lent. Se rezolvă?', 'De cele mai multe ori, da — prin curățarea memoriei și actualizarea sau reinstalarea firmware-ului. Este o intervenție care nu necesită piese.'],
      ['Cât durează o reparație Sony la domiciliu?', 'Între o oră și două ore, în funcție de defecțiune. Rareori este nevoie să luăm aparatul în atelier.'],
      ['Veniți în tot Bucureștiul?', 'În toate cele șase sectoare și în localitățile din Ilfov, fără taxă de deplasare.'],
    ],
    sectiuni: [
      ['Service Sony Bravia în București: ce ne cereți cel mai des', [
        'Sony are, în intervențiile noastre, un profil aparte. Aparatele ajung târziu la service, dar când ajung sunt de obicei aparate scumpe, pe care proprietarul chiar vrea să le păstreze. De aceea primele întrebări sunt aceleași: merită reparat și cât costă. Răspunsul îl dăm după verificare, gratuit, și îl dăm în termeni de piesă, nu de estimare vagă.',
        'Piesele originale Sony sunt printre cele mai scumpe de pe piață, iar asta face ca înlocuirea unui subansamblu întreg să urce repede la sume care nu mai au sens pentru un televizor de șapte-opt ani. Aici reparația pe componentă schimbă complet calculul: pe o sursă Bravia, de multe ori vorbim despre câteva componente, nu despre o placă nouă. Când totuși singura soluție este piesa completă, v-o spunem și vă lăsăm să decideți înainte să începem.',
        'Cât timp televizorul este în garanție, mergeți la service-ul autorizat Sony — o intervenție din afară o anulează. În rest, venim noi, în toate sectoarele și în Ilfov, cu deplasarea și diagnosticarea gratuite. Atelierul este în Militari, dar aparatul ajunge acolo doar dacă defectul chiar cere banc de lucru.',
      ]],
      ['Ce se defectează, pe generații de televizoare Sony', [
        '<strong>Seriile KDL și W, Full HD (până în 2015).</strong> Aparate trecute de zece ani, la care cedează alimentarea și iluminarea. Se repară cât timp componentele se mai găsesc, iar pentru diagonale mici merită doar dacă aparatul e într-o stare bună în rest — vă spunem sincer când nu e cazul.',
        '<strong>Seriile XE, XF și XG cu Android TV (2016–2019).</strong> Generația cu cele mai multe probleme de software din toată gama Sony. Televizorul pornește greu, aplicațiile se închid, meniul se mișcă cu întârzieri de câteva secunde. Cauza este memoria internă rămasă fără spațiu, nu o defecțiune electronică, iar rezolvarea nu cere piese.',
        '<strong>Seriile XH, X80, X85 și X90 (2020–2022).</strong> Aici apar baretele de iluminare și driverul de backlight, plus codurile de eroare prin clipirea LED-ului de stare. Sony este una dintre puținele mărci care comunică defectul prin numărul de clipiri — le numărăm și știm de la ușă în ce zonă căutăm.',
        '<strong>Bravia XR, OLED A80–A95 și Google TV (2021 încoace).</strong> Prea noi ca să aibă uzură reală. Ce vedem sunt porturi HDMI defecte după descărcări electrice, probleme de conectare la rețea și, ocazional, module de alimentare ale panoului. Multe sunt încă în garanție.',
      ]],
      ['Android TV și Google TV: ce se rezolvă din software', [
        'Dacă televizorul dumneavoastră Sony merge din ce în ce mai încet, se blochează la pornire sau pierde aplicațiile, în cele mai multe cazuri nu este stricat. Sistemul Android TV de pe generațiile 2016–2019 a fost livrat cu o memorie internă mică, iar actualizările succesive au umplut-o. Rezultatul arată ca o defecțiune, dar este o problemă de spațiu.',
        'Ce facem concret: eliberăm memoria internă, dezinstalăm ce s-a acumulat inutil, aducem firmware-ul la ultima versiune stabilă pentru modelul dumneavoastră și, dacă tot nu se comportă normal, reinstalăm complet software-ul cu fișierul oficial pentru acel model. Intervenția nu cere nicio piesă și se face acasă la dumneavoastră.',
        'Merită încercat și singuri, înainte să sunați: ștergeți aplicațiile pe care nu le folosiți, goliți memoria cache din meniul de stocare și lăsați televizorul să își termine actualizările. Dacă după asta tot pornește în două minute, sunați-ne — de acolo încolo e treaba noastră.',
      ]],
    ],
  },
  philips: {
    slug: 'reparatii-televizoare-philips',
    nume: 'Philips',
    titlu: 'Reparații TV Philips – Service Ambilight la Domiciliu',
    descriere: 'Service televizoare Philips la domiciliu în București și Ilfov: Ambilight, OLED, LED 4K, Android TV. Deplasare și diagnosticare gratuite, garanție 6–12 luni.',
    intro: 'Philips are o particularitate pe care alte mărci nu o au: sistemul Ambilight, cu LED-uri pe spatele carcasei. Este o sursă suplimentară de defecțiuni — module Ambilight care nu mai luminează, culori greșite pe o latură — dar și una dintre cele mai satisfăcătoare reparații, pentru că se rezolvă rapid și diferența se vede imediat.',
    context: 'Intervenim pe seriile PUS, PFS, PFT, POS și OLED, cu și fără Ambilight, inclusiv pe modelele cu Android TV și Google TV.',
    serii: 'Seriile Philips pe care intervenim curent',
    serii_lista: ['OLED — OLED705, OLED754, OLED805, OLED806, OLED856, POS9002', 'LED 4K — PUS6xxx, PUS7xxx, PUS8xxx, PUS9xxx', 'Full HD — PFS4xxx, PFS5xxx, PFT4xxx, PFT5xxx', 'Serii americane — PFL5603, PFL5704, PFL5901', 'Ambilight — 2, 3 și 4 laturi, toate generațiile'],
    defecte: [
      ['Ambilight nu mai luminează sau are culori greșite', 'Modulul Ambilight sau driverul de LED. Se înlocuiește separat, fără să atingem panoul principal.'],
      ['Televizorul nu pornește', 'Sursa de alimentare — condensatori umflați sau tranzistor de comutație. Reparație clasică, de sub două ore.'],
      ['Ecran negru cu sunet', 'Baretele LED de iluminare arse. Le înlocuim doar pe cele defecte.'],
      ['Android TV blocat sau aplicații care nu pornesc', 'Firmware corupt sau memorie plină. Reinstalăm software-ul original.'],
      ['Linii pe ecran', 'Placa T-CON sau contactul cu panoul. Refacem lipiturile sau înlocuim placa.'],
      ['Nu răspunde la telecomandă', 'Receptorul IR din televizor, nu neapărat telecomanda. Testăm ambele.'],
      ['Sunet distorsionat sau lipsă', 'Amplificatorul audio de pe placa principală sau difuzoarele.'],
      ['Se închide singur', 'Protecția sursei sau setarea de oprire automată. Verificăm întâi setările, apoi electronica.'],
    ],
    faq: [
      ['Se repară sistemul Ambilight separat?', 'Da. Modulul Ambilight este independent de restul electronicii și se poate înlocui fără intervenție pe panou.'],
      ['Aveți piese pentru Philips seria PUS?', 'Pentru surse, barete LED și componente uzuale, da. Piesele specifice unui model se comandă și ajung în una-două zile.'],
      ['Reparați și televizoare Philips OLED?', 'Da, atât electronica, cât și problemele de software. Panoul OLED în sine nu se repară.'],
      ['Diagnosticarea costă ceva?', 'Nu. Diagnosticarea și deplasarea sunt gratuite, în tot Bucureștiul și Ilfovul.'],
    ],
    sectiuni: [
      ['Service Philips în București: ce trebuie știut despre marcă', [
        'Philips este un caz aparte în electronicele de consum. Televizoarele vândute în Europa sub acest nume sunt produse pe bază de licență, nu de compania olandeză care a inventat marca, iar asta se simte concret: platformele hardware se schimbă de la o generație la alta mai des decât la alți producători, iar piesele originale pentru un model anume nu circulă la fel de bine ca la mărcile coreene.',
        'Pentru dumneavoastră, ca proprietar, consecința e simplă: cu cât reparația se face mai devreme și mai aproape de componentă, cu atât mai bine. O sursă de alimentare se repară cu piese generice de calitate, disponibile oricând; o placă principală completă pentru un model Philips din 2017 poate fi greu de găsit și scumpă. De aceea, la Philips, măsurăm și reparăm la nivel de componentă ori de câte ori se poate, nu propunem din start schimbarea plăcii.',
        'Dacă televizorul este în garanție, mergeți la service-ul autorizat — orice desfacere din exterior o anulează, și vă spunem asta înainte să atingem aparatul. În rest, venim noi acasă la dumneavoastră, în toate sectoarele și în Ilfov, cu deplasarea și verificarea gratuite.',
      ]],
      ['Ce se defectează, pe generații de televizoare Philips', [
        '<strong>Seriile PFT și PFS, Full HD (2015–2018).</strong> Aparate de diagonale mici și medii, la care cedează sursa de alimentare. Condensatorii de pe linia de standby sunt primii care obosesc, iar simptomul e televizorul care nu mai pornește sau pornește abia după câteva încercări. Piesele sunt uzuale și reparația este dintre cele ieftine.',
        '<strong>Seriile PUS, LED 4K (2018–2021).</strong> Aici predomină iluminarea de fundal pe diagonalele de 50 și 55 de inch, plus placa T-CON la modelele mai mari. Tot la generația asta apare și partea de software: Android TV instalat pe o memorie internă modestă, care se umple și face televizorul să pornească în două minute.',
        '<strong>OLED 705, 754, 805, 806 și 856 (2019 încoace).</strong> Panoul OLED rezistă bine; ce cedează este alimentarea panoului și, ocazional, modulele Ambilight, care la aceste serii au mai multe laturi și deci mai multe puncte de defect. Nu confundați o latură Ambilight stinsă cu un defect de panou — sunt circuite complet separate.',
        '<strong>Modelele cu Google TV (2022 încoace).</strong> Prea noi pentru uzură reală. Ce vedem sunt blocaje la pornire, aplicații care nu mai pornesc după o actualizare și porturi HDMI arse după furtuni. Multe se rezolvă din software, fără nicio piesă.',
      ]],
      ['Ambilight: ce cedează și de ce se repară separat', [
        'Ambilight este sistemul de LED-uri montat pe spatele carcasei, care proiectează pe perete culorile din imagine. Are propriul driver și propriul cablaj, legate de placa principală doar printr-un conector de comandă. Din punct de vedere al reparației, este practic un aparat în aparat.',
        'Ce vedem cel mai des: o latură care nu mai luminează deloc, culori care nu corespund cu imaginea de pe ecran, sau un efect care pâlpâie și se stinge după câteva minute. În ordinea frecvenței, cauzele sunt driverul de LED, un segment de bandă ars și, mai rar, conectorul de comandă slăbit. Toate trei se rezolvă fără să demontăm panoul.',
        'Vestea bună este că un Ambilight defect nu afectează cu nimic funcționarea televizorului — puteți folosi aparatul mai departe și programa reparația când vă convine. Vestea mai puțin bună este că, dacă pâlpâirea e însoțită de repornirea televizorului, nu mai vorbim despre Ambilight, ci despre sursa de alimentare care intră în protecție. Le separăm la diagnostic, care este gratuit.',
      ]],
    ],
  },
  panasonic: {
    slug: 'reparatii-tv-panasonic',
    nume: 'Panasonic',
    titlu: 'Reparații TV Panasonic București – Service Viera la Domiciliu',
    descriere: 'Service televizoare Panasonic Viera la domiciliu în București și Ilfov: OLED, LED 4K, plasmă. Deplasare și diagnosticare gratuite, garanție 6–12 luni.',
    intro: 'Panasonic are în București un parc de televizoare relativ vechi, dar foarte bine construite — inclusiv plasme Viera care încă funcționează după cincisprezece ani. Sunt aparate care merită reparate: electronica este accesibilă, piesele se găsesc, iar calitatea imaginii rămâne bună chiar și la modelele din urmă cu un deceniu.',
    context: 'Lucrăm pe seriile Viera (TX-, DX, ES, EX, FX, GX, GZ, HZ, LZ), pe modelele OLED și pe plasmele mai vechi, acolo unde piesele încă permit o reparație rezonabilă.',
    serii: 'Seriile Panasonic pe care intervenim curent',
    serii_lista: ['OLED — GZ1000, GZ1500, HZ980, HZ1500, LZ980, LZ1500', 'LED 4K — DX600, DX650, DX750, DX780, EX600, EX700, EX730, EX780', 'LED 4K recent — FX700, FX740, FX750, GX700, GX800, GX820', 'Full HD — ES400, ES500, ES510, ES513', 'Plasme Viera — seriile ST, GT, VT, ZT'],
    defecte: [
      ['Plasmă care nu mai pornește', 'De regulă placa SC sau SS. Se repară dacă piesele se găsesc — și, la o plasmă Viera bună, de obicei merită.'],
      ['LED care nu pornește', 'Sursa de alimentare. Înlocuim condensatorii degradați și verificăm întreaga linie.'],
      ['Ecran negru cu sunet prezent', 'Baretele LED de iluminare. Cea mai frecventă defecțiune pe seriile DX și EX.'],
      ['Imagine cu pete sau zone închise', 'Difuzorul optic deplasat sau lentile LED arse. Se corectează la domiciliu.'],
      ['Sistemul se blochează la pornire', 'Memorie eMMC coruptă. Rescriem firmware-ul cu programator dedicat.'],
      ['Linii verticale', 'Placa T-CON sau contactul cu panoul.'],
      ['Nu se mai conectează la rețea', 'Modul Wi-Fi sau firmware vechi. Verificăm și actualizăm.'],
      ['Sunet slab sau lipsă', 'Modul audio sau difuzoare. Ambele se înlocuiesc pe loc.'],
    ],
    faq: [
      ['Merită reparată o plasmă Panasonic veche?', 'Deseori da, pentru că imaginea rămâne foarte bună și piesele de electronică se găsesc. Dacă panoul e afectat, nu — și vă spunem direct.'],
      ['Găsiți piese pentru serii Viera scoase din producție?', 'Pentru componente de sursă și barete LED, în general da. Pentru plăci specifice, verificăm disponibilitatea înainte să promitem ceva.'],
      ['Cât costă diagnosticarea?', 'Nimic. Diagnosticarea și deplasarea sunt gratuite în București și Ilfov.'],
      ['Reparați la domiciliu sau luați televizorul?', 'În peste 90% din cazuri, la domiciliu. Doar lucrările care cer echipament de atelier necesită transport.'],
    ],
  },
  horizon: {
    slug: 'reparatii-televizoare-horizon',
    nume: 'Horizon',
    titlu: 'Reparații TV Horizon București – Service la Domiciliu',
    descriere: 'Service televizoare Horizon la domiciliu în București și Ilfov: Smart TV, LED, 4K UHD. Deplasare și diagnostic gratuite, garanție 6–12 luni.',
    intro: 'Horizon este o marcă prezentă în multe locuințe din București, cu televizoare accesibile ca preț și, tocmai de aceea, cu o întrebare care apare des: merită reparat? Răspunsul este de obicei da, pentru că defecțiunile tipice — sursa și baretele de iluminare — costă mult mai puțin decât un aparat nou de aceeași diagonală.',
    context: 'Intervenim pe toate liniile Horizon: Smart TV cu Android, modele 4K UHD, Full HD și HD Ready, de la 24 până la 65 de inch.',
    serii: 'Modele Horizon pe care intervenim curent',
    serii_lista: ['Smart TV Android — seriile 4K UHD și Full HD', '4K UHD — diagonale 43, 50, 55, 58, 65 inch', 'Full HD — 32, 40, 43 inch', 'HD Ready — 24, 28, 32 inch', 'Modele mai vechi, non-smart'],
    defecte: [
      ['Nu pornește deloc', 'Sursa de alimentare. Este defecțiunea numărul unu la Horizon și, totodată, una dintre cele mai ieftine reparații.'],
      ['Ecran negru, se aude sunetul', 'Baretele LED s-au ars. Le înlocuim pe cele defecte, cu piese noi.'],
      ['Se oprește singur după câteva minute', 'Condensatori la limita capacității în sursă. Îi înlocuim pe toți cei suspecți.'],
      ['Smart TV lent sau blocat', 'Memorie plină sau firmware vechi. Curățăm și actualizăm.'],
      ['Imagine cu linii sau pete', 'Placa T-CON sau difuzorul optic deplasat.'],
      ['Nu răspunde la telecomandă', 'Receptor IR sau telecomandă. Testăm ambele înainte să schimbăm ceva.'],
      ['Fără sunet', 'Modulul audio de pe placa principală sau difuzoarele.'],
      ['Nu prinde canale sau nu se conectează', 'Tuner sau modul de rețea. Verificăm și setările, care sunt adesea cauza reală.'],
    ],
    faq: [
      ['Merită reparat un televizor Horizon ieftin?', 'În majoritatea cazurilor da: o reparație de sursă sau de barete LED costă semnificativ mai puțin decât un aparat nou. Dacă nu merită, vă spunem.'],
      ['Găsiți piese pentru Horizon?', 'Da, componentele uzuale sunt disponibile. Horizon folosește platforme comune, ceea ce ne ușurează munca.'],
      ['Ce garanție primesc?', 'Între 6 și 12 luni, în funcție de intervenție și de piesele montate, cu document scris.'],
      ['Veniți și în Ilfov?', 'Da, în toate localitățile din jurul Bucureștiului, fără cost suplimentar de deplasare.'],
    ],
    sectiuni: [
      ['Merită reparat un televizor Horizon? Calculul, pe cifre', [
        'Este prima întrebare pe care ne-o pune aproape oricine sună pentru această marcă, și e o întrebare corectă: un televizor Horizon nou nu costă cât unul de marcă premium, așa că pragul la care reparația nu mai are sens vine mai devreme. Răspunsul nu ține însă de preț, ci de ce anume s-a stricat.',
        'Defecțiunile obișnuite la Horizon sunt sursa de alimentare și baretele de iluminare. La grila noastră, asta înseamnă 230–530 de lei pentru sursă și 250–1.000 de lei pentru iluminare, cu manoperă și garanție incluse. Pentru un aparat de 43 sau 50 de inch cumpărat acum câțiva ani, rămâne semnificativ sub costul unuia nou de aceeași diagonală — și primiți înapoi exact televizorul cu care erați obișnuit, nu unul pe care trebuie să îl reconfigurați.',
        'Când nu merită: dacă panoul este crăpat, lovit sau are pete mari de lichid, reparația înseamnă schimbarea panoului, iar la mărcile de buget prețul panoului se apropie de al aparatului întreg. Vă spunem asta la fața locului, în primele minute, și nu plătiți nimic pentru verificare. Aceeași logică, aplicată tuturor mărcilor, este explicată pe larg în pagina despre <a href="/cat-costa-reparatia-unui-televizor/">cât costă reparația unui televizor</a>.',
      ]],
      ['Ce se defectează la televizoarele Horizon', [
        '<strong>Sursa de alimentare, de departe pe primul loc.</strong> Televizorul nu mai pornește deloc sau pornește și se stinge după câteva secunde. Cauza uzuală sunt condensatorii care și-au pierdut capacitatea. Nu schimbăm placa: identificăm componentele obosite și le înlocuim, ceea ce ține costul jos exact acolo unde contează cel mai mult.',
        '<strong>Baretele de iluminare, pe locul doi.</strong> Se aude sunetul, ecranul pare stins. Verificarea o puteți face și dumneavoastră, cu lanterna telefonului îndreptată oblic spre ecran, într-o cameră întunecată: dacă imaginea se ghicește în spatele sticlei, panoul este intact.',
        '<strong>Partea de Smart TV.</strong> Pe modelele cu Android, memoria internă este generoasă doar la început. După câțiva ani de actualizări, aparatul pornește greu și aplicațiile se închid singure. Se rezolvă prin curățare și actualizare de firmware, fără piese.',
        '<strong>Tuner și conectivitate.</strong> Televizorul nu mai găsește canale sau nu se mai conectează la rețea. În destul de multe cazuri nu este un defect, ci o setare pierdută după o pană de curent — verificăm întâi varianta care nu costă nimic.',
      ]],
      ['Piese pentru o marcă de buget: cum stăm, sincer', [
        'La mărcile de buget, disponibilitatea pieselor este întrebarea reală, nu priceperea tehnicianului. Aici Horizon are un avantaj care nu se vede din afară: aparatele sunt construite pe platforme hardware comune, folosite de mai mulți producători. Practic, sursa dintr-un Horizon seamănă cu sursa din alte televizoare de aceeași generație și diagonală, iar componentele de pe ea sunt piese electronice obișnuite, nu piese exclusive.',
        'Consecința: pentru surse, barete LED, condensatori și componente de placă avem ce ne trebuie, de regulă chiar în mașină. Pentru piese specifice unui singur model — o placă principală anume, un panou — situația e alta și v-o spunem din prima, fără să vă ținem în așteptare cu comenzi care nu ajung.',
        'Din experiența noastră, majoritatea televizoarelor Horizon care ajung la noi pleacă reparate în aceeași vizită. Cele care nu pleacă reparate sunt, aproape fără excepție, cele cu panoul lovit — și acolo problema nu e marca, e fizica.',
      ]],
    ],
  },
};

export const LISTA_BRANDURI = Object.values(BRANDURI);

/** Slug-uri care au fișier .astro propriu — excluse din ruta dinamică [slug]. */
export const PAGINI_PROPRII = new Set([
  'reparatii-televizoare-samsung', 'reparatii-televizoare-lg', 'reparatii-televizoare-sony',
  'reparatii-televizoare-philips', 'reparatii-tv-panasonic', 'reparatii-televizoare-horizon',
  'reparatii-tv-sector-1', 'reparatii-tv-sector-2', 'reparatii-tv-sector-3',
  'reparatii-tv-sector-4', 'reparatii-tv-sector-5', 'reparatii-tv-sector-6',
]);

/** Articole vechi duplicate, redirecționate în astro.config.mjs către pagina de marcă: nu se mai generează și nu apar în liste. */
export const REDIRECTIONATE = new Set(['reparatii-tv-sony']);

/** Articole vechi rescrise ca pagini .astro proprii, pe aceeași adresă (slug → titlul afișat în liste). */
export const RESCRISE = new Map<string, string>([
  ['televizorul-tau-nu-se-mai-aprinde', 'Televizorul nu se mai aprinde'],
  ['diagnosticare-probleme-de-sunet-la-un-tv-samsung', 'De ce nu se aude sunetul la televizorul Samsung'],
  ['resetarea-din-fabrica-si-instrumente-de-autodiagnosticare-pe-televizorul-samsung-partea-i', 'Resetare TV Samsung: din meniu, telecomandă sau butoane'],
  ['resetarea-din-fabrica-si-instrumente-de-autodiagnosticare-pe-televizorul-samsung-partea-ii', 'De ce tremură imaginea la televizorul Samsung'],
  ['cum-conectezi-tv-ul-samsung-la-internet', 'Televizorul Samsung nu se conectează la internet'],
]);
