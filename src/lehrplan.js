/* ===== Lehrplan NRW: Inhaltsfelder je Fach und Stufe, verknüpft mit den Inhalten der App, mit Lernstand ===== */
/* je Feld: [Name, was drankommt, [Verknüpfungen], Suchwort für Erklärung]
   Verknüpfung: 'themen-id' | '#/seite' | 'pk:datei' | 'Titel|#/seite' */
function lpD(){return{
mathe:{q:'Kernlehrplan Mathematik 2022 (Fassung Gesamtschule/Sekundarschule)',st:[
 {k:[5,6],t:'Klasse 5 und 6',f:[
  ['Zahlen und Rechnen','natürliche Zahlen, Dezimalzahlen, Grundrechenarten, Rechengesetze, Teilbarkeit',['m-vergleichen','m-stellenwert','m-runden','m-schaetzen','m-roemisch','m-kopf-addsub','m-gesetze-add','m-add','m-sub','m-umkehr','m-sachaufgaben-add','m-kopf-muldiv','m-vorrang','m-rechengesetze','m-mult','m-div','m-divrest','m-pruefen','m-sachaufgaben-md','t-teilbar','#/labor/einmal','pk:ma_grundlagen.json','pk:ma_k1_zahlen.json','pk:ma_k2_addsub.json','pk:ma_k4_muldiv.json'],'Teilbarkeit'],
  ['Brüche','Anteile, kürzen und erweitern, einfache Brüche addieren und subtrahieren, Prozent als Schreibweise',['m-bruchteile','m-bruchzus','m-gemischt','m-anteile','#/labor/bruch','pk:ma_k7_brueche.json'],'Bruchrechnung'],
  ['Größen und Einheiten','Länge, Fläche, Volumen, Zeit, Geld, Gewicht, Maßstab',['m-geld','m-laenge','m-gewicht','m-zeit','m-massstab','#/labor/uhr/de','pk:ma_k5_groessen.json'],'Maßeinheit'],
  ['Geometrie: Figuren','Strecken und Geraden, Winkel, Koordinatensystem, Vierecke, Kreis, Umfang und Flächeninhalt',['m-strecke','m-senkrecht','m-abstand','m-koordinaten','m-rechteck','m-parallelogramm','m-flaecheneinheiten','m-zusammengesetzt','#/labor/winkel','#/labor/koord','#/labor/rechteck','#/tipp/vierecke','#/tipp/kreisteile','pk:ma_k3_geometrie.json','pk:ma_k6_flaechen.json'],'Geometrie'],
  ['Geometrie: Körper und Symmetrie','Quader, Würfel, Netze, Oberfläche und Volumen, spiegeln, verschieben, drehen',['m-achsensym','m-punktsym','m-verschiebung','#/labor/koerper3d'],'Quader'],
  ['Daten','Strichlisten, Diagramme, Häufigkeit, Mittelwert, Median, Spannweite',['m-listen','m-diagramme','m-daten-vgl','pk:ma_k8_daten.json'],'Diagramm']]},
 {k:[7,8],t:'Klasse 7 und 8',f:[
  ['Rationale Zahlen und Terme','negative Zahlen, Brüche malnehmen und teilen, Variablen, lineare Gleichungen, binomische Formeln',['Rechenweg: Gleichungen und Terme|#/calc/weg'],'Lineare Gleichung'],
  ['Zuordnungen und Prozente','proportional und antiproportional, Dreisatz, Prozent- und Zinsrechnung',['Rechenweg: Dreisatz und Prozent|#/calc/weg','#/labor/funk'],'Prozentrechnung'],
  ['Dreiecke, Vierecke, Prismen','Flächen, Winkelsätze, Kongruenz, Satz des Thales, Prismen',['Rechenweg: Flächen und Körper|#/calc/weg','#/labor/winkel','#/tipp/vierecke','#/labor/koerper3d'],'Satz des Thales'],
  ['Wahrscheinlichkeit','einstufige Zufallsversuche, Laplace, Boxplot',['#/labor/zufall'],'Wahrscheinlichkeit']]},
 {k:[9,10],t:'Klasse 9 und 10',f:[
  ['Wurzeln, Potenzen, Gleichungen','reelle Zahlen, quadratische Gleichungen, Gleichungssysteme',['Rechenweg: Quadratische Gleichungen|#/calc/weg'],'Quadratische Gleichung'],
  ['Funktionen','lineare, quadratische und exponentielle Funktionen, Sinus',['#/labor/funk','Rechenweg: Funktionen|#/calc/weg'],'Quadratische Funktion'],
  ['Kreis, Körper, Pythagoras','Kreisfläche, Zylinder, Kegel, Kugel, Pyramide, Ähnlichkeit, Pythagoras, Sinus und Kosinus',['#/tipp/kreisteile','#/labor/koerper3d','Rechenweg: Pythagoras und Trigonometrie|#/calc/weg'],'Satz des Pythagoras'],
  ['Zufall in zwei Stufen','Baumdiagramm, Pfadregeln, Vierfeldertafel, manipulierte Diagramme',['#/labor/zufall'],'Baumdiagramm']]}]},
deutsch:{q:'Kernlehrplan Deutsch Realschule 2022',st:[
 {k:[5,6],t:'Klasse 5 und 6',f:[
  ['Rechtschreibung','Wörter in Silben sprechen, verlängern, ableiten, nachschlagen',['d-abc','d-silben','d-doppel','d-dehnung','d-ie','d-aa','d-ss','d-s-laute','d-verlaengern','d-ableiten','d-trennen','d-gross','d-anrede','d-b-d','Lesen lernen und Silben|#/lesen','Diktat|#/dictat/deutsch','pk:de_k10_schreiben.json'],'Rechtschreibung'],
  ['Wörter untersuchen','Wortarten, Wortbildung, Fälle, Zeitformen',['d-wortarten','d-genus','d-plural','d-faelle','d-pronomen','d-personalform','d-zeiten','d-adjektive','d-komposita','d-wortfamilien','d-merkwoerter','#/labor/wortart','#/labor/faelle','#/labor/zeiten','#/labor/wortbau','pk:de_grundlagen.json','pk:de_k9_sprache.json'],'Wortart'],
  ['Sätze und Zeichen','Satzarten, Satzglieder, Umstellprobe, Kommas, wörtliche Rede',['d-satzarten','d-satzglieder','d-redezeichen','d-komma','#/labor/satz','pk:de_k11_zeichensetzung.json'],'Satzglied'],
  ['Geschichten, Märchen, Gedichte','Märchen, Fabeln, Jugendbuch, Gedichte, Spielszenen',['#/labor/maerchen','#/tipp/spannung','d-erzaehlen','pk:de_k3_maerchen.json','pk:de_k5_erzaehlen.json','pk:de_k7_literatur.json'],'Märchen'],
  ['Sachtexte und Schreiben','informieren, beschreiben, berichten, argumentieren, überarbeiten',['d-inhalt','d-anleitung','d-infos','d-operatoren','#/tipp/brief','pk:de_k1_argumentieren.json','pk:de_k2_berichten.json','pk:de_k4_beschreiben.json','pk:de_k6_informationen.json','pk:de_k8_anleitung.json'],'Bericht'],
  ['Sprechen und Zuhören','Gesprächsregeln, etwas vortragen, Medien nutzen',['Referat-Helfer|#/referat'],'Referat']]},
 {k:[7,8],t:'Klasse 7 und 8',f:[
  ['Balladen, Dramen, bildliche Sprache','Balladen, Szenen, sprachliche Bilder, Kurzfilm',['#/tipp/spannung'],'Ballade'],
  ['Sätze genau untersuchen','Haupt- und Nebensatz, Satzbaupläne, Kommas',['d-komma','d-satzglieder','#/labor/satz'],'Nebensatz'],
  ['Diskutieren und präsentieren','eine Meinung begründen, Werbung untersuchen, vortragen',['Referat-Helfer|#/referat','pk:de_k1_argumentieren.json'],'Argument']]},
 {k:[9,10],t:'Klasse 9 und 10',f:[
  ['Romane und Dramen','längere Texte verstehen und deuten',[],'Drama'],
  ['Sprache im Wandel','Sprachebenen, Jugendsprache, Fachsprache',[],'Sprachwandel'],
  ['Bewerben und Quellen prüfen','Bewerbung, Vorstellungsgespräch, vertrauenswürdige Quellen',['#/tipp/brief','Referat-Helfer|#/referat'],'Bewerbung']]}]},
englisch:{q:'Kernlehrplan Englisch Realschule (Lesefassung 2021)',st:[
 {k:[5,6],t:'Klasse 5 und 6 (Ziel: Niveau A2)',f:[
  ['Ich, Familie, Freunde, Schule','über sich, Familie, Hobbys und Schule sprechen',['e-u1-intro','e-u1-fam','e-u1-room','e-u2-school','e-u2-subj','e-u2-abc','e-u2-likes','e-u3-animals','e-u3-routine','e-u4-party','#/bild/en/zimmer','#/bild/en/schule','#/bild/en/koerper','pk:en_unit1.json','pk:en_unit2_teil1.json','pk:en_unit2_teil2.json','pk:en_unit2_teil3.json','pk:en_unit3.json'],'Family'],
  ['Unterwegs in Großbritannien','Stadt, Einkaufen, Verkehr, Land und Leute',['e-u4-shop','e-u4-dialog','e-u5-town','e-u5-transport','e-u6-farm','e-u6-clothes','e-u6-postcard','#/bild/en/stadt','#/bild/en/essen','#/bild/en/kleidung','#/bild/en/natur','#/labor/karte/sp_en','pk:en_unit4.json','pk:en_unit5.json','pk:en_unit6.json'],'London'],
  ['Zeitformen','Simple Present, Present Progressive, Simple Past, Present Perfect, Futur mit will und going to',['e-u1-tobe','e-u3-present','e-u3-neg','e-u5-past','e-u5-past-vocab','e-u5-pastq','e-u6-waswere','#/labor/tenses','#/labor/verb/en'],'Present tense'],
  ['Weitere Grammatik','Mehrzahl, Fragen und Verneinung, Steigerung, Ort und Zeit, can und must',['e-u1-prep','e-u2-imp','e-u3-numbers','e-u3-clock','e-u3-freq','e-u4-months','e-u4-months2','#/labor/prep/en','#/labor/uhr/en'],'English grammar'],
  ['Hören und Sprechen','Aussprache, Hörverstehen',['Hören und Aussprache|#/s/hoeren/en','Diktat|#/dictat/englisch'],'Pronunciation']]},
 {k:[7,8,9,10],t:'Klasse 7 bis 10 (Ziel: Niveau B1)',f:[
  ['Schwierigere Zeiten','Past Progressive, Past Perfect, Wiederholung aller Zeiten',['#/labor/tenses','#/labor/verb/en'],'Past tense'],
  ['Passiv, indirekte Rede, if-Sätze','Passiv, reported speech, if-Sätze Typ 2 und 3, Relativsätze',[],'Passive voice'],
  ['Die englischsprachige Welt','Länder, in denen Englisch gesprochen wird',['#/labor/karte/sp_en','#/laender'],'English-speaking world']]}]},
biologie:{q:'Kernlehrplan Biologie Realschule 2011',st:[
 {k:[5,6],t:'Erste Stufe',f:[
  ['Tiere und Pflanzen in ihren Lebensräumen','Haustiere, Wirbeltiere, Insekten, Blütenpflanzen',['#/tipp/fisch','#/tipp/biene','#/tipp/bluete','pk:de_b1_kennzeichen.json','pk:de_b2_hund.json','pk:de_b3_wolf_katze.json','pk:de_b4_rind_schwein_huhn.json','pk:de_b5_saeuger_wildtiere.json','pk:de_b6_voegel.json','pk:de_b7_fische_amphibien.json','pk:de_b8_reptilien_insekten_wuermer.json'],'Wirbeltiere'],
  ['Gesundheitsbewusstes Leben','Ernährung, Verdauung, Atmung, Blutkreislauf, Bewegung',['#/tipp/organe','#/tipp/skelett','#/tipp/blut','#/tipp/zahn'],'Verdauung'],
  ['Tiere und Pflanzen im Jahreslauf','Fotosynthese, Überwintern, Anpassung',['#/tipp/foto','#/tipp/pflanzenzelle','#/tipp/bluete'],'Winterschlaf'],
  ['Sinne und Wahrnehmung','Auge, Ohr, Haut, Sinne der Tiere',['#/tipp/auge','#/tipp/ohr'],'Sinnesorgan']]},
 {k:[7,8,9,10],t:'Zweite Stufe',f:[
  ['Ökosysteme','Nahrungsnetze, Kreisläufe, Mensch und Umwelt',['#/tipp/foto','#/tipp/biene','pk:de_e6_umwelt.json'],'Ökosystem'],
  ['Forschung und Medizin','Bakterien, Viren, Immunsystem, Impfen',['#/tipp/tierzelle','#/tipp/blut'],'Immunsystem'],
  ['Gene und Vererbung','Zellen, Zellkern, DNA, Erbregeln',['#/tipp/tierzelle','#/tipp/pflanzenzelle'],'Vererbung'],
  ['Evolution','Entstehung der Arten, Abstammung des Menschen',['#/tipp/skelett'],'Evolution'],
  ['Stationen eines Lebens','Entwicklung des Menschen, Organe, Verantwortung',['#/tipp/organe'],'Schwangerschaft']]}]},
physik:{q:'Kernlehrplan Physik Realschule 2011',st:[
 {k:[5,6,7],t:'Erste Stufe',f:[
  ['Strom und Magnetismus','einfache Stromkreise, Leiter, Magnete, Energie im Haus',['#/labor/strom','#/labor/magnet','pk:de_p1_koerper.json'],'Stromkreis'],
  ['Sonnenenergie und Wärme','Sonne und Jahreszeiten, Temperatur, Wetter, Aggregatzustände, die Erde im Sonnensystem',['#/planeten','Planeten-Quiz|#/planeten/quiz','Mondphasen|#/planeten/mondphasen','#/labor/teilchen','pk:de_p2_waerme_licht.json'],'Sonnensystem'],
  ['Licht und Schall','Licht und Schatten, Spiegel, Töne, Hören und Sehen',['#/labor/licht','#/labor/schall','#/tipp/auge','#/tipp/ohr','pk:de_p2_waerme_licht.json'],'Schall']]},
 {k:[7,8,9,10],t:'Zweite Stufe',f:[
  ['Optische Geräte und das Weltall','Linsen, Fernrohr, Aufbau des Universums, Planeten',['#/labor/licht','#/planeten','Größenvergleich|#/planeten/groesse','Planeten-Referat|#/referat/neu'],'Fernrohr'],
  ['Stromkreise','Spannung, Stromstärke, Widerstand',['#/labor/strom','#/tipp/stromweg'],'Elektrischer Widerstand'],
  ['Kräfte und Maschinen','Kraft, Hebel, Arbeit, Leistung',['#/labor/hebel','#/tipp/fahrrad'],'Hebel (Physik)'],
  ['Energie und Kraftwerke','Generator, Transformator, erneuerbare Energie',['#/tipp/stromweg','pk:de_e5_wirtschaft.json'],'Kraftwerk'],
  ['Kernenergie und Radioaktivität','Atome, Strahlung, Kernspaltung',['#/labor/atom'],'Radioaktivität'],
  ['Information übertragen','Farben, Sensoren, Signale',['#/labor/farben','#/tipp/internet'],'Sensor'],
  ['Bewegungen und ihre Ursachen','Geschwindigkeit, Kraft, Druck, Auftrieb',['#/labor/fall','#/labor/dichte','#/tipp/fahrrad'],'Auftrieb']]}]},
chemie:{q:'Beispielplan Chemie für die Realschule (Lehrplannavigator NRW)',st:[
 {k:[5,6,7,8],t:'Klasse 7 und 8',f:[
  ['Stoffe und ihre Eigenschaften','Reinstoffe, Gemische, Trennen',['#/labor/teilchen','#/tipp/destille','#/tipp/laborgeraete','pk:de_c1_stoffe.json'],'Stoffgemisch'],
  ['Feuer und chemische Reaktionen','Verbrennung, Oxidation, Brände löschen',['#/tipp/kerze','#/labor/flamme','#/labor/gleich','pk:de_c2_luft_wasser.json'],'Verbrennung'],
  ['Luft und Wasser','Bestandteile der Luft, Treibhauseffekt, Trinkwasser',['#/tipp/wasser','pk:de_c2_luft_wasser.json'],'Luft'],
  ['Metalle','Gewinnung, Recycling, Rost',['#/labor/pse'],'Eisen']]},
 {k:[9,10],t:'Klasse 9 und 10',f:[
  ['Elemente und ihre Ordnung','Periodensystem, Atombau, Elementfamilien',['#/labor/pse','#/labor/atom'],'Periodensystem'],
  ['Säuren, Laugen, Salze','sauer und alkalisch, Neutralisation, Mineralien',['#/labor/ph'],'Säure'],
  ['Strom aus chemischen Reaktionen','Batterie, Akku, Brennstoffzelle, Elektrolyse',[],'Batterie'],
  ['Stoffe als Energieträger','Alkane, Alkohole, fossile und erneuerbare Stoffe',['#/labor/mol'],'Erdöl'],
  ['Produkte der Chemie','Kunststoffe, große Moleküle, neue Werkstoffe',['#/labor/mol'],'Kunststoff']]}]},
erdkunde:{q:'Kernlehrplan Erdkunde Realschule 2020',st:[
 {k:[5,6],t:'Klasse 5 und 6',f:[
  ['Stadt und Land','Wohnen, Arbeiten, Verkehr, Teile einer Stadt',['pk:de_e4_bevoelkerung.json','#/atlas/de','Bundesländer-Quiz|#/weltquiz/bl'],'Stadt'],
  ['Urlaub und Tourismus','Küste, Gebirge, sanfter Tourismus',['#/atlas','#/laender','pk:de_e2_klima.json'],'Tourismus'],
  ['Landwirtschaft, Industrie, Dienstleistung','Woher kommt unser Essen? Standorte und Strukturwandel, auch im Ruhrgebiet',['pk:de_e5_wirtschaft.json','#/atlas/de'],'Landwirtschaft'],
  ['Sich auf Karten zurechtfinden','Karten lesen, Kontinente, Länder',['#/welt','#/weltquiz','Kontinente und Ozeane|#/weltquiz/kont','pk:de_e1_kartenlesen.json'],'Landkarte']]},
 {k:[7,8,9,10],t:'Klasse 7 bis 10',f:[
  ['Aufbau und Kräfte der Erde','Platten, Erdbeben, Tsunamis, Vulkane',['#/tipp/erdaufbau','#/tipp/vulkan','pk:de_e3_tektonik.json'],'Plattentektonik'],
  ['Wetter, Klima, Klimawandel','Erdachse und Jahreszeiten, Gradnetz, Wasserkreislauf, Treibhauseffekt',['Erde und Jahreszeiten|#/planeten/erde','#/tipp/wasser','#/welt','#/atlas','pk:de_e2_klima.json'],'Klimawandel'],
  ['Landwirtschaft in den Klimazonen','Tropen, Subtropen, Regenwald, Wüsten',['#/atlas','pk:de_e2_klima.json'],'Regenwald'],
  ['Arme und reiche Länder','Entwicklung messen, Europa, Zusammenarbeit',['#/laender','Länder vergleichen|#/laender/vergleich','#/atlas'],'Entwicklungsland'],
  ['Weltbevölkerung','Wachstum, Verteilung, Migration',['#/atlas','pk:de_e4_bevoelkerung.json'],'Weltbevölkerung'],
  ['Städte im Wandel','Riesenstädte, nachhaltige Stadt',['#/welt','pk:de_e4_bevoelkerung.json'],'Millionenstadt'],
  ['Globalisierung und Digitalisierung','Welthandel, Onlinehandel, Standorte',['#/labor/karte/eu','pk:de_e5_wirtschaft.json'],'Globalisierung']]}]},
geschichte:{q:'Kernlehrplan Geschichte Realschule 2020',st:[
 {k:[5,6],t:'Klasse 5 und 6',f:[
  ['Frühe Hochkulturen und Antike','Ägypten, Griechenland, Römisches Reich',['#/labor/karte/kultur','#/tipp/pyramide','#/labor/karte/rom','#/tipp/legionaer','#/labor/zeit','pk:de_g1_steinzeit_aegypten.json','pk:de_g2_griechen_roemer.json'],'Altes Ägypten'],
  ['Leben im Mittelalter','Könige, Stände, Land, Burg und Kloster',['#/tipp/burg','#/tipp/ritter'],'Mittelalter']]},
 {k:[7,8,9,10],t:'Klasse 7 bis 10',f:[
  ['Stadt und Handel im Mittelalter','Stadtleben, Christen, Juden und Muslime',['#/labor/zeit'],'Hanse'],
  ['Frühe Neuzeit','Entdeckungen, Reformation, Dreißigjähriger Krieg',['#/labor/karte/entdecker','#/labor/zeit'],'Reformation'],
  ['Das lange 19. Jahrhundert','Französische Revolution, 1848, Industrialisierung, Kaiserreich',['#/labor/zeit'],'Industrialisierung'],
  ['Imperialismus und Erster Weltkrieg','Kolonien, Wege in den Krieg, Kriegsalltag',['#/labor/zeit'],'Erster Weltkrieg'],
  ['Weimarer Republik','erste Demokratie, Krisen, Scheitern',['#/labor/zeit'],'Weimarer Republik'],
  ['Nationalsozialismus und Zweiter Weltkrieg','Diktatur, Verfolgung, Holocaust, Krieg',['#/labor/zeit'],'Zeit des Nationalsozialismus'],
  ['Deutschland und die Welt seit 1945','Teilung, Kalter Krieg, Einheit, Europa',['#/labor/karte/teilung','#/labor/karte/eu','#/labor/zeit'],'Deutsche Teilung']]}]},
politik:{q:'Kernlehrplan Politik Realschule 2020',st:[
 {k:[5,6],t:'Klasse 5 und 6',f:[
  ['Demokratie vor Ort','mitbestimmen in Schule und Stadt, Rechte und Pflichten von Kindern',['#/labor/rechte','#/labor/wahl','pk:de_po1_demokratie.json'],'Demokratie'],
  ['Familie, Freunde, Zusammenleben','Rollen, Lebensformen, Kulturen',['pk:de_po1_demokratie.json'],'Familie'],
  ['Medien und Information','Medien nutzen, Meinung bilden, Regeln im Netz',['pk:de_po2_medien_geld.json','#/tipp/internet'],'Soziales Netzwerk']]},
 {k:[7,8,9,10],t:'Klasse 7 bis 10',f:[
  ['Staat, Wahlen, Grundrechte','Bundestag, Gewaltenteilung, Rechtsstaat, Gefahren für die Demokratie',['#/tipp/staat','#/tipp/stimmzettel','#/labor/wahl','#/labor/gesetz','#/labor/rechte'],'Bundestag'],
  ['Mein Leben gestalten','Vielfalt, Verantwortung, Jugendstrafrecht',['#/labor/rechte'],'Jugendstrafrecht'],
  ['Soziale Sicherung','Versicherungen, Armut, Rente, Arbeit',['pk:de_po2_medien_geld.json'],'Sozialversicherung'],
  ['Europäische Union','Werte, Institutionen, Binnenmarkt, Euro',['#/labor/karte/eu','#/laender'],'Europäische Union'],
  ['Frieden und Menschenrechte','UNO, NATO, Bundeswehr, Migration',['#/labor/rechte','#/welt'],'Vereinte Nationen']]}]},
musik:{q:'Inhaltsfelder Musik in NRW (Sekundarstufe I)',st:[
 {k:[5,6,7,8,9,10],t:'Klasse 5 bis 10',f:[
  ['Bedeutungen von Musik','Musik und Sprache, Musik erzählt Geschichten, Dur und Moll',['#/labor/klang','#/labor/beat'],'Programmmusik'],
  ['Entwicklungen von Musik','Instrumente, Orchester, Musik früher und heute',['#/tipp/orchester','#/tipp/geige','#/tipp/gitarre','#/tipp/schlagzeug','pk:de_m2_instrumente.json'],'Orchester'],
  ['Verwendungen von Musik','Musik in Film, Werbung und Alltag',['#/tipp/ohr'],'Filmmusik'],
  ['Handwerkszeug: Noten und Rhythmus','Noten lesen, Takt, Tonleiter',['#/labor/klavier','#/labor/takt','#/tipp/notenzeile','pk:de_m1_noten_rhythmus.json'],'Musiknote']]}]},
informatik:{q:'Kernlehrplan Informatik Klasse 5 und 6 (2021)',st:[
 {k:[5,6,7,8,9,10],t:'Klasse 5 und 6',f:[
  ['Information und Daten','Daten codieren, Verschlüsselung',['#/labor/binaer','#/labor/caesar','#/labor/pixel','#/labor/farben','pk:de_i1_computer.json'],'Binärcode'],
  ['Algorithmen','Schritt für Schritt programmieren, sortieren',['#/labor/robo','#/labor/sort','pk:de_i2_algorithmen.json'],'Algorithmus'],
  ['Automaten und künstliche Intelligenz','einfache Automaten, wie Maschinen lernen',['#/labor/logik','#/labor/robo'],'Künstliche Intelligenz'],
  ['Informatiksysteme','Teile des Computers, Internet',['#/tipp/computer','#/tipp/internet','pk:de_i1_computer.json'],'Computer'],
  ['Informatik, Mensch und Gesellschaft','Datenschutz, sichere Passwörter',['#/labor/caesar','#/tipp/internet'],'Datenschutz']]}]}}}
