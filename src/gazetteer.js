/* NewsGR gazetteer — countries + major world cities with coordinates.
 * Compact pipe-delimited tables: Name|ISO2|lat|lng  (cities add nothing more).
 * Used by geo.js to turn article text into a map pin. */

const COUNTRIES_RAW = `Afghanistan|AF|33.9|67.7
Albania|AL|41.2|20.2
Algeria|DZ|28.0|1.7
Argentina|AR|-38.4|-63.6
Armenia|AM|40.1|45.0
Australia|AU|-25.3|133.8
Austria|AT|47.5|14.6
Azerbaijan|AZ|40.1|47.6
Bangladesh|BD|23.7|90.4
Belarus|BY|53.7|27.95
Belgium|BE|50.5|4.5
Bolivia|BO|-16.3|-63.6
Bosnia and Herzegovina|BA|43.9|17.7
Brazil|BR|-14.2|-51.9
Bulgaria|BG|42.7|25.5
Canada|CA|56.1|-106.3
Chile|CL|-35.7|-71.5
China|CN|35.9|104.2
Colombia|CO|4.6|-74.1
Croatia|HR|45.1|15.2
Cuba|CU|21.5|-77.8
Cyprus|CY|35.1|33.4
Czechia|CZ|49.8|15.5
Denmark|DK|56.3|9.5
Egypt|EG|26.8|30.8
Estonia|EE|58.6|25.0
Ethiopia|ET|9.1|40.5
Finland|FI|61.9|25.7
France|FR|46.2|2.2
Georgia|GE|42.3|43.4
Germany|DE|51.2|10.5
Ghana|GH|7.96|-1.0
Greece|GR|39.1|21.8
Hungary|HU|47.2|19.5
Iceland|IS|64.96|-19.0
India|IN|20.6|78.96
Indonesia|ID|-0.8|113.9
Iran|IR|32.4|53.7
Iraq|IQ|33.2|43.7
Ireland|IE|53.1|-7.7
Israel|IL|31.0|34.9
Italy|IT|41.9|12.6
Jamaica|JM|18.1|-77.3
Japan|JP|36.2|138.3
Jordan|JO|30.6|36.2
Kazakhstan|KZ|48.0|66.9
Kenya|KE|0.02|37.9
Kuwait|KW|29.3|47.5
Latvia|LV|56.9|24.6
Lebanon|LB|33.9|35.9
Libya|LY|26.3|17.2
Lithuania|LT|55.2|23.9
Luxembourg|LU|49.8|6.1
Malaysia|MY|4.2|101.98
Mali|ML|17.6|-4.0
Malta|MT|35.9|14.4
Mexico|MX|23.6|-102.6
Moldova|MD|47.4|28.4
Mongolia|MN|46.9|103.8
Montenegro|ME|42.7|19.4
Morocco|MA|31.8|-7.1
Mozambique|MZ|-18.7|35.5
Myanmar|MM|21.9|95.96
Nepal|NP|28.4|84.1
Netherlands|NL|52.1|5.3
New Zealand|NZ|-40.9|174.9
Nigeria|NG|9.1|8.7
North Korea|KP|40.3|127.5
Norway|NO|60.5|8.5
Pakistan|PK|30.4|69.3
Panama|PA|8.5|-80.8
Paraguay|PY|-23.4|-58.4
Peru|PE|-9.2|-75.0
Philippines|PH|12.9|121.8
Poland|PL|51.9|19.1
Portugal|PT|39.4|-8.2
Qatar|QA|25.4|51.2
Romania|RO|45.9|24.97
Russia|RU|61.5|105.3
Saudi Arabia|SA|23.9|45.1
Senegal|SN|14.5|-14.5
Serbia|RS|44.0|21.0
Singapore|SG|1.35|103.8
Slovakia|SK|48.7|19.7
Slovenia|SI|46.2|14.99
Somalia|SO|5.2|46.2
South Africa|ZA|-30.6|22.9
South Korea|KR|35.9|127.8
Spain|ES|40.5|-3.7
Sri Lanka|LK|7.9|80.8
Sudan|SD|12.9|30.2
Sweden|SE|60.1|18.6
Switzerland|CH|46.8|8.2
Syria|SY|34.8|38.99
Taiwan|TW|23.7|121.0
Tanzania|TZ|-6.4|35.0
Thailand|TH|15.9|100.99
Tunisia|TN|33.9|9.6
Turkey|TR|38.96|35.2
Uganda|UG|1.4|32.3
Ukraine|UA|48.4|31.2
United Arab Emirates|AE|23.4|53.8
United Kingdom|GB|55.4|-3.4
United States|US|37.1|-95.7
Uruguay|UY|-32.5|-55.8
Uzbekistan|UZ|41.4|64.6
Vatican City|VA|41.9|12.45
Venezuela|VE|6.4|-66.6
Vietnam|VN|14.1|108.3
Yemen|YE|15.6|48.5
Zambia|ZM|-13.1|27.8
Zimbabwe|ZW|-19.0|29.2
Ivory Coast|CI|7.54|-5.55
DR Congo|CD|-4.0|21.8
Ecuador|EC|-1.8|-78.2
Guatemala|GT|15.8|-90.2
Honduras|HN|15.2|-86.2
El Salvador|SV|13.8|-88.9
Nicaragua|NI|12.9|-85.2
Costa Rica|CR|9.7|-83.8
Dominican Republic|DO|18.7|-70.2
Haiti|HT|18.9|-72.3
Fiji|FJ|-17.7|178.1
Papua New Guinea|PG|-6.3|143.9
Cambodia|KH|12.6|105.0
Laos|LA|19.9|-102.5
Brunei|BN|4.5|114.7
Bhutan|BT|27.5|90.4
Maldives|MV|3.2|73.2
Azerbaijan|AZ|40.1|47.6
Kosovo|XK|42.6|20.9
Palestine|PS|31.9|35.2
Rwanda|RW|-1.9|29.9
Burundi|BI|-3.4|29.9
Uganda|UG|1.4|32.3
Malawi|MW|-13.3|34.3
Botswana|BW|-22.3|24.7
Namibia|NA|-22.9|18.5
Lesotho|LS|-29.6|28.2
Eswatini|SZ|-26.5|31.5
Mauritius|MU|-20.3|57.6
Madagascar|MG|-18.8|46.9
Burkina Faso|BF|12.2|-1.6
Niger|NE|17.6|8.1
Chad|TD|15.5|18.7
Cameroon|CM|7.4|12.4
Gabon|GA|-0.8|11.6
Benin|BJ|9.3|2.3
Togo|TG|8.6|0.8
Liberia|LR|6.4|-9.4
Sierra Leone|SL|8.5|-11.8
Guinea|GN|9.9|-9.7
Mauritania|MR|21.0|-10.9
Eritrea|ER|15.2|39.8
Djibouti|DJ|11.8|42.6
Angola|AO|-11.2|17.9
Congo|CG|-0.2|15.8
Oman|OM|21.5|55.9
Bahrain|BH|26.0|50.6
Afghanistan|AF|33.9|67.7`;

