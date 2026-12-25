// One song per line: year of the first release|artist|title. A line with # starts a pack.
const RAW = `#world
1956|Elvis Presley|Hound Dog
1957|Elvis Presley|Jailhouse Rock
1958|Chuck Berry|Johnny B. Goode
1960|Ray Charles|Georgia on My Mind
1961|Ben E. King|Stand By Me
1963|Johnny Cash|Ring of Fire
1964|The Animals|The House of the Rising Sun
1964|Roy Orbison|Oh, Pretty Woman
1965|The Rolling Stones|(I Can't Get No) Satisfaction
1965|James Brown|I Got You (I Feel Good)
1965|The Beatles|Yesterday
1966|The Beach Boys|Good Vibrations
1967|Aretha Franklin|Respect
1967|The Doors|Light My Fire
1967|Van Morrison|Brown Eyed Girl
1968|The Beatles|Hey Jude
1968|Steppenwolf|Born to Be Wild
1969|Neil Diamond|Sweet Caroline
1969|Creedence Clearwater Revival|Bad Moon Rising
1969|Frank Sinatra|My Way
1970|Simon & Garfunkel|Bridge Over Troubled Water
1970|Black Sabbath|Paranoid
1971|John Lennon|Imagine
1971|John Denver|Take Me Home, Country Roads
1971|Led Zeppelin|Stairway to Heaven
1971|Bill Withers|Ain't No Sunshine
1972|Elton John|Rocket Man
1972|Stevie Wonder|Superstition
1972|Deep Purple|Smoke on the Water
1973|Bob Dylan|Knockin' on Heaven's Door
1974|ABBA|Waterloo
1974|Lynyrd Skynyrd|Sweet Home Alabama
1975|Queen|Bohemian Rhapsody
1975|Bee Gees|Jive Talkin'
1976|ABBA|Dancing Queen
1976|Boston|More Than a Feeling
1976|Eagles|Hotel California
1977|Queen|We Will Rock You
1977|Bee Gees|Stayin' Alive
1977|Fleetwood Mac|Dreams
1977|David Bowie|Heroes
1978|Gloria Gaynor|I Will Survive
1978|Village People|Y.M.C.A.
1978|Earth, Wind & Fire|September
1978|Boney M.|Rasputin
1978|Toto|Hold the Line
1979|AC/DC|Highway to Hell
1979|Michael Jackson|Don't Stop 'Til You Get Enough
1979|The Buggles|Video Killed the Radio Star
1979|ABBA|Gimme! Gimme! Gimme!
1979|Pink Floyd|Another Brick in the Wall, Pt. 2
1980|Queen|Another One Bites the Dust
1980|AC/DC|Back in Black
1980|Blondie|Call Me
1980|ABBA|The Winner Takes It All
1981|Journey|Don't Stop Believin'
1981|Phil Collins|In the Air Tonight
1981|Soft Cell|Tainted Love
1982|Toto|Africa
1982|Survivor|Eye of the Tiger
1982|Michael Jackson|Billie Jean
1983|Eurythmics|Sweet Dreams (Are Made of This)
1983|The Police|Every Breath You Take
1983|Cyndi Lauper|Girls Just Want to Have Fun
1983|Bonnie Tyler|Total Eclipse of the Heart
1983|David Bowie|Let's Dance
1984|Wham!|Wake Me Up Before You Go-Go
1984|Prince|Purple Rain
1984|Bruce Springsteen|Born in the U.S.A.
1984|Alphaville|Forever Young
1984|Queen|Radio Ga Ga
1984|Modern Talking|You're My Heart, You're My Soul
1985|a-ha|Take On Me
1985|Tears for Fears|Everybody Wants to Rule the World
1985|Simple Minds|Don't You (Forget About Me)
1985|Dire Straits|Money for Nothing
1986|Bon Jovi|Livin' On a Prayer
1986|Europe|The Final Countdown
1987|Rick Astley|Never Gonna Give You Up
1987|Whitney Houston|I Wanna Dance with Somebody
1987|Guns N' Roses|Sweet Child O' Mine
1987|Michael Jackson|Smooth Criminal
1988|Tracy Chapman|Fast Car
1988|Bobby McFerrin|Don't Worry Be Happy
1989|Madonna|Like a Prayer
1989|Billy Joel|We Didn't Start the Fire
1990|MC Hammer|U Can't Touch This
1990|Sinéad O'Connor|Nothing Compares 2 U
1990|Depeche Mode|Enjoy the Silence
1991|Nirvana|Smells Like Teen Spirit
1991|R.E.M.|Losing My Religion
1991|Metallica|Nothing Else Matters
1991|Queen|The Show Must Go On
1992|Whitney Houston|I Will Always Love You
1992|Rage Against the Machine|Killing in the Name
1992|SNAP!|Rhythm Is a Dancer
1992|Radiohead|Creep
1993|Haddaway|What Is Love
1993|Corona|The Rhythm of the Night
1994|The Cranberries|Zombie
1994|Green Day|Basket Case
1995|Coolio|Gangsta's Paradise
1995|Oasis|Wonderwall
1995|Alanis Morissette|Ironic
1996|Spice Girls|Wannabe
1996|Fugees|Killing Me Softly With His Song
1997|Aqua|Barbie Girl
1997|The Verve|Bitter Sweet Symphony
1997|Natalie Imbruglia|Torn
1997|Hanson|MMMBop
1997|Backstreet Boys|Everybody (Backstreet's Back)
1997|Daft Punk|Around the World
1997|Céline Dion|My Heart Will Go On
1997|Chumbawamba|Tubthumping
1998|Britney Spears|...Baby One More Time
1998|Cher|Believe
1998|Goo Goo Dolls|Iris
1998|Eiffel 65|Blue (Da Ba Dee)
1998|Vengaboys|We Like to Party
1999|Backstreet Boys|I Want It That Way
1999|Santana|Smooth
1999|Red Hot Chili Peppers|Californication
1999|Lou Bega|Mambo No. 5
1999|Darude|Sandstorm
2000|Eminem|The Real Slim Shady
2000|Coldplay|Yellow
2000|Linkin Park|In the End
2000|Britney Spears|Oops!...I Did It Again
2000|*NSYNC|Bye Bye Bye
2000|Daft Punk|One More Time
2001|Kylie Minogue|Can't Get You Out of My Head
2001|Nickelback|How You Remind Me
2001|Shakira|Whenever, Wherever
2002|Eminem|Lose Yourself
2002|Avril Lavigne|Complicated
2002|Nelly|Hot in Herre
2003|Beyoncé|Crazy in Love
2003|The White Stripes|Seven Nation Army
2003|OutKast|Hey Ya!
2003|50 Cent|In Da Club
2003|Evanescence|Bring Me to Life
2003|The Killers|Mr. Brightside
2003|O-Zone|Dragostea Din Tei
2004|Green Day|Boulevard of Broken Dreams
2004|Usher|Yeah!
2004|Kelly Clarkson|Since U Been Gone
2005|Gorillaz|Feel Good Inc.
2005|Black Eyed Peas|My Humps
2005|The Pussycat Dolls|Don't Cha
2006|Gnarls Barkley|Crazy
2006|Shakira|Hips Don't Lie
2006|Amy Winehouse|Rehab
2006|Justin Timberlake|SexyBack
2006|Snow Patrol|Chasing Cars
2007|Rihanna|Umbrella
2007|Timbaland|The Way I Are
2007|MIKA|Grace Kelly
2007|Kanye West|Stronger
2008|Lady Gaga|Poker Face
2008|Coldplay|Viva La Vida
2008|Kings of Leon|Sex on Fire
2008|Katy Perry|I Kissed a Girl
2008|Beyoncé|Single Ladies (Put a Ring on It)
2008|Jason Mraz|I'm Yours
2009|Black Eyed Peas|I Gotta Feeling
2009|Lady Gaga|Bad Romance
2009|Kesha|TiK ToK
2009|Miley Cyrus|Party in the U.S.A.
2009|Stromae|Alors on danse
2010|Bruno Mars|Just the Way You Are
2010|Adele|Rolling in the Deep
2010|Katy Perry|Firework
2011|LMFAO|Party Rock Anthem
2011|Avicii|Levels
2011|Gotye|Somebody That I Used to Know
2011|Rihanna|We Found Love
2011|David Guetta|Titanium
2011|Carly Rae Jepsen|Call Me Maybe
2012|PSY|Gangnam Style
2012|Macklemore & Ryan Lewis|Thrift Shop
2012|Imagine Dragons|Radioactive
2012|Swedish House Mafia|Don't You Worry Child
2013|Daft Punk|Get Lucky
2013|Avicii|Wake Me Up
2013|Lorde|Royals
2013|Arctic Monkeys|Do I Wanna Know?
2013|Pharrell Williams|Happy
2013|Miley Cyrus|Wrecking Ball
2013|Hozier|Take Me to Church
2013|OneRepublic|Counting Stars
2014|Ed Sheeran|Thinking Out Loud
2014|Mark Ronson|Uptown Funk
2014|Sia|Chandelier
2014|Meghan Trainor|All About That Bass
2015|Adele|Hello
2015|Justin Bieber|Sorry
2015|The Weeknd|Can't Feel My Face
2015|Major Lazer|Lean On
2015|Drake|Hotline Bling
2015|Twenty One Pilots|Stressed Out
2016|Drake|One Dance
2016|Rag'n'Bone Man|Human
2016|The Chainsmokers|Closer
2016|Justin Timberlake|CAN'T STOP THE FEELING!
2017|Ed Sheeran|Shape of You
2017|Luis Fonsi|Despacito
2017|Dua Lipa|New Rules
2017|Imagine Dragons|Believer
2017|Camila Cabello|Havana
2017|Portugal. The Man|Feel It Still
2017|Kendrick Lamar|HUMBLE.
2018|Ariana Grande|thank u, next
2018|Lady Gaga|Shallow
2018|Drake|God's Plan
2018|Childish Gambino|This Is America
2018|Calvin Harris|One Kiss
2019|Billie Eilish|bad guy
2019|The Weeknd|Blinding Lights
2019|Tones And I|Dance Monkey
2019|Dua Lipa|Don't Start Now
2019|Harry Styles|Watermelon Sugar
2020|Dua Lipa|Levitating
2020|BTS|Dynamite
2020|Glass Animals|Heat Waves
2020|Joel Corry|Head & Heart
2021|Olivia Rodrigo|good 4 u
2021|Adele|Easy On Me
2021|Lil Nas X|INDUSTRY BABY
2021|The Kid LAROI|STAY
2021|Elton John|Cold Heart
2022|Harry Styles|As It Was
2022|Taylor Swift|Anti-Hero
2022|David Guetta|I'm Good (Blue)
2022|OneRepublic|I Ain't Worried
2022|Sam Smith|Unholy
2023|Miley Cyrus|Flowers
2023|Billie Eilish|What Was I Made For?
2023|Dua Lipa|Dance The Night
2023|Kylie Minogue|Padam Padam
2023|Kenya Grace|Strangers
2023|Tate McRae|greedy
2024|Sabrina Carpenter|Espresso
2024|Billie Eilish|BIRDS OF A FEATHER
2024|Chappell Roan|Good Luck, Babe!
2024|Shaboozey|A Bar Song (Tipsy)
2024|Benson Boone|Beautiful Things
2024|ROSÉ|APT.
2024|Hozier|Too Sweet
2024|Kendrick Lamar|Not Like Us
2025|Lady Gaga|Abracadabra
2025|Sabrina Carpenter|Manchild
2025|HUNTR/X|Golden
2025|Alex Warren|Ordinary
2025|Taylor Swift|The Fate of Ophelia
2025|Olivia Dean|Man I Need
2002|Robbie Williams|Feel
2003|Dido|White Flag
2003|Britney Spears|Toxic
2005|Daniel Powter|Bad Day
2005|Coldplay|Fix You
2006|P!nk|Who Knew
2007|Leona Lewis|Bleeding Love
2007|Timbaland|Apologize
2008|Estelle|American Boy
2008|Duffy|Mercy
2008|Taylor Swift|Love Story
2008|Rihanna|Disturbia
2008|P!nk|So What
2009|Owl City|Fireflies
2009|Train|Hey, Soul Sister
2010|Rihanna|Only Girl (In The World)
2010|Katy Perry|California Gurls
2010|Bruno Mars|Grenade
2010|Justin Bieber|Baby
2010|Hurts|Wonderful Life
2011|Adele|Someone Like You
2011|Maroon 5|Moves Like Jagger
2011|Coldplay|Paradise
2011|Lana Del Rey|Video Games
2011|One Direction|What Makes You Beautiful
2012|Bruno Mars|Locked Out of Heaven
2012|Alicia Keys|Girl on Fire
2012|Rihanna|Diamonds
2012|Taylor Swift|I Knew You Were Trouble
2013|John Legend|All of Me
2013|Katy Perry|Roar
2013|Bastille|Pompeii
2013|Ylvis|The Fox (What Does the Fox Say?)
2013|Vance Joy|Riptide
2014|Taylor Swift|Shake It Off
2014|Sam Smith|Stay With Me
2014|Coldplay|A Sky Full of Stars
2014|Ariana Grande|Problem
2015|Justin Bieber|Love Yourself
2015|Shawn Mendes|Stitches
2015|Lukas Graham|7 Years
2016|Twenty One Pilots|Heathens
2016|The Chainsmokers|Don't Let Me Down
2017|Ed Sheeran|Perfect
2017|Charlie Puth|Attention
2017|Harry Styles|Sign of the Times
2018|Ava Max|Sweet but Psycho
2018|Lewis Capaldi|Someone You Loved
2019|Ariana Grande|7 rings
2019|Taylor Swift|Cruel Summer
2019|Maroon 5|Memories
2020|Miley Cyrus|Midnight Sky
2020|The Weeknd|Save Your Tears
2020|24kGoldn|Mood
2021|Olivia Rodrigo|drivers license
2021|Ed Sheeran|Bad Habits
2021|Imagine Dragons|Enemy
2021|GAYLE|abcdefu
2022|Rosa Linn|SNAP
2022|Lizzo|About Damn Time
2022|Meghan Trainor|Made You Look
2023|Olivia Rodrigo|vampire
2023|Jung Kook|Seven
2023|Teddy Swims|Lose Control
2024|Sabrina Carpenter|Please Please Please
2024|Lady Gaga|Die With A Smile
2024|Lola Young|Messy
2024|Myles Smith|Stargazing
2024|Gigi Perez|Sailor Song
2024|Gracie Abrams|That's So True
2024|Post Malone|I Had Some Help
2024|Beyoncé|TEXAS HOLD 'EM
2025|Doechii|Anxiety
2025|Justin Bieber|DAISIES
2025|RAYE|WHERE IS MY HUSBAND!
2025|Ed Sheeran|Azizam
#de
1974|Udo Jürgens|Griechischer Wein
1976|Udo Jürgens|Aber bitte mit Sahne
1976|Jürgen Drews|Ein Bett im Kornfeld
1977|Udo Jürgens|Mit 66 Jahren
1980|Ideal|Blaue Augen
1981|Spider Murphy Gang|Skandal im Sperrbezirk
1981|Falco|Der Kommissar
1981|Joachim Witt|Goldener Reiter
1982|Trio|Da Da Da
1983|Nena|99 Luftballons
1983|Geier Sturzflug|Bruttosozialprodukt
1984|Herbert Grönemeyer|Männer
1985|Falco|Rock Me Amadeus
1988|Die Toten Hosen|Hier kommt Alex
1990|Matthias Reim|Verdammt, ich lieb' dich
1992|Die Fantastischen Vier|Die da
1993|Die Ärzte|Schrei nach Liebe
1995|Blümchen|Herz an Herz
1995|Fettes Brot|Nordisch by Nature
1996|Fettes Brot|Jein
1997|Tic Tac Toe|Warum
1997|Rammstein|Engel
1997|Rammstein|Du hast
1998|Die Ärzte|Männer sind Schweine
1998|Falco|Out of the Dark
1999|Echt|Du trägst keine Liebe in dir
2001|Rammstein|Sonne
2001|Seeed|Dickes B
2002|Herbert Grönemeyer|Mensch
2004|Juli|Perfekte Welle
2004|Silbermond|Symphonie
2005|Tokio Hotel|Durch den Monsun
2005|Fettes Brot|Emanuela
2005|Xavier Naidoo|Dieser Weg
2006|Deichkind|Remmidemmi
2007|DJ Ötzi|Ein Stern
2008|Peter Fox|Haus am See
2008|Peter Fox|Alles neu
2010|Unheilig|Geboren um zu leben
2010|Lena|Satellite
2011|Tim Bendzko|Nur noch kurz die Welt retten
2012|Die Toten Hosen|Tage wie diese
2012|Deichkind|Leider geil
2012|Cro|Easy
2013|Helene Fischer|Atemlos durch die Nacht
2014|Andreas Bourani|Auf uns
2014|Mark Forster|Au Revoir
2015|Namika|Lieblingsmensch
2015|AnnenMayKantereit|Oft gefragt
2016|257ers|Holz
2017|Bausa|Was du Liebe nennst
2019|Apache 207|Roller
2019|Juju|Vermissen
2022|Nina Chuba|Wildberry Lillet
2022|DJ Robin|Layla
2023|Ski Aggu|Friesenjung
2023|Udo Lindenberg|Komet
1970|Katja Ebstein|Wunder gibt es immer wieder
1975|Marianne Rosenberg|Er gehört zu mir
1979|Dschinghis Khan|Dschinghis Khan
1980|Peter Maffay|Über sieben Brücken mußt du gehn
1980|Roland Kaiser|Santa Maria
1980|Extrabreit|Hurra, hurra, die Schule brennt
1982|Nicole|Ein bißchen Frieden
1982|Markus|Ich will Spaß
1982|Hubert Kah|Sternenhimmel
1983|Udo Lindenberg|Sonderzug nach Pankow
1983|DÖF|Codo
1984|Herbert Grönemeyer|Flugzeuge im Bauch
1984|Nena|Irgendwie, irgendwo, irgendwann
1984|Klaus Lage|1000 und 1 Nacht (Zoom!)
1984|Howard Carpendale|Hello Again
1985|Erste Allgemeine Verunsicherung|Märchenprinz
1986|Rio Reiser|König von Deutschland
1986|Rio Reiser|Junimond
1988|Herbert Grönemeyer|Was soll das
1989|Westernhagen|Sexy
1991|Die Prinzen|Millionär
1993|Die Prinzen|Alles nur geklaut
1994|Lucilectric|Mädchen
1995|Pur|Abenteuerland
1996|Die Toten Hosen|Zehn kleine Jägermeister
1997|Freundeskreis|A-N-N-A
1997|Sabrina Setlur|Du liebst mich nicht
1998|Oli.P|Flugzeuge im Bauch
1998|Guildo Horn|Guildo hat euch lieb!
1999|Die Fantastischen Vier|MfG
1999|Xavier Naidoo|Sie sieht mich nicht
2002|Sportfreunde Stiller|Ein Kompliment
2003|Die Ärzte|Unrockbar
2003|Wir sind Helden|Müssen nur wollen
2004|Rammstein|Amerika
2004|Rosenstolz|Liebe ist alles
2004|Söhne Mannheims|Und wenn ein Lied
2004|Juli|Geile Zeit
2004|Annett Louisan|Das Spiel
2006|Silbermond|Das Beste
2006|Rosenstolz|Ich bin ich (Wir sind wir)
2007|Ich + Ich|Vom selben Stern
2007|Ich + Ich|Stark
2007|Die Ärzte|Junge
2007|Culcha Candela|Hamma!
2008|Rosenstolz|Gib mir Sonne
2008|Polarkreis 18|Allein allein
2009|Silbermond|Irgendwas bleibt
2009|Jan Delay|Oh Jonny
2011|Casper|So perfekt
2011|Kraftklub|Ich will nicht nach Berlin
2012|Max Herre|Wolke 7
2012|Marteria|Lila Wolken
2013|Adel Tawil|Lieder
2014|Marteria|Kids (2 Finger an den Kopf)
2014|Cro|Traum
2015|Sido|Astronaut
2015|Joris|Herz über Kopf
2016|Max Giesinger|80 Millionen
2016|Mark Forster|Wir sind groß
2016|Mark Forster|Chöre
2016|AnnenMayKantereit|Pocahontas
2017|Wincent Weiss|Feuerwerk
2019|Rammstein|Deutschland
2019|Shirin David|Gib ihm
2020|Electric Callboy|Hypa Hypa
2022|Peter Fox|Zukunft Pink
2023|Nina Chuba|Mangos mit Chili
2024|Zartmann|Tau mich auf
#oldies
1955|Little Richard|Tutti Frutti
1957|Jerry Lee Lewis|Great Balls of Fire
1957|The Everly Brothers|Bye Bye Love
1958|The Everly Brothers|All I Have to Do Is Dream
1960|The Shirelles|Will You Love Me Tomorrow
1961|Elvis Presley|Can't Help Falling in Love
1961|Del Shannon|Runaway
1961|The Tokens|The Lion Sleeps Tonight
1962|The Contours|Do You Love Me
1962|Little Eva|The Loco-Motion
1963|The Ronettes|Be My Baby
1963|The Beatles|She Loves You
1963|The Kingsmen|Louie Louie
1964|The Beatles|A Hard Day's Night
1964|The Kinks|You Really Got Me
1964|The Supremes|Baby Love
1964|The Temptations|My Girl
1965|The Beatles|Help!
1965|Nina Simone|Feeling Good
1965|Four Tops|I Can't Help Myself (Sugar Pie, Honey Bunch)
1965|The Who|My Generation
1965|Bob Dylan|Like a Rolling Stone
1965|The Byrds|Mr. Tambourine Man
1965|The Mamas & The Papas|California Dreamin'
1966|The Troggs|Wild Thing
1966|Percy Sledge|When a Man Loves a Woman
1966|The Monkees|I'm a Believer
1966|The Lovin' Spoonful|Summer in the City
1966|The Beatles|Yellow Submarine
1967|Procol Harum|A Whiter Shade of Pale
1967|The Turtles|Happy Together
1967|Frankie Valli|Can't Take My Eyes Off You
1967|Marvin Gaye|Ain't No Mountain High Enough
1967|The Beatles|All You Need Is Love
1967|Louis Armstrong|What a Wonderful World
1967|Scott McKenzie|San Francisco (Be Sure to Wear Flowers in Your Hair)
1968|Marvin Gaye|I Heard It Through the Grapevine
1968|Otis Redding|(Sittin' On) The Dock of the Bay
1968|The Foundations|Build Me Up Buttercup
1968|Simon & Garfunkel|Mrs. Robinson
1968|Mary Hopkin|Those Were the Days
1969|The Beatles|Come Together
1969|The Beatles|Here Comes the Sun
1969|Creedence Clearwater Revival|Proud Mary
1969|The Jackson 5|I Want You Back
1969|Elvis Presley|Suspicious Minds
1969|David Bowie|Space Oddity
1969|The Archies|Sugar, Sugar
1969|Shocking Blue|Venus
1970|The Beatles|Let It Be
1970|Mungo Jerry|In the Summertime
1970|Creedence Clearwater Revival|Have You Ever Seen the Rain
1970|The Jackson 5|ABC
1970|Elton John|Your Song
1971|Middle Of The Road|Chirpy Chirpy Cheep Cheep
1971|Rod Stewart|Maggie May
1971|Marvin Gaye|What's Going On
1971|Don McLean|American Pie
1971|The Rolling Stones|Brown Sugar
1972|Bill Withers|Lean on Me
1972|Neil Young|Heart of Gold
1972|Carly Simon|You're So Vain
1972|Elton John|Crocodile Rock
1973|The Rolling Stones|Angie
1973|Suzi Quatro|Can the Can
1973|Dolly Parton|Jolene
1974|George McCrae|Rock Your Baby
1974|Carl Douglas|Kung Fu Fighting
1974|Bachman-Turner Overdrive|You Ain't Seen Nothing Yet
1975|ABBA|Mamma Mia
1975|Rod Stewart|Sailing
1975|Hot Chocolate|You Sexy Thing
1975|10cc|I'm Not in Love
1976|ABBA|Money, Money, Money
1976|Smokie|Living Next Door to Alice
1976|Chicago|If You Leave Me Now
1977|Billy Joel|Just the Way You Are
1978|Blondie|Heart of Glass
1978|Gerry Rafferty|Baker Street
1978|Kate Bush|Wuthering Heights
1979|Supertramp|The Logical Song
1979|Cliff Richard|We Don't Talk Anymore
#neon
1981|Kim Wilde|Kids in America
1981|Olivia Newton-John|Physical
1981|The Human League|Don't You Want Me
1981|Depeche Mode|Just Can't Get Enough
1982|Culture Club|Do You Really Want to Hurt Me
1982|Duran Duran|Hungry Like the Wolf
1982|The Weather Girls|It's Raining Men
1982|Marvin Gaye|Sexual Healing
1982|Michael Jackson|Beat It
1982|F.R. David|Words
1982|Dexys Midnight Runners|Come On Eileen
1983|Culture Club|Karma Chameleon
1983|Spandau Ballet|True
1983|Lionel Richie|All Night Long (All Night)
1983|Kajagoogoo|Too Shy
1983|Elton John|I'm Still Standing
1983|Billy Joel|Uptown Girl
1983|Madonna|Holiday
1983|Frankie Goes To Hollywood|Relax
1984|Laura Branigan|Self Control
1984|Madonna|Like a Virgin
1984|Talk Talk|Such a Shame
1984|Bronski Beat|Smalltown Boy
1984|Foreigner|I Want to Know What Love Is
1984|George Michael|Careless Whisper
1984|Tina Turner|What's Love Got to Do with It
1984|Sade|Smooth Operator
1984|Murray Head|One Night in Bangkok
1985|Madonna|Into the Groove
1985|Whitney Houston|How Will I Know
1985|Starship|We Built This City
1985|Sandra|(I'll Never Be) Maria Magdalena
1985|Kate Bush|Running Up That Hill (A Deal With God)
1985|U.S.A. For Africa|We Are the World
1985|Modern Talking|Cheri Cheri Lady
1985|Mr. Mister|Broken Wings
1986|Peter Gabriel|Sledgehammer
1986|Madonna|Papa Don't Preach
1986|The Bangles|Walk Like an Egyptian
1986|Prince|Kiss
1986|Bon Jovi|You Give Love a Bad Name
1986|Status Quo|In the Army Now
1986|Samantha Fox|Touch Me (I Want Your Body)
1986|Cutting Crew|(I Just) Died in Your Arms
1986|Paul Simon|You Can Call Me Al
1986|Desireless|Voyage voyage
1987|Pet Shop Boys|It's a Sin
1987|Belinda Carlisle|Heaven Is a Place on Earth
1987|George Michael|Faith
1987|INXS|Need You Tonight
1987|Fleetwood Mac|Little Lies
1987|Kylie Minogue|I Should Be So Lucky
1988|Milli Vanilli|Girl You Know It's True
1988|The Proclaimers|I'm Gonna Be (500 Miles)
1988|Robin Beck|First Time
1988|Enya|Orinoco Flow
1989|The B-52's|Love Shack
1989|Phil Collins|Another Day in Paradise
1989|Depeche Mode|Personal Jesus
1989|David Hasselhoff|Looking for Freedom
1989|Tina Turner|The Best
1989|Cher|If I Could Turn Back Time
1990|Madonna|Vogue
1990|Deee-Lite|Groove Is in the Heart
1990|George Michael|Freedom! '90
1991|Michael Jackson|Black or White
1991|Roxette|Joyride
1991|Marc Cohn|Walking in Memphis
1991|Genesis|I Can't Dance
1992|Eric Clapton|Tears in Heaven
1992|R.E.M.|Everybody Hurts
1992|Boyz II Men|End of the Road
1993|Take That|Pray
1993|Meat Loaf|I'd Do Anything for Love (But I Won't Do That)
1993|UB40|Can't Help Falling in Love
1993|Ace of Base|The Sign
1994|Bon Jovi|Always
1994|Youssou N'Dour|7 Seconds
1994|Blur|Girls & Boys
1995|Take That|Back for Good
1995|Michael Jackson|Earth Song
1995|Pulp|Common People
1995|Joan Osborne|One of Us
1995|No Doubt|Don't Speak
1996|Toni Braxton|Un-Break My Heart
1996|Jamiroquai|Virtual Insanity
1996|Spice Girls|2 Become 1
1996|Céline Dion|Because You Loved Me
1997|Robbie Williams|Angels
1997|Eagle-Eye Cherry|Save Tonight
1997|Spice Girls|Spice Up Your Life
1997|Savage Garden|Truly Madly Deeply
1997|Meredith Brooks|Bitch
1997|Shania Twain|Man! I Feel Like a Woman!
1998|Madonna|Frozen
1998|New Radicals|You Get What You Give
1998|Emilia|Big Big World
1998|Robbie Williams|Millennium
1999|Christina Aguilera|Genie in a Bottle
1999|Jennifer Lopez|If You Had My Love
1999|Moby|Porcelain
1999|Tom Jones|Sex Bomb
#rock
1966|The Rolling Stones|Paint It, Black
1967|Jimi Hendrix|Purple Haze
1968|Jimi Hendrix|All Along the Watchtower
1969|The Rolling Stones|Gimme Shelter
1969|Led Zeppelin|Whole Lotta Love
1970|Free|All Right Now
1971|The Who|Baba O'Riley
1973|Aerosmith|Dream On
1975|Aerosmith|Walk This Way
1975|Pink Floyd|Wish You Were Here
1976|Ramones|Blitzkrieg Bop
1976|Blue Öyster Cult|(Don't Fear) The Reaper
1976|Kansas|Carry on Wayward Son
1978|Dire Straits|Sultans of Swing
1979|The Clash|London Calling
1979|The Knack|My Sharona
1979|The Police|Message in a Bottle
1979|KISS|I Was Made for Lovin' You
1980|Joy Division|Love Will Tear Us Apart
1980|Motörhead|Ace of Spades
1981|The Rolling Stones|Start Me Up
1981|Joan Jett & The Blackhearts|I Love Rock 'N Roll
1982|The Clash|Should I Stay or Should I Go
1982|Iron Maiden|The Number of the Beast
1983|U2|Sunday Bloody Sunday
1983|Billy Idol|Rebel Yell
1983|The Smiths|This Charming Man
1984|Scorpions|Rock You Like a Hurricane
1984|Twisted Sister|We're Not Gonna Take It
1986|Metallica|Master of Puppets
1987|U2|With or Without You
1987|Guns N' Roses|Welcome to the Jungle
1987|Def Leppard|Pour Some Sugar on Me
1987|The Cure|Just Like Heaven
1988|Pixies|Where Is My Mind?
1989|Alice Cooper|Poison
1989|Tom Petty|Free Fallin'
1990|AC/DC|Thunderstruck
1990|Scorpions|Wind of Change
1991|Metallica|Enter Sandman
1991|Guns N' Roses|November Rain
1991|Red Hot Chili Peppers|Under the Bridge
1991|Nirvana|Come As You Are
1991|Pearl Jam|Alive
1993|The Cranberries|Linger
1994|The Offspring|Self Esteem
1994|Weezer|Buddy Holly
1994|Soundgarden|Black Hole Sun
1994|Oasis|Live Forever
1995|Oasis|Don't Look Back in Anger
1996|The Cardigans|Lovefool
1997|Foo Fighters|Everlong
1997|Radiohead|Karma Police
1997|Blur|Song 2
1997|Third Eye Blind|Semi-Charmed Life
1998|The Offspring|Pretty Fly (For a White Guy)
1998|Placebo|Every You Every Me
1998|Lenny Kravitz|Fly Away
1999|blink-182|All the Small Things
1999|Red Hot Chili Peppers|Otherside
2000|Papa Roach|Last Resort
2000|3 Doors Down|Kryptonite
2001|System of a Down|Chop Suey!
2001|Jimmy Eat World|The Middle
2001|Sum 41|Fat Lip
2001|The Strokes|Last Nite
2001|Muse|Plug In Baby
2002|Queens of the Stone Age|No One Knows
2002|Red Hot Chili Peppers|By the Way
2002|Coldplay|The Scientist
2003|Linkin Park|Numb
2003|The Darkness|I Believe in a Thing Called Love
2004|Franz Ferdinand|Take Me Out
2004|Green Day|American Idiot
2005|Arctic Monkeys|I Bet You Look Good on the Dancefloor
2005|System of a Down|B.Y.O.B.
2005|Nickelback|Photograph
2006|My Chemical Romance|Welcome to the Black Parade
2006|Muse|Supermassive Black Hole
2006|The Fratellis|Chelsea Dagger
2006|The Kooks|Naive
2007|Foo Fighters|The Pretender
2007|Paramore|Misery Business
2008|Kings of Leon|Use Somebody
2008|The Ting Tings|That's Not My Name
2009|Muse|Uprising
2009|Mumford & Sons|Little Lion Man
2010|Two Door Cinema Club|What You Know
2010|Foster the People|Pumped Up Kicks
2011|The Black Keys|Lonely Boy
2011|M83|Midnight City
2011|Of Monsters and Men|Little Talks
2012|The Lumineers|Ho Hey
2012|Passenger|Let Her Go
2012|Mumford & Sons|I Will Wait
2013|Arctic Monkeys|Why'd You Only Call Me When You're High?
2013|Milky Chance|Stolen Dance
2015|Tame Impala|The Less I Know The Better
2018|George Ezra|Shotgun
2021|Måneskin|I WANNA BE YOUR SLAVE
2023|The Rolling Stones|Angry
2024|Linkin Park|The Emptiness Machine
#hiphop
1979|The Sugarhill Gang|Rapper's Delight
1982|Grandmaster Flash|The Message
1986|Run-D.M.C.|Walk This Way
1988|N.W.A.|Straight Outta Compton
1992|Dr. Dre|Nuthin' But a "G" Thang
1992|House of Pain|Jump Around
1992|Sir Mix-A-Lot|Baby Got Back
1993|Cypress Hill|Insane in the Brain
1993|Wu-Tang Clan|C.R.E.A.M.
1994|Warren G|Regulate
1994|The Notorious B.I.G.|Juicy
1995|Montell Jordan|This Is How We Do It
1995|Shaggy|Boombastic
1995|2Pac|California Love
1996|Fugees|Ready or Not
1996|Blackstreet|No Diggity
1996|Mark Morrison|Return of the Mack
1997|The Notorious B.I.G.|Hypnotize
1998|JAY-Z|Hard Knock Life (Ghetto Anthem)
1998|Lauryn Hill|Doo Wop (That Thing)
1998|Brandy|The Boy Is Mine
1999|Eminem|My Name Is
1999|Dr. Dre|Still D.R.E.
1999|TLC|No Scrubs
1999|Destiny's Child|Say My Name
2000|OutKast|Ms. Jackson
2000|Eminem|Stan
2000|Shaggy|It Wasn't Me
2001|Missy Elliott|Get Ur Freak On
2001|Alicia Keys|Fallin'
2001|Mary J. Blige|Family Affair
2001|Destiny's Child|Survivor
2002|Eminem|Without Me
2002|Nelly|Dilemma
2002|Missy Elliott|Work It
2003|Kelis|Milkshake
2003|50 Cent|P.I.M.P.
2004|Snoop Dogg|Drop It Like It's Hot
2004|Terror Squad|Lean Back
2004|Destiny's Child|Lose My Breath
2005|Kanye West|Gold Digger
2005|Rihanna|Pon de Replay
2005|50 Cent|Candy Shop
2005|Mariah Carey|We Belong Together
2006|Nelly Furtado|Promiscuous
2006|Akon|Smack That
2006|Beyoncé|Irreplaceable
2007|Soulja Boy|Crank That (Soulja Boy)
2007|Alicia Keys|No One
2007|Flo Rida|Low
2008|Lil Wayne|Lollipop
2009|JAY-Z|Empire State of Mind
2010|Eminem|Love the Way You Lie
2010|Wiz Khalifa|Black and Yellow
2010|Aloe Blacc|I Need a Dollar
2012|Kendrick Lamar|Swimming Pools (Drank)
2012|Frank Ocean|Lost
2013|Eminem|The Monster
2013|JAY-Z|Holy Grail
2014|Fetty Wap|Trap Queen
2014|Nicki Minaj|Anaconda
2015|Wiz Khalifa|See You Again
2015|Kendrick Lamar|Alright
2015|The Weeknd|The Hills
2016|Rihanna|Work
2016|Rae Sremmurd|Black Beatles
2016|Beyoncé|Formation
2016|Childish Gambino|Redbone
2016|Migos|Bad and Boujee
2016|The Weeknd|Starboy
2016|Bruno Mars|24K Magic
2017|Post Malone|rockstar
2017|Cardi B|Bodak Yellow
2017|Drake|Passionfruit
2018|Travis Scott|SICKO MODE
2018|Post Malone|Sunflower
2018|Cardi B|I Like It
2018|Drake|In My Feelings
2019|Roddy Ricch|The Box
2020|Cardi B|WAP
2021|Doja Cat|Kiss Me More
2021|Silk Sonic|Leave The Door Open
2022|Jack Harlow|First Class
2022|SZA|Kill Bill
2022|Central Cee|Doja
2022|Rema|Calm Down
2023|Doja Cat|Paint The Town Red
2023|Tyla|Water
2023|Central Cee|Sprinter
2024|Tommy Richman|MILLION DOLLAR BABY
2024|Future|Like That
2024|Kendrick Lamar|luther
#party
1975|KC & The Sunshine Band|That's the Way (I Like It)
1976|Boney M.|Daddy Cool
1977|Boney M.|Ma Baker
1977|Donna Summer|I Feel Love
1978|Chic|Le Freak
1979|Sister Sledge|We Are Family
1979|Anita Ward|Ring My Bell
1979|Donna Summer|Hot Stuff
1983|New Order|Blue Monday
1987|M/A/R/R/S|Pump Up the Volume
1989|Technotronic|Pump Up the Jam
1989|Black Box|Ride on Time
1990|C+C Music Factory|Gonna Make You Sweat (Everybody Dance Now)
1991|Right Said Fred|I'm Too Sexy
1992|Dr. Alban|It's My Life
1993|2 Unlimited|No Limit
1993|Culture Beat|Mr. Vain
1994|Rednex|Cotton Eye Joe
1994|Scatman John|Scatman (ski-ba-bop-ba-dop-bop)
1994|Scooter|Hyper Hyper
1995|La Bouche|Be My Lover
1995|Robert Miles|Children
1996|Mr. President|Coco Jamboo
1996|The Prodigy|Firestarter
1996|Gala|Freed from Desire
1997|Sash!|Ecuador
1997|Bellini|Samba de Janeiro
1998|Stardust|Music Sounds Better with You
1998|Fatboy Slim|The Rockafeller Skank
1998|Scooter|How Much Is the Fish?
1999|Eiffel 65|Move Your Body
2000|Modjo|Lady (Hear Me Tonight)
2000|Spiller|Groovejet (If This Ain't Love)
2000|ATC|Around the World (La La La La La)
2000|Safri Duo|Played-A-Live (The Bongo Song)
2001|Daft Punk|Harder, Better, Faster, Stronger
2001|Basement Jaxx|Where's Your Head At
2002|Benny Benassi|Satisfaction
2004|Eric Prydz|Call on Me
2005|Bob Sinclar|Love Generation
2005|Crazy Frog|Axel F
2005|Madonna|Hung Up
2006|Fedde Le Grand|Put Your Hands Up For Detroit
2006|Basshunter|Boten Anna
2007|Justice|D.A.N.C.E.
2008|Eric Prydz|Pjanoo
2009|David Guetta|When Love Takes Over
2009|David Guetta|Sexy Bitch
2009|La Roux|Bulletproof
2009|Edward Maya|Stereo Love
2009|Die Atzen|Das geht ab
2010|Swedish House Mafia|One
2010|Yolanda Be Cool|We No Speak Americano
2010|Duck Sauce|Barbra Streisand
2010|Taio Cruz|Dynamite
2010|Far East Movement|Like A G6
2010|Martin Solveig|Hello
2010|Alexandra Stan|Mr. Saxobeat
2011|Pitbull|Give Me Everything
2011|Jennifer Lopez|On The Floor
2011|Calvin Harris|Feel So Close
2011|LMFAO|Sexy And I Know It
2012|Nicki Minaj|Starships
2012|Loreen|Euphoria
2012|Icona Pop|I Love It
2012|will.i.am|Scream & Shout
2013|Martin Garrix|Animals
2013|Avicii|Hey Brother
2013|Robin Thicke|Blurred Lines
2014|Clean Bandit|Rather Be
2014|Calvin Harris|Summer
2014|Robin Schulz|Sun Goes Down
2014|Kiesza|Hideaway
2015|Felix Jaehn|Ain't Nobody (Loves Me Better)
2015|Robin Schulz|Sugar
2015|Kygo|Stole the Show
2015|Lost Frequencies|Reality
2016|Kungs|This Girl (Kungs Vs. Cookin' On 3 Burners)
2016|Martin Garrix|In the Name of Love
2016|DJ Snake|Let Me Love You
2016|Clean Bandit|Rockabye
2017|The Chainsmokers|Something Just Like This
2017|Axwell /\\ Ingrosso|More Than You Know
2017|Kygo|It Ain't Me
2018|Dynoro|In My Mind
2018|FISHER|Losing It
2018|Marshmello|Happier
2019|MEDUZA|Piece Of Your Heart
2019|Regard|Ride It
2019|Topic|Breaking Me
2020|Tiësto|The Business
2020|Purple Disco Machine|Hypnotized
2021|ACRAZE|Do It To It
2021|Riton|Friday
2022|LF SYSTEM|Afraid To Feel
2022|Eliza Rose|B.O.T.A. (Baddest Of Them All)
2022|Beyoncé|BREAK MY SOUL
2023|Peggy Gou|(It Goes Like) Nanana
2023|cassö|Prada
2023|Calvin Harris|Miracle
2024|Artemas|i like the way you kiss me
2024|Charli xcx|360
2024|HUGEL|I Adore You
#film
1964|Shirley Bassey|Goldfinger
1969|B.J. Thomas|Raindrops Keep Fallin' on My Head
1971|Isaac Hayes|Theme From Shaft
1973|Paul McCartney|Live and Let Die
1975|Tim Curry|Sweet Transvestite
1977|Carly Simon|Nobody Does It Better
1977|Bee Gees|Night Fever
1978|John Travolta|You're the One That I Want
1978|John Travolta|Summer Nights
1978|Frankie Valli|Grease
1980|Irene Cara|Fame
1980|The Blues Brothers|Everybody Needs Somebody to Love
1983|Irene Cara|Flashdance... What a Feeling
1983|Michael Sembello|Maniac
1984|Ray Parker Jr.|Ghostbusters
1984|Kenny Loggins|Footloose
1984|Limahl|The NeverEnding Story
1984|Harold Faltermeyer|Axel F
1984|Stevie Wonder|I Just Called to Say I Love You
1985|Huey Lewis & The News|The Power of Love
1985|Duran Duran|A View to a Kill
1986|Berlin|Take My Breath Away
1986|Kenny Loggins|Danger Zone
1987|Bill Medley|(I've Had) The Time of My Life
1987|Patrick Swayze|She's Like the Wind
1987|Los Lobos|La Bamba
1991|Bryan Adams|(Everything I Do) I Do It for You
1994|Elton John|Can You Feel the Love Tonight
1994|Wet Wet Wet|Love Is All Around
1995|Randy Newman|You've Got a Friend in Me
1995|Tina Turner|GoldenEye
1997|Will Smith|Men in Black
1998|Aerosmith|I Don't Want to Miss a Thing
1999|Smash Mouth|All Star
1999|Ronan Keating|When You Say Nothing at All
1999|Phil Collins|You'll Be in My Heart
2000|LeAnn Rimes|Can't Fight the Moonlight
2000|Destiny's Child|Independent Women, Pt. 1
2001|Christina Aguilera|Lady Marmalade
2004|Counting Crows|Accidentally in Love
2006|Chris Cornell|You Know My Name
2012|Adele|Skyfall
2013|Idina Menzel|Let It Go
2013|Lana Del Rey|Young and Beautiful
2015|Ellie Goulding|Love Me Like You Do
2015|Sam Smith|Writing's On The Wall
2016|Auli'i Cravalho|How Far I'll Go
2016|Dwayne Johnson|You're Welcome
2016|Ryan Gosling|City of Stars
2017|Keala Settle|This Is Me
2017|Hugh Jackman|The Greatest Show
2018|Kendrick Lamar|All The Stars
2020|Billie Eilish|No Time To Die
2021|Carolina Gaitán|We Don't Talk About Bruno
2022|Lady Gaga|Hold My Hand
2023|Ryan Gosling|I'm Just Ken
2024|Cynthia Erivo|Defying Gravity
#latin
1958|Ritchie Valens|La Bamba
1964|Stan Getz|The Girl from Ipanema
1970|Santana|Oye Como Va
1977|Umberto Tozzi|Ti amo
1979|Umberto Tozzi|Gloria
1977|Bob Marley|Three Little Birds
1980|Bob Marley|Could You Be Loved
1981|Ricchi E Poveri|Sarà perché ti amo
1982|Al Bano|Felicità
1983|Toto Cutugno|L'italiano
1983|Righeira|Vamos a la playa
1983|Ryan Paris|Dolce Vita
1987|Gipsy Kings|Bamboléo
1989|Kaoma|Lambada
1992|Inner Circle|Sweat (A La La La La Long)
1998|Manu Chao|Clandestino
1999|Ricky Martin|Livin' la Vida Loca
1999|Enrique Iglesias|Bailamos
2001|Enrique Iglesias|Hero
2001|Manu Chao|Me Gustas Tu
2002|Las Ketchup|The Ketchup Song (Aserejé)
2004|Daddy Yankee|Gasolina
2005|Shakira|La Tortura
2009|Pitbull|I Know You Want Me (Calle Ocho)
2010|Don Omar|Danza Kuduro
2010|Shakira|Waka Waka (This Time for Africa)
2011|Michel Teló|Ai Se Eu Te Pego
2013|Marc Anthony|Vivir Mi Vida
2014|Enrique Iglesias|Bailando
2015|Alvaro Soler|El Mismo Sol
2015|Nicky Jam|El Perdón
2016|Alvaro Soler|Sofia
2016|Shakira|Chantaje
2016|Carlos Vives|La Bicicleta
2016|CNCO|Reggaetón Lento (Bailemos)
2017|J Balvin|Mi Gente
2017|Maluma|Felices los 4
2018|Daddy Yankee|Dura
2018|DJ Snake|Taki Taki
2018|Alvaro Soler|La Cintura
2019|Daddy Yankee|Con Calma
2019|ROSALÍA|Con Altura
2019|KAROL G|Tusa
2019|Shawn Mendes|Señorita
2020|Bad Bunny|DÁKITI
2020|Maluma|Hawái
2021|Farruko|Pepas
2021|Rauw Alejandro|Todo De Ti
2022|Bad Bunny|Tití Me Preguntó
2022|Bizarrap|Quevedo: Bzrp Music Sessions, Vol. 52
2022|Manuel Turizo|La Bachata
2022|ROSALÍA|DESPECHÁ
2023|KAROL G|TQG
2023|Bizarrap|Shakira: Bzrp Music Sessions, Vol. 53
2024|KAROL G|Si Antes Te Hubiera Conocido
2025|Bad Bunny|DtMF
#xmas
1953|Eartha Kitt|Santa Baby
1957|Bobby Helms|Jingle Bell Rock
1957|Elvis Presley|Blue Christmas
1958|Brenda Lee|Rockin' Around the Christmas Tree
1963|Andy Williams|It's the Most Wonderful Time of the Year
1963|Darlene Love|Christmas (Baby Please Come Home)
1963|The Ronettes|Sleigh Ride
1963|The Beach Boys|Little Saint Nick
1964|Burl Ives|A Holly Jolly Christmas
1970|José Feliciano|Feliz Navidad
1971|John Lennon|Happy Xmas (War Is Over)
1973|Slade|Merry Xmas Everybody
1973|Wizzard|I Wish It Could Be Christmas Everyday
1974|Mud|Lonely This Christmas
1975|Greg Lake|I Believe in Father Christmas
1976|Johnny Mathis|When a Child Is Born
1978|Boney M.|Mary's Boy Child / Oh My Lord
1979|Paul McCartney|Wonderful Christmastime
1981|The Waitresses|Christmas Wrapping
1983|Pretenders|2000 Miles
1984|Band Aid|Do They Know It's Christmas?
1984|Wham!|Last Christmas
1985|Shakin' Stevens|Merry Christmas Everyone
1986|Chris Rea|Driving Home for Christmas
1987|The Pogues|Fairytale of New York
1987|Run-D.M.C.|Christmas in Hollis
1987|Rolf Zuckowski|In der Weihnachtsbäckerei
1988|Cliff Richard|Mistletoe and Wine
1994|East 17|Stay Another Day
1994|Mariah Carey|All I Want for Christmas Is You
1998|*NSYNC|Merry Christmas, Happy Holidays
2000|Britney Spears|My Only Wish (This Year)
2003|The Darkness|Christmas Time (Don't Let the Bells End)
2011|Justin Bieber|Mistletoe
2011|Michael Bublé|It's Beginning to Look a Lot Like Christmas
2013|Kelly Clarkson|Underneath the Tree
2013|Leona Lewis|One More Sleep
2014|Ariana Grande|Santa Tell Me
2017|Sia|Snowman
2019|Jonas Brothers|Like It's Christmas
2021|Ed Sheeran|Merry Christmas
2023|Cher|DJ Play A Christmas Song`;
const PACKS = [
  ['world', 'World hits', '1956 to 2025'],
  ['de', 'Deutsche Hits', '1970 to 2024'],
  ['oldies', 'Golden oldies', '50s to 70s'],
  ['neon', '80s & 90s pop', '1981 to 1999'],
  ['rock', 'Rock & indie', '1966 to 2024'],
  ['hiphop', 'Hip-hop & R&B', '1979 to 2024'],
  ['party', 'Party & dance', 'Disco to EDM'],
  ['film', 'Movie songs', '1964 to 2024'],
  ['latin', 'Latin & summer', '1958 to 2025'],
  ['xmas', 'Christmas', '1953 to 2023'],
];
const SONGS = [];
{
  let p = '';
  for (const l of RAW.split('\n'))
    if (l[0] === '#') p = l.slice(1);
    else {
      const [y, a, t] = l.split('|');
      SONGS.push({ id: SONGS.length, y: +y, a, t, p });
    }
}