function lpPacks(){return lpPacks.p||(lpPacks.p=fetch('packs/index.json').then(r=>r.json()).catch(()=>{lpPacks.p=null;return[]}))}
async function lpHol(file){const l=await lpPacks(),m=l.find(x=>x.file===file),h=m&&MINE.find(x=>x.name===m.title);if(h)return'm_'+h.id;const r=await fetch('packs/'+file);if(!r.ok)throw new Error('fehlt');return'm_'+packImport(await r.json()).id}
/* angesehene Seiten merken (Seiten ohne Aufgaben zählen auch) */
function lpSeen(){return lsJ('sh5vs',{})}
function lpVisit(p){if(!['welt','atlas','laender','weltquiz','planeten','tipp','labor','bild','lesen','calc','dictat'].includes(p[0])||p[0]==='labor'&&!p[1])return;const h='#/'+p.join('/'),v=lpSeen();if(v[h])return;v[h]=1;try{localStorage.setItem('sh5vs',JSON.stringify(v))}catch(e){}}
function lpPid(h){
  const a=h.slice(2).split('/');if(a[0]==='tipp')return['tb_'+a[1]];if(a[0]==='bild')return['bw_'+a[1]+a[2]];if(a[0]==='planeten')return a[1]==='quiz'?['pl_quiz']:[];if(a[0]==='weltquiz')return a[1]?['wq_'+a[1]]:Object.keys(P).filter(k=>k.indexOf('wq_')===0);
  if(a[0]!=='labor')return[];if(['uhr','prep','verb'].includes(a[1]))return[a[1]+'_'+a[2]];const m={einmal:'einmaleins',koerper3d:'koerper',satz:'satzgl',zeiten:'zeitformen',wortbau:'endung',klang:'durmoll',binaer:'bin',klavier:'klav',zeit:'zeit_o',pse:'pse_quiz'}[a[1]]||a[1];return['winkel','rechteck','koord','tenses','wortart','faelle','maerchen','gesetz','rechte','takt','robo','caesar','atom','gleich','ph','flamme','farben'].includes(m)||m!==a[1]?[m]:[]}