const CITIES_RAW = `Athens|GR|37.98|23.73
Thessaloniki|GR|40.64|22.94
Patras|GR|38.25|21.73
Heraklion|GR|35.34|25.13
Piraeus|GR|37.94|23.65
Chania|GR|35.51|24.02
Crete|GR|35.2|24.8
Santorini|GR|36.46|25.38
Mykonos|GR|37.45|25.33
Rhodes|GR|36.43|28.23
Syros|GR|37.45|24.9
Lesbos|GR|39.1|26.3
Epidaurus|GR|37.6|23.47
Antikythera|GR|35.87|23.3
Baltimore|US|39.29|-76.61
Cairns|AU|-16.92|145.77
Jeddah|SA|21.49|39.19
El Fasher|SD|13.62|24.35
Washington|US|38.9|-77.04
New York|US|40.71|-74.0
Los Angeles|US|34.05|-118.24
San Francisco|US|37.77|-122.42
Chicago|US|41.88|-87.63
Houston|US|29.76|-95.37
Miami|US|25.76|-80.19
Seattle|US|47.61|-122.33
Boston|US|42.36|-71.06
Atlanta|US|33.75|-84.39
Dallas|US|32.78|-96.8
Denver|US|39.74|-104.99
Detroit|US|42.33|-83.05
Philadelphia|US|39.95|-75.17
Phoenix|US|33.45|-112.07
San Diego|US|32.72|-117.16
Las Vegas|US|36.17|-115.14
Honolulu|US|21.31|-157.86
Anchorage|US|61.22|-149.9
London|GB|51.51|-0.13
Manchester|GB|53.48|-2.24
Birmingham|GB|52.49|-1.9
Glasgow|GB|55.86|-4.25
Edinburgh|GB|55.95|-3.19
Liverpool|GB|53.41|-2.98
Leeds|GB|53.8|-1.55
Cardiff|GB|51.48|-3.18
Belfast|GB|54.6|-5.93
Paris|FR|48.86|2.35
Marseille|FR|43.3|5.37
Lyon|FR|45.76|4.84
Nice|FR|43.71|7.26
Berlin|DE|52.52|13.4
Munich|DE|48.14|11.58
Frankfurt|DE|50.11|8.68
Hamburg|DE|53.55|9.99
Brussels|BE|50.85|4.35
Antwerp|BE|51.22|4.4
Amsterdam|NL|52.37|4.9
Rotterdam|NL|51.92|4.48
Rome|IT|41.9|12.5
Milan|IT|45.46|9.19
Naples|IT|40.85|14.27
Venice|IT|45.44|12.32
Turin|IT|45.07|7.69
Madrid|ES|40.42|-3.7
Barcelona|ES|41.39|2.17
Valencia|ES|39.47|-0.38
Seville|ES|37.39|-5.98
Lisbon|PT|38.72|-9.14
Porto|PT|41.15|-8.61
Dublin|IE|53.35|-6.26
Geneva|CH|46.2|6.14
Zurich|CH|47.38|8.54
Bern|CH|46.95|7.45
Vienna|AT|48.21|16.37
Warsaw|PL|52.23|21.01
Krakow|PL|50.06|19.94
Gdansk|PL|54.35|18.65
Prague|CZ|50.08|14.44
Budapest|HU|47.5|19.04
Bucharest|RO|44.43|26.1
Sofia|BG|42.7|23.32
Belgrade|RS|44.79|20.45
Sarajevo|BA|43.86|18.41
Zagreb|HR|45.81|15.98
Ljubljana|SI|46.06|14.51
Bratislava|SK|48.15|17.11
Kyiv|UA|50.45|30.52
Lviv|UA|49.84|24.03
Odesa|UA|46.48|30.72
Kharkiv|UA|49.99|36.23
Dnipro|UA|48.46|35.05
Donetsk|UA|48.02|37.8
Mariupol|UA|47.1|37.55
Moscow|RU|55.76|37.62
Saint Petersburg|RU|59.93|30.34
Volgograd|RU|48.71|44.51
Novosibirsk|RU|55.01|82.93
Yekaterinburg|RU|56.84|60.65
Kazan|RU|55.79|49.12
Minsk|BY|53.9|27.57
Chisinau|MD|47.01|28.86
Tirana|AL|41.33|19.82
Skopje|MK|41.99|21.43
Podgorica|ME|42.44|19.26
Pristina|XK|42.66|21.16
Istanbul|TR|41.01|28.98
Ankara|TR|39.93|32.86
Izmir|TR|38.42|27.14
Antalya|TR|36.9|30.69
Cairo|EG|30.04|31.24
Alexandria|EG|31.2|29.92
Giza|EG|30.01|31.21
Jerusalem|IL|31.77|35.21
Tel Aviv|IL|32.08|34.78
Haifa|IL|32.79|34.99
Gaza|PS|31.5|34.47
Ramallah|PS|31.9|35.2
Beirut|LB|33.89|35.5
Damascus|SY|33.51|36.29
Aleppo|SY|36.2|37.13
Homs|SY|34.73|36.72
Baghdad|IQ|33.31|43.68
Mosul|IQ|36.34|43.13
Basra|IQ|30.51|47.81
Erbil|IQ|36.19|44.01
Tehran|IR|35.69|51.39
Isfahan|IR|32.65|51.67
Mashhad|IR|36.3|59.6
Tabriz|IR|38.08|46.29
Riyadh|SA|24.71|46.68
Jeddah|SA|21.49|39.19
Mecca|SA|21.39|39.86
Medina|SA|24.47|39.61
Dubai|AE|25.2|55.27
Abu Dhabi|AE|24.45|54.38
Sharjah|AE|25.34|55.42
Doha|QA|25.29|51.53
Kuwait City|KW|29.38|47.99
Manama|BH|26.23|50.59
Muscat|OM|23.59|58.41
Sanaa|YE|15.35|44.21
Aden|YE|12.79|45.04
Amman|JO|31.95|35.91
Kabul|AF|34.53|69.17
Kandahar|AF|31.61|65.71
Islamabad|PK|33.68|73.05
Karachi|PK|24.86|67.0
Lahore|PK|31.55|74.34
Peshawar|PK|34.02|71.54
Quetta|PK|30.18|66.98
New Delhi|IN|28.61|77.21
Mumbai|IN|19.08|72.88
Bangalore|IN|12.97|77.59
Bengaluru|IN|12.97|77.59
Chennai|IN|13.08|80.27
Kolkata|IN|22.57|88.36
Hyderabad|IN|17.39|78.49
Pune|IN|18.52|73.86
Ahmedabad|IN|23.02|72.57
Jaipur|IN|26.91|75.79
Lucknow|IN|26.85|80.95
Srinagar|IN|34.08|74.8
Kathmandu|NP|27.72|85.32
Dhaka|BD|23.81|90.41
Chittagong|BD|22.36|91.78
Colombo|LK|6.93|79.85
Thimphu|BT|27.47|89.64
Male|MV|4.17|73.51
Beijing|CN|39.9|116.41
Shanghai|CN|31.23|121.47
Guangzhou|CN|23.13|113.26
Shenzhen|CN|22.54|114.06
Chengdu|CN|30.57|104.07
Wuhan|CN|30.59|114.31
Chongqing|CN|29.43|106.91
Xian|CN|34.34|108.94
Hong Kong|CN|22.32|114.17
Macau|CN|22.2|113.54
Urumqi|CN|43.83|87.62
Lhasa|CN|29.65|91.14
Harbin|CN|45.8|126.53
Taipei|TW|25.03|121.57
Kaohsiung|TW|22.63|120.3
Tokyo|JP|35.68|139.69
Osaka|JP|34.69|135.5
Sapporo|JP|43.06|141.35
Hiroshima|JP|34.39|132.46
Nagasaki|JP|32.75|129.88
Kyoto|JP|35.01|135.77
Seoul|KR|37.57|126.98
Busan|KR|35.18|129.08
Incheon|KR|37.46|126.71
Pyongyang|KP|39.02|125.75
Ulaanbaatar|MN|47.89|106.91
Bangkok|TH|13.76|100.5
Chiang Mai|TH|18.79|98.98
Phuket|TH|7.88|98.39
Hanoi|VN|21.03|105.85
Ho Chi Minh City|VN|10.82|106.63
Da Nang|VN|16.05|108.2
Haiphong|VN|20.84|106.68
Phnom Penh|KH|11.56|104.92
Vientiane|LA|17.97|102.63
Yangon|MM|16.85|96.2
Naypyidaw|MM|19.76|96.08
Mandalay|MM|21.96|96.08
Kuala Lumpur|MY|3.14|101.69
Putrajaya|MY|2.93|101.69
Singapore|SG|1.35|103.82
Jakarta|ID|-6.21|106.85
Surabaya|ID|-7.25|112.75
Bali|ID|-8.34|115.09
Bandung|ID|-6.91|107.61
Manila|PH|14.6|120.98
Cebu|PH|10.32|123.89
Davao|PH|7.19|125.46
Bandar Seri Begawan|BN|4.9|114.94
Dili|TL|-8.56|125.58
Tashkent|UZ|41.3|69.24
Samarkand|UZ|39.65|66.96
Almaty|KZ|43.24|76.89
Astana|KZ|51.13|71.43
Bishkek|KG|42.87|74.59
Dushanbe|TJ|38.56|68.77
Ashgabat|TM|37.96|58.33
Baku|AZ|40.41|49.87
Yerevan|AM|40.18|44.51
Tbilisi|GE|41.72|44.79
Sydney|AU|-33.87|151.21
Melbourne|AU|-37.81|144.96
Canberra|AU|-35.28|149.13
Brisbane|AU|-27.47|153.03
Perth|AU|-31.95|115.86
Adelaide|AU|-34.93|138.6
Darwin|AU|-12.46|130.84
Hobart|AU|-42.88|147.33
Wellington|NZ|-41.29|174.78
Auckland|NZ|-36.85|174.76
Christchurch|NZ|-43.53|172.64
Suva|FJ|-18.14|178.44
Port Moresby|PG|-9.44|147.18
Toronto|CA|43.65|-79.38
Vancouver|CA|49.28|-123.12
Ottawa|CA|45.42|-75.7
Montreal|CA|45.5|-73.57
Calgary|CA|51.05|-114.07
Edmonton|CA|53.55|-113.49
Winnipeg|CA|49.9|-97.14
Quebec City|CA|46.81|-71.21
Halifax|CA|44.65|-63.57
Mexico City|MX|19.43|-99.13
Guadalajara|MX|20.66|-103.35
Monterrey|MX|25.69|-100.32
Tijuana|MX|32.51|-117.04
Puebla|MX|19.04|-98.21
Havana|CU|23.11|-82.37
Kingston|JM|18.01|-76.8
Port-au-Prince|HT|18.54|-72.34
Santo Domingo|DO|18.49|-69.93
San Juan|PR|18.47|-66.11
Panama City|PA|8.98|-79.52
Guatemala City|GT|14.63|-90.51
San Salvador|SV|13.69|-89.22
Managua|NI|12.11|-86.24
San Jose|CR|9.93|-84.08
Tegucigalpa|HN|14.07|-87.19
Bogota|CO|4.71|-74.07
Medellin|CO|6.24|-75.58
Cali|CO|3.45|-76.53
Barranquilla|CO|10.96|-74.8
Caracas|VE|10.48|-66.9
Maracaibo|VE|10.65|-71.64
Quito|EC|-0.18|-78.47
Guayaquil|EC|-2.17|-79.92
Lima|PE|-12.05|-77.04
Arequipa|PE|-16.41|-71.54
Cusco|PE|-13.53|-71.97
La Paz|BO|-16.5|-68.15
Santa Cruz|BO|-17.78|-63.18
Asuncion|PY|-25.26|-57.58
Santiago|CL|-33.45|-70.67
Valparaiso|CL|-33.05|-71.62
Buenos Aires|AR|-34.6|-58.38
Cordoba|AR|-31.42|-64.18
Rosario|AR|-32.95|-60.65
Mendoza|AR|-32.89|-68.83
Montevideo|UY|-34.9|-56.16
Brasilia|BR|-15.79|-47.88
Rio de Janeiro|BR|-22.91|-43.17
Sao Paulo|BR|-23.55|-46.63
Recife|BR|-8.05|-34.88
Salvador|BR|-12.97|-38.51
Fortaleza|BR|-3.73|-38.53
Manaus|BR|-3.12|-60.02
Porto Alegre|BR|-30.03|-51.23
Curitiba|BR|-25.43|-49.27
Belo Horizonte|BR|-19.92|-43.94
Georgetown|GY|6.8|-58.16
Paramaribo|SR|5.85|-55.2
Cayenne|GF|4.94|-52.33
Stanley|FK|-51.7|-57.85
Nuuk|GL|64.18|-51.72
Reykjavik|IS|64.15|-21.94
Oslo|NO|59.91|10.75
Stockholm|SE|59.33|18.07
Helsinki|FI|60.17|24.94
Copenhagen|DK|55.68|12.57
Tallinn|EE|59.44|24.75
Riga|LV|56.95|24.11
Vilnius|LT|54.69|25.28
Valletta|MT|35.9|14.51
Nicosia|CY|35.19|33.38
Gibraltar|GI|36.14|-5.35
Monaco|MC|43.74|7.42
Luxembourg City|LU|49.61|6.13
Andorra la Vella|AD|42.51|1.52
San Marino|SM|43.94|12.46
Vaduz|LI|47.14|9.52
Valletta|MT|35.9|14.51
Tripoli|LY|32.89|13.19
Tunis|TN|36.8|10.18
Algiers|DZ|36.75|3.06
Rabat|MA|34.02|-6.84
Casablanca|MA|33.57|-7.59
Marrakesh|MA|31.63|-7.99
Dakar|SN|14.72|-17.47
Bamako|ML|12.64|-8.0
Ouagadougou|BF|12.37|-1.52
Niamey|NE|13.51|2.11
N'Djamena|TD|12.13|15.06
Nouakchott|MR|18.09|-15.95
Conakry|GN|9.64|-13.58
Freetown|SL|8.48|-13.23
Monrovia|LR|6.3|-10.8
Abidjan|CI|5.36|-4.01
Accra|GH|5.6|-0.19
Kumasi|GH|6.69|-1.62
Lome|TG|6.17|1.23
Porto-Novo|BJ|6.5|2.6
Cotonou|BJ|6.37|2.39
Yaounde|CM|3.85|11.5
Douala|CM|4.05|9.77
Libreville|GA|0.39|9.45
Brazzaville|CG|-4.26|15.24
Kinshasa|CD|-4.44|15.27
Luanda|AO|-8.84|13.23
Nairobi|KE|-1.29|36.82
Mombasa|KE|-4.04|39.67
Addis Ababa|ET|9.03|38.74
Mogadishu|SO|2.05|45.32
Asmara|ER|15.33|38.93
Djibouti|DJ|11.59|43.15
Kampala|UG|0.35|32.58
Kigali|RW|-1.94|30.06
Bujumbura|BI|-3.38|29.36
Dar es Salaam|TZ|-6.79|39.21
Dodoma|TZ|-6.16|35.75
Zanzibar|TZ|-6.16|39.2
Khartoum|SD|15.5|32.56
Juba|SS|4.85|31.58
Johannesburg|ZA|-26.2|28.05
Cape Town|ZA|-33.92|18.42
Pretoria|ZA|-25.75|28.19
Durban|ZA|-29.86|31.02
Bloemfontein|ZA|-29.09|26.21
Harare|ZW|-17.83|31.05
Lusaka|ZM|-15.39|28.32
Maputo|MZ|-25.97|32.57
Windhoek|NA|-22.56|17.07
Gaborone|BW|-24.63|25.92
Maseru|LS|-29.31|27.48
Mbabane|SZ|-26.32|31.14
Antananarivo|MG|-18.88|47.51
Port Louis|MU|-20.16|57.5
Victoria|SC|-4.62|55.45
Moroni|KM|-11.71|43.24
Sao Tome|ST|0.34|6.73
Malabo|GQ|3.75|8.78
Bangui|CF|4.39|18.56
N'Djamena|TD|12.13|15.06
Juba|SS|4.85|31.58
Gaza City|PS|31.5|34.47
West Bank|PS|31.95|35.2
Tel Aviv|IL|32.08|34.78`;

