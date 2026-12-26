const MUST_ANSWER = {
  id: "must-answer",
  emoji: "🤍",
  name: "Answer all three",
  tone: "#6e463c",
  note: "These are not random. Answer each one.",
  questions: [
    {
      en: "How have I hurt you?",
      tl: "Paano kita nasaktan?"
    },
    {
      en: "How can I improve?",
      tl: "Paano ako pwedeng mag-improve?"
    },
    {
      en: "Will you forgive me?",
      tl: "Mapapatawad mo ba ako?"
    }
  ]
};

const CATEGORIES = [
  {
    id: "random-light",
    emoji: "🌸",
    name: "Random & Light",
    tone: "#5a362c",
    questions: [
      "Ano yung pinaka-nagpasaya sa’yo this week?",
      "Ano yung pinaka-nakakapagod?",
      "May gusto ka bang ikwento sa akin na hindi mo pa nakukwento?",
      "Ano yung random thought na madalas pumasok sa isip mo lately?",
      "Kung may free day tayo bukas, saan mo gustong pumunta?",
      "Ano yung gusto mong subukan nating gawin together?",
      "Ano yung comfort food mo kapag stressed ka?",
      "Anong bagay ang lately nagpapagaan ng mood mo?",
      "May something ka bang gustong bilhin or pag-ipunan?",
      "Ano yung pinaka-memorable na moment natin recently?",
      "Anong part ng araw mo yung pinaka-look-forward-an mo lately?",
      "Kung one word lang para sa week mo, ano yun at bakit?",
      "Ano yung small win mo this week na gusto mong i-celebrate?",
      "Anong show, song, or content yung lately na nagpapasaya sa’yo?",
      "Kung may ₱500 tayo tonight for fun, saan natin gagastusin?"
    ]
  },
  {
    id: "about-us",
    emoji: "💕",
    name: "About Us",
    tone: "#5a3538",
    questions: [
      "Ano yung favorite memory mo sa atin?",
      "Ano yung unang bagay na na-appreciate mo sa akin?",
      "Ano yung bagay sa akin na hanggang ngayon natutuwa ka pa rin?",
      "Ano yung favorite thing mo about our relationship?",
      "Ano yung feeling mo pinaka-nag-improve sa relationship natin?",
      "Ano yung gusto mong mas gawin natin together?",
      "Ano yung gusto mong hindi natin mawala kahit matagal na tayo?",
      "Ano yung ginagawa ko na nagpaparamdam sa’yo na mahal kita?",
      "Kailan mo pinaka-feel na “kami” tayo?",
      "Ano yung bagay na gusto mong mas maintindihan ko tungkol sa’yo?",
      "Ano yung strength natin as a couple na proud ka?",
      "Paano mo ie-describe sa friend yung love language ko?",
      "Ano yung inside joke or memory natin na forever favorite mo?",
      "Sa anong way ako naging safe place mo?",
      "Ano yung isang bagay na natutunan mo about love because of us?"
    ]
  },
  {
    id: "how-we-are",
    emoji: "💫",
    name: "Know Each Other",
    tone: "#5c2e2c",
    questions: [
      "Kumusta tayo as a couple so far?",
      "Ano yung proud ka sa atin so far?",
      "Ano yung nadidiscover mo sa akin so far?",
      "Ano yung nadidiscover mo sa atin so far?",
      "Ano yung nakikita mo sa akin now na hindi mo napanotice before?",
      "Ano yung gusto mo sa akin na lalo mong na-appreciate as we go?",
      "Ano yung ayaw mo or hindi ka comfortable, that you want me to know gently?",
      "Ano yung gusto mong mas gawin natin, and ano yung gusto mong bawasan?",
      "Ano yung moments na pinaka-feel mong close tayo?",
      "Ano yung 3 bagay na kailangan mo para feel mong deeply loved?",
      "Ano yung parte sa inner world mo na gusto mong mas makilala ko?",
      "Ano yung childhood story mo (happy or hard) na tumulong mag-shape kung sino ka ngayon?",
      "Ano yung pinaka-importante sa’yo sa buhay — and bakit?",
      "Ano yung takot or hope mo na bihira mong sabihin out loud?",
      "Paano gumagana ang isip mo kapag stressed ka — ano yung gusto mong maintindihan ko?",
      "Ano yung perfect ordinary day for you?",
      "Paano mo usually pinapakita ang love — and anong way yung talagang tumatama sa’yo?",
      "Ano yung misconception about you na gusto mong i-correct ko forever?",
      "May dream ka ba para sa sarili mo na gusto mong kasama ako sa journey?",
      "Ano yung 3 bagay na meron tayo in common that makes you feel “we get each other”?",
      "Kung may one thing lang na, kapag naiintindihan ko talaga, mas lalalim yung connection natin — ano yun?"
    ]
  },
  {
    id: "emotional",
    emoji: "🫶",
    name: "Emotional Check-in",
    tone: "#454c34",
    questions: [
      "Kumusta naman talaga yung heart mo lately?",
      "May pinagdadaanan ka ba na hindi mo masyadong napag-uusapan?",
      "May bagay ba na kinakabahan ka about lately?",
      "May something ba na gusto mong sabihin pero nahihirapan kang sabihin?",
      "May time ba recently na naramdaman mong hindi kita naiintindihan?",
      "May ginagawa ba ako na unintentionally nakakasakit sa’yo?",
      "Ano yung ginagawa ko na nakakapag-comfort sa’yo?",
      "Kapag overwhelmed ka, ano yung gusto mong gawin ko?",
      "Ano yung kailangan mo more from me lately?",
      "May feeling ka ba na gusto mong mas maintindihan ko?",
      "Ano yung emotion mo lately na pinaka-hirap i-explain?",
      "Kapag tahimik ka, ano usually yung nangyayari sa loob mo?",
      "Ano yung support na pinaka-helpful from me kapag low ka?",
      "May pressure ba sa buhay mo ngayon na gusto mong i-share?",
      "Sa scale na 1–10, kumusta energy and peace mo this week — bakit?"
    ]
  },
  {
    id: "reconnection",
    emoji: "❤️",
    name: "Reconnection Questions",
    tone: "#3d4c58",
    questions: [
      "Feeling mo ba close pa rin tayo tulad dati?",
      "Ano yung tingin mong dahilan kapag nagiging distant tayo?",
      "Ano yung nami-miss mo sa dating tayo?",
      "Ano yung gusto mong ibalik natin?",
      "Ano yung small thing na pwede nating gawin every day para mas connected tayo?",
      "Mas gusto mo ba ng quality time, physical affection, conversations, or acts of service?",
      "Ano yung moment recently na na-feel mong mahal na mahal kita?",
      "Ano yung moment na na-feel mong proud ka sa relationship natin?",
      "Paano kita mas mapaparamdam na priority ka?",
      "Ano yung gusto mong marinig from me more often?",
      "Kailan last na feel na feel mong “present” tayo for each other?",
      "Ano yung distraction (phone, work, stress) yung pinaka-nakakaapekto sa connection natin?",
      "Paano natin mas mapapabuti yung check-in natin as a couple?",
      "Ano yung ritual as a couple na gusto mong maging consistent?",
      "Kapag busy ang week, paano pa rin tayo magiging intentional?"
    ]
  },
  {
    id: "vulnerable",
    emoji: "🥹",
    name: "Vulnerable Questions",
    tone: "#5a4520",
    questions: [
      "Ano yung biggest fear mo sa relationship?",
      "Ano yung bagay na pinaka-ayaw mong mawala sa atin?",
      "Ano yung insecurity mo na gusto mong maintindihan ko?",
      "May bagay ba tungkol sa sarili mo na nahihirapan kang ipakita sa akin?",
      "Ano yung pinaka-kailangan mo kapag may misunderstanding tayo?",
      "Ano yung ginagawa natin kapag nag-aaway na gusto mong baguhin?",
      "Ano yung gusto mong maging reaction ko kapag vulnerable ka?",
      "May time ba na feeling mo hindi kita napakinggan?",
      "Ano yung isang bagay na gusto mong malaman ko tungkol sa feelings mo?",
      "Ano yung isang bagay na pwede kong gawin para mas maging safe kang maging honest sa akin?",
      "Ano yung past hurt mo na minsan dumarating pa rin, even with me?",
      "Kapag natatakot kang ma-reject or ma-disappoint, ano usually ginagawa mo?",
      "Ano yung hard truth about us na gusto mong mapag-usapan nang mahinahon?",
      "Paano mo gusto nating mag-repair after we hurt each other?",
      "Ano yung boundary mo na gusto mong mas respetuhin ko?"
    ]
  },
  {
    id: "future",
    emoji: "💍",
    name: "Future",
    tone: "#4a4036",
    questions: [
      "Ano yung gusto mong ma-achieve natin together this year?",
      "Anong klaseng couple gusto mong maging tayo?",
      "Ano yung dream date/trip na gusto mong gawin natin?",
      "Ano yung gusto mong ma-build natin together?",
      "Paano mo nai-imagine yung relationship natin after 1 year?",
      "Ano yung values na gusto mong maging foundation ng relationship natin?",
      "Ano yung gusto mong matutunan natin bilang couple?",
      "Anong klaseng home/lifestyle ang gusto mong magkaroon tayo someday?",
      "Ano yung financial habit na gusto mong i-practice natin together?",
      "Paano mo gusto nating mag-handle ng big decisions as a team?",
      "Ano yung role ng family (both sides) sa future na gusto mong i-clarify?",
      "Anong timeline or milestone, if any, yung important sa’yo — and bakit?",
      "Ano yung non-negotiable mo for our future together?",
      "Paano mo gustong mag-support ang isa’t isa sa career and dreams?",
      "Kung may hard season tayo in the future, ano yung promise na gusto mong paghawakan natin?"
    ]
  },
  {
    id: "faith",
    emoji: "🙏",
    name: "Faith / Devotion",
    tone: "#3f4a42",
    questions: [
      "Ano yung pinagpe-pray mo ngayon?",
      "Paano kita pwede ipag-pray?",
      "Ano yung feeling mong tinuturo sa’yo ni God lately?",
      "Ano yung gusto mong matutunan natin spiritually as a couple?",
      "Paano natin mas mapaprioritize si God sa relationship natin?",
      "May Bible verse na tumatak sa’yo lately?",
      "Ano yung isang bagay na thankful ka kay God tungkol sa relationship natin?",
      "Ano yung gusto mong ipag-pray natin tungkol sa future natin?",
      "Paano mo gusto nating mag-pray together in a way that feels natural?",
      "Ano yung spiritual habit na gusto mong i-try natin (devotion, church, fasting, etc.)?",
      "May area ba sa life mo na gusto mong i-surrender kay God with me?",
      "Paano natin mas mapapakita ang love of Christ sa paraan ng pagtrato natin sa isa’t isa?",
      "Ano yung answer to prayer na naalala mo recently?",
      "Kapag dry or distant feeling mo spiritually, paano kita mas masusuportahan?",
      "Ano yung faith goal natin as a couple this year?"
    ]
  },
  {
    id: "cute",
    emoji: "🥰",
    name: "Cute questions",
    tone: "#4d3d34",
    questions: [
      "Ano yung pinaka-cute na bagay na ginagawa ko?",
      "Anong habit ko yung secretly natutuwa ka?",
      "Ano yung favorite nickname mo for me?",
      "Anong date natin ang gusto mong ulitin?",
      "Kung may surprise date ako sa’yo, saan mo gustong pumunta?",
      "Ano yung song na nagpapaalala sa’yo sa atin?",
      "Ano yung bagay na gusto mong gawin natin na hindi pa natin nagagawa?",
      "Kung mag-vacation tayo tomorrow, saan tayo pupunta?",
      "Ano yung “couple thing” na gusto mong maging atin lang?",
      "Ano yung random compliment na gusto mong marinig from me more?",
      "Kung magiging pet tayo, anong hayop ako and bakit?",
      "Ano yung outfit or look ko na favorite mo?",
      "Anong snack or drink yung “us” for you?",
      "Kung may couple playlist tayo, anong first three songs?",
      "Ano yung cheesy thing na secret mong gusto nating gawin?"
    ]
  }
];
