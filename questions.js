const MUST_ANSWER = {
  id: "must-answer",
  emoji: "🤍",
  name: "Answer all three",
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
      "Ano yung pinaka-memorable na moment natin recently?"
    ]
  },
  {
    id: "about-us",
    emoji: "💕",
    name: "About Us",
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
      "Ano yung bagay na gusto mong mas maintindihan ko tungkol sa’yo?"
    ]
  },
  {
    id: "emotional",
    emoji: "🫶",
    name: "Emotional Check-in",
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
      "May feeling ka ba na gusto mong mas maintindihan ko?"
    ]
  },
  {
    id: "reconnection",
    emoji: "❤️",
    name: "Reconnection Questions",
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
      "Ano yung gusto mong marinig from me more often?"
    ]
  },
  {
    id: "vulnerable",
    emoji: "🥹",
    name: "Vulnerable Questions",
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
      "Ano yung isang bagay na pwede kong gawin para mas maging safe kang maging honest sa akin?"
    ]
  },
  {
    id: "future",
    emoji: "💍",
    name: "Future",
    questions: [
      "Ano yung gusto mong ma-achieve natin together this year?",
      "Anong klaseng couple gusto mong maging tayo?",
      "Ano yung dream date/trip na gusto mong gawin natin?",
      "Ano yung gusto mong ma-build natin together?",
      "Paano mo nai-imagine yung relationship natin after 1 year?",
      "Ano yung values na gusto mong maging foundation ng relationship natin?",
      "Ano yung gusto mong matutunan natin bilang couple?",
      "Anong klaseng home/lifestyle ang gusto mong magkaroon tayo someday?"
    ]
  },
  {
    id: "faith",
    emoji: "🙏",
    name: "Faith / Devotion",
    questions: [
      "Ano yung pinagpe-pray mo ngayon?",
      "Paano kita pwede ipag-pray?",
      "Ano yung feeling mong tinuturo sa’yo ni God lately?",
      "Ano yung gusto mong matutunan natin spiritually as a couple?",
      "Paano natin mas mapaprioritize si God sa relationship natin?",
      "May Bible verse na tumatak sa’yo lately?",
      "Ano yung isang bagay na thankful ka kay God tungkol sa relationship natin?",
      "Ano yung gusto mong ipag-pray natin tungkol sa future natin?"
    ]
  },
  {
    id: "cute",
    emoji: "🥰",
    name: "Cute questions",
    questions: [
      "Ano yung pinaka-cute na bagay na ginagawa ko?",
      "Anong habit ko yung secretly natutuwa ka?",
      "Ano yung favorite nickname mo for me?",
      "Anong date natin ang gusto mong ulitin?",
      "Kung may surprise date ako sa’yo, saan mo gustong pumunta?",
      "Ano yung song na nagpapaalala sa’yo sa atin?",
      "Ano yung bagay na gusto mong gawin natin na hindi pa natin nagagawa?",
      "Kung mag-vacation tayo tomorrow, saan tayo pupunta?",
      "Ano yung “couple thing” na gusto mong maging atin lang?"
    ]
  }
];