function lpItem(x,pk,alle){
  if(x.indexOf('pk:')===0){const f=x.slice(3),m=pk.find(k=>k.file===f),it=m&&MINE.find(k=>k.name===m.title),id=it&&'m_'+it.id,r=id&&P[id];return{h:id?'#/t/'+id:'',pk:f,i:'📦',t:m?m.title.replace(/^(Klartext 5|Blue Line 1) – /,''):'Lernpaket',n:r?r.n:0,r:r?r.r:0,s:r&&r.r>=5?2:r&&r.n?1:0}}
  const pt=x.split('|'),h=pt.length>1?pt[1]:x;if(h[0]!=='#'){const t=TOPICS[h],r=P[h]||{};return t?{h:'#/t/'+h,i:'✏️',t:String(t.title).replace(/<[^>]+>/g,''),n:r.n||0,r:r.r||0,s:(r.r||0)>=5?2:r.n?1:0}:null}
  const a=alle.find(k=>k.h===h)||{},ids=lpPid(h);let n=0,r=0;ids.forEach(k=>{const e=P[k];if(e){n+=e.n;r+=e.r}});const v=lpItem.v[h];return{h,i:a.i||(pt[0].indexOf('Rechenweg')===0?'🧮':pt[0].indexOf('Referat')>=0?'🎤':'▶️'),t:pt.length>1?pt[0]:a.t||h,n,r,s:r>=5?2:n?1:v?(ids.length?1:2):0}}