/* Common aliases → canonical name (must exist in one of the tables). */
const ALIASES = {
  'u.s.': 'United States', 'u.s.a.': 'United States', usa: 'United States',
  us: 'United States', america: 'United States', 'united states of america': 'United States',
  'washington dc': 'Washington', 'washington d.c.': 'Washington',
  uk: 'United Kingdom', 'u.k.': 'United Kingdom', britain: 'United Kingdom',
  'great britain': 'United Kingdom', england: 'United Kingdom',
  scotland: 'United Kingdom', wales: 'United Kingdom',
  'northern ireland': 'United Kingdom',
  uae: 'United Arab Emirates', 'u.a.e.': 'United Arab Emirates',
  'south korea': 'South Korea', 'republic of korea': 'South Korea',
  'north korea': 'North Korea', dprk: 'North Korea',
  'czech republic': 'Czechia', holland: 'Netherlands',
  'ivory coast': 'Ivory Coast', "cote d'ivoire": 'Ivory Coast',
  'cape verde': 'Cabo Verde', 'east timor': 'Timor-Leste',
  'burma': 'Myanmar', 'russian federation': 'Russia',
  vatican: 'Vatican City', 'holy see': 'Vatican City',
  'dr congo': 'DR Congo', drc: 'DR Congo',
  'democratic republic of the congo': 'DR Congo',
  'democratic republic of congo': 'DR Congo',
  'republic of congo': 'Congo', 'congo-brazzaville': 'Congo',
  'hong kong sar': 'Hong Kong', 'macau sar': 'Macau',
  'st petersburg': 'Saint Petersburg',
  'sao paulo': 'Sao Paulo', 'são paulo': 'Sao Paulo',
  'rio': 'Rio de Janeiro',
  'bombay': 'Mumbai', 'calcutta': 'Kolkata', 'madras': 'Chennai',
  'peking': 'Beijing', 'kiev': 'Kyiv', 'odessa': 'Odesa',
  'lviv': 'Lviv', 'kharkov': 'Kharkiv',
  'nyc': 'New York', 'new york city': 'New York',
  la: 'Los Angeles', 'los angeles': 'Los Angeles',
  'mexico city': 'Mexico City',
  'ho chi minh': 'Ho Chi Minh City', saigon: 'Ho Chi Minh City',
  'phnom penh': 'Phnom Penh',
  'kuala lumpur': 'Kuala Lumpur',
  'abu dhabi': 'Abu Dhabi',
  'tel aviv': 'Tel Aviv',
  'gaza strip': 'Gaza',
  'west bank': 'West Bank',
  'addis ababa': 'Addis Ababa',
  'dar es salaam': 'Dar es Salaam',
  'port-au-prince': 'Port-au-Prince',
  'port of spain': 'Port of Spain',
  'san jose': 'San Jose',
  'san salvador': 'San Salvador',
  'santo domingo': 'Santo Domingo',
  'santiago de chile': 'Santiago',
  'buenos aires': 'Buenos Aires',
  'sao tome': 'Sao Tome',
  'n djamena': "N'Djamena",
};