function lpStand(F,pk,alle){const l=F[2].map(x=>lpItem(x,pk,alle)).filter(Boolean),n=l.reduce((a,x)=>a+x.n,0),r=l.reduce((a,x)=>a+x.r,0),s=l.reduce((a,x)=>a+x.s,0);return{l,n,r,p:l.length?Math.round(s/(2*l.length)*100):0,q:n>=10?r/n:null}}
function lpAmpel(S){return S.q==null?(S.p?'🔵':'⚪'):S.q>=.8?'🟢':S.q>=.6?'🟡':'🔴'}
function lpStufe(D){const k=klasse();let i=D.st.findIndex(s=>s.k.includes(k));return i<0?D.st.length-1:i}
function lpFach(id,pk,alle,i){const D=lpD()[id],s=D.st[i==null?lpStufe(D):i],l=s.f.map(F=>lpStand(F,pk,alle));return{s,l,p:Math.round(l.reduce((a,x)=>a+x.p,0)/l.length)}}
async function lehrplanPage(f){
  setNav('home');const D=lpD(),s=D[f]&&SUBJ.find(x=>x.id===f),h0=location.hash;let pk=[];if(!lpPacks.d){app().innerHTML='<p class="lead" style="text-align:center;padding:60px 0">Lehrplan wird geöffnet …</p>';pk=await lpPacks();if(pk.length)lpPacks.d=pk;if(location.hash!==h0)return}else pk=lpPacks.d;
  const alle=lbAlle();lpItem.v=lpSeen();const kl=klasse(),hin=`<details class="lpq"><summary>ℹ️ Woher kommt die Einteilung?</summary><p>${f&&D[f]?`Grundlage: ${D[f].q}, <a href="https://lehrplannavigator.nrw.de/sekundarstufe-i/realschule" target="_blank" rel="noopener">Lehrplannavigator NRW</a>.`:'Grundlage sind die Lehrpläne im <a href="https://lehrplannavigator.nrw.de/sekundarstufe-i/realschule" target="_blank" rel="noopener">Lehrplannavigator NRW</a>, vor allem für die Realschule.'} Die Texte hier sind stark gekürzt und in einfachen Worten. In welcher Reihenfolge etwas drankommt, entscheidet deine Schule. An Gymnasium, Haupt- und Gesamtschule kann manches anders verteilt sein.</p></details>`,leg='<p class="hint lpl">⚪ neu · 🔵 angefangen · 🟢 sitzt · 🟡 fast · 🔴 noch üben</p>';
  if(!s){app().innerHTML=`<a class="back" href="#/">← Start</a><h1>📋 Lehrplan NRW</h1><p class="lead">Was in Klasse ${kl} in jedem Fach drankommt – und wie weit du bist. <a href="#/klasse" style="color:var(--ac)">Klasse ändern</a></p>${kl>10?'<div class="tip">Der Plan hier geht bis Klasse 10. Für die Oberstufe nutze Endlos-Training, Rechenweg und die KI-Pakete.</div>':''}${Object.keys(D).map(k=>{const b=SUBJ.find(x=>x.id===k),o=lpFach(k,pk,alle);return `<a class="lpf" style="--c:${b.color}" href="#/lehrplan/${k}"><i>${b.icon}</i><div><b>${b.name}</b><small>${o.s.t} · ${o.s.f.length} Bereiche ${o.l.map(lpAmpel).join('')}</small><span class="lpb"><i><u style="width:${o.p}%"></u></i><b>${o.p} %</b></span></div></a>`}).join('')}${leg}<p class="hint">Französisch, Spanisch und Latein haben eigene Seiten mit Wörtern, Bildern und Verben. Eine Lehrplan-Einteilung gibt es dafür hier noch nicht.</p>${hin}`;return}
  const ci=lpStufe(D[f]);app().innerHTML=`<a class="back" href="#/lehrplan">← Lehrplan</a><header class="shead" style="--c:${s.color}"><span>${s.icon}</span><div><h1>${s.name}</h1><small>Lehrplan NRW · du bist in Klasse ${kl}</small></div></header>${D[f].st.map((t,i)=>{const o=lpFach(f,pk,alle,i);return `<h2 class="lph">${t.t}${i===ci?' <em>deine Stufe</em>':''}</h2>${t.f.map((F,j)=>{const S=o.l[j];return `<details class="chap lpc" style="--c:${s.color}" data-k="${i}_${j}"><summary><span>${lpAmpel(S)} ${F[0]}</span><small>${S.p} %</small></summary><p class="lpt">${F[1]}</p>${S.n>=10?`<p class="lpt"><b>${Math.round(S.q*100)} %</b> von ${S.n} Antworten waren richtig.</p>`:''}${S.l.map(x=>`<a class="row" href="${x.h||'#'}"${x.pk&&!x.h?` data-pk="${esc(x.pk)}"`:''}><span>${x.i} ${esc(x.t)}</span><em>${x.s===2?'✅':x.s?'🔵':x.pk&&!x.h?'➕':'▶'}</em></a>`).join('')}${S.l.length<3?'<p class="lpt hint">Dazu hat die App noch wenig Eigenes. Hier hilft das Internet oder ein KI-Paket:</p>':''}<div class="chips lpn"><a class="chip" href="#/explain/${f}?q=${encodeURIComponent(F[3])}">📖 Erklärung</a><a class="chip" href="#/online/${f}?q=${encodeURIComponent(F[3])}">🌐 Übungen</a><a class="chip" href="#/ki/${f}">🤖 KI-Paket</a></div></details>`}).join('')}`}).join('')}${leg}<div class="row2"><a class="btn" href="#/quiz/${f}">🎯 Quiz</a><a class="btn" href="#/arbeit/neu/${f}">📝 Klassenarbeit planen</a></div>${hin}`;
  const au=lehrplanPage.o||(lehrplanPage.o={});document.querySelectorAll('.lpc').forEach(e=>{const k=f+e.dataset.k;if(au[k])e.open=true;e.ontoggle=()=>{au[k]=e.open}});document.querySelectorAll('[data-pk]').forEach(a=>a.onclick=async e=>{e.preventDefault();a.querySelector('em').textContent='⏳';try{go('#/t/'+await lpHol(a.dataset.pk))}catch(x){a.querySelector('em').textContent='⚠️';alert('Das Paket konnte nicht geladen werden.')}})}
function lpKarte(id){const D=lpD()[id];if(!D)return'';const s=D.st[lpStufe(D)];return `<div class="acts lbk plus"><a class="act" href="#/lehrplan/${id}">📋<b>Lehrplan NRW</b></a><a class="act" href="#/arbeit/neu/${id}">📝<b>Klassenarbeit</b></a><a class="act" href="#/referat">🎤<b>Referat</b></a><a class="act" href="#/fehler">📕<b>Fehlerheft</b></a></div>`}