function parse(raw, type) {
  const out = [];
  const seen = new Set();
  for (const line of raw.split('\n')) {
    const parts = line.split('|');
    if (parts.length < 4) continue;
    const [name, cc, lat, lng] = parts;
    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ name, cc, lat: parseFloat(lat), lng: parseFloat(lng), type });
  }
  return out;
}

const COUNTRIES = parse(COUNTRIES_RAW, 'country');
const CITIES = parse(CITIES_RAW, 'city');

const PLACES = [];
const LOOKUP = new Map();

for (const p of [...CITIES, ...COUNTRIES]) {
  const key = p.name.toLowerCase();
  if (!LOOKUP.has(key)) {
    LOOKUP.set(key, p);
    PLACES.push(p);
  }
}
for (const [alias, canonical] of Object.entries(ALIASES)) {
  const target = LOOKUP.get(canonical.toLowerCase());
  if (target && !LOOKUP.has(alias)) {
    LOOKUP.set(alias, target);
    PLACES.push({ ...target, name: alias, aliasOf: target.name });
  }
}

/* One combined, case-insensitive matcher, longest names first so
 * "New York" wins over "York" and "Guinea" never shadows "Papua New Guinea". */
const names = [...LOOKUP.keys()].sort((a, b) => b.length - a.length);
const escaped = names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const MATCHER = new RegExp(`(?<![a-z])(${escaped.join('|')})(?![a-z])`, 'gi');

module.exports = { PLACES, LOOKUP, MATCHER, COUNTRIES };