const YEAR_END = {
  title: "year-end cards",
  lede: "Isang gabi para balikan ang 2026, mas kilalanin ang isa't isa, at pag-usapan kung anong klaseng buhay at relasyon ang gusto nating buuin sa 2027.",
  reminder:
    "Bigyan ninyo ng pagkakataon ang isa't isa na magsalita nang hindi agad sumasagot, nagtatanggol sa sarili, o nagko-correct. Hindi kailangang pareho kayo ng perspective sa lahat ng bagay. Ang mahalaga ay naiintindihan ninyo kung saan nanggagaling ang isa't isa.",
  goal:
    "Ang pinaka-goal ng conversation na ito ay hindi malaman kung sino ang mas maraming nagawa o kung sino ang mas maraming pagkukulang. It's about asking yourselves: Mas nakikilala ba natin ang isa't isa? Mas nagiging mabuti ba tayong tao? At ang buhay ba na binubuo natin ngayon ay buhay na pareho nating gusto?",
  flowNote: "Suggested: mga 1.5 hours. Hindi kailangang tapusin ang lahat ng card. Puwedeng buksan ang kahon sa kahit anong order, pero ito ang suggested flow.",
  decks: [
    {
      id: "look-back",
      title: "balikan ang 2026",
      label: "15 minuto · memories",
      minutes: 15,
      tone: "#5a362c",
      intro: "Mga tanong tungkol sa mga pinagdaanan, masasayang alaala, at mga hindi inaasahang nangyari.",
      cards: [
        { q: "Kung ilalarawan mo ang 2026 mo sa tatlong salita, ano ang mga iyon?", kind: "Walang mali o tamang salita. Kwentuhan lang tayo." },
        { q: "Ano ang pinaka-masayang nangyari sa'yo ngayong taon?", kind: "Masaya akong marinig ang saya mo. Ikwento mo nang buo." },
        { q: "Ano ang pinakamahirap na pinagdaanan mo?", kind: "Hindi mo kailangang maging maayos agad. Nandito ako." },
        { q: "Ano ang nangyari ngayong taon na hindi mo talaga inaasahan?", kind: "Salamat sa pagbabahagi. Pinakinggan kita." },
        { q: "Ano ang pinaka-proud kang nagawa mo?", kind: "Karapat-dapat kang maging proud. Nakikita kita." },
        { q: "May nangyari ba ngayong taon na nagpabago ng pananaw mo sa buhay?", kind: "Okay lang kung hindi pa malinaw. Kasama kita sa pag-iisip." },
        { q: "Kung may isang araw kang puwedeng balikan ngayong taon, anong araw iyon at bakit?", kind: "Ang mga araw na iyon, dala-dala pa rin natin." },
        { q: "Ano ang isang bagay na hindi nangyari ngayong taon pero umaasa kang mangyari sana?", kind: "Hindi masama ang umasa. Naiintindihan kita." },
        { q: "Ano ang pinakamalaking realization mo ngayong taon?", kind: "Ang realization mo ay mahalaga. Salamat sa tiwala." },
        { q: "Kung may isang bagay kang gustong iwan sa 2026, ano iyon?", kind: "Puwede nating bitawan iyon nang magkasama." }
      ],
      deeper: [
        { q: "Sa lahat ng pinagdaanan mo ngayong taon, ano ang pinakamalaking pagbabago sa pagkatao mo?", kind: "Hindi mo kailangang ipaliwanag agad. Sapat nang marinig kita." },
        { q: "Masaya ka ba sa direksyon ng buhay mo ngayon?", kind: "Kahit hindi pa, puwede nating pag-usapan nang mahinahon." }
      ]
    },
    {
      id: "know-self",
      title: "kilalanin ang sarili",
      label: "15 minuto · growth",
      minutes: 15,
      tone: "#5a3538",
      intro: "Mga tanong tungkol sa personal growth, insecurities, pagkakamali, at mga bagay na gusto pa nating baguhin sa sarili.",
      cards: [
        { q: "Sa anong bagay mo masasabi na mas nag-mature ka ngayong taon?", kind: "Nakikita ko ang paglaki mo. Proud ako sa'yo." },
        { q: "Ano ang natutunan mo tungkol sa sarili mo na ngayon mo lang napansin?", kind: "Ang makilala ang sarili ay tapang na rin." },
        { q: "Ano ang weakness mo na mas naging aware ka ngayong taon?", kind: "Hindi ka masama dahil may kahinaan. Tao ka lang." },
        { q: "May takot ka bang nalampasan?", kind: "Kung nalampasan mo, ang lakas mo. Kung hindi pa, nandito ako." },
        { q: "Ano ang bagay na gusto mo pang baguhin sa sarili mo?", kind: "Hindi kita minamadali. Tutulungan kita kung kailangan mo." },
        { q: "May ugali ka bang gusto mo nang tigilan?", kind: "Salamat sa honesty. Hindi kita huhusgahan." },
        { q: "Ano ang isang bagay na pinagsisisihan mo at ano ang natutunan mo roon?", kind: "Ang pagsisisi ay hindi ang buong kwento mo." },
        { q: "Kailan mo naramdaman na proud na proud ka sa sarili mo?", kind: "Gusto kong marinig iyon. Ipagdiwang natin." },
        { q: "Ano ang gusto mong mas maintindihan ng ibang tao tungkol sa'yo?", kind: "Gusto kitang maintindihan. Magsimula tayo rito." },
        { q: "Sa tingin mo, anong klaseng tao ka na ngayon kumpara noong January?", kind: "Ang taong kaharap ko ngayon ay sapat na." }
      ],
      deeper: [
        { q: "Masaya ka ba talaga sa kung sino ka ngayon?", kind: "Kahit anong sagot, hindi ka nag-iisa." },
        { q: "May parte ba ng sarili mo na nahihirapan ka pa ring tanggapin?", kind: "Puwede mong sabihin iyon dito. Ligtas ka." }
      ]
    },
    {
      id: "us",
      title: "tayo bilang mag-partner",
      label: "20 minuto · pag-ibig",
      minutes: 20,
      tone: "#5c2e2c",
      intro: "Mga tanong para malaman kung paano ninyo naranasan ang relasyon, at para mas maintindihan kung paano ninyo nararamdaman at ipinapakita ang pagmamahal.",
      cards: [
        { q: "Ano ang pinaka-favorite mong memory natin ngayong taon?", kind: "Itatago ko rin iyan. Salamat sa alaala." },
        { q: "Kailan mo naramdaman na pinakamahal kita?", kind: "Gusto kong marinig iyan. Mahal din kita." },
        { q: "Ano ang pinaka-na-appreciate mo sa akin?", kind: "Salamat. Gusto kong malaman kung saan ako tumatama." },
        { q: "May pagkakataon ba na naramdaman mong hindi kita naiintindihan?", kind: "Pasensya kung may ganoon. Gusto kong mas maintindihan ka." },
        { q: "Ano ang sa tingin mo ay maganda nating nagagawa bilang mag-partner?", kind: "Ang maganda sa atin, gusto kong ingatan." },
        { q: "May bagay ba tayong dapat mas pagbutihin bilang couple?", kind: "Hindi ito paghahanap ng mali. Pag-aalaga ito." },
        { q: "Ano ang natutunan mo tungkol sa pagmamahal dahil sa relasyon natin?", kind: "Natututo rin ako sa'yo. Salamat." },
        { q: "May pagkakataon ba na may gusto kang sabihin sa akin pero pinili mong sarilinin?", kind: "Puwede mo nang sabihin. Handa akong makinig." },
        { q: "Sa tingin mo, mas nakikilala ba natin ang isa't isa habang tumatagal?", kind: "Gusto kitang makilala pa, hindi lang maalala." },
        { q: "Ano ang gusto mong mas madalas nating gawin together?", kind: "Isulat natin sa isip. Gagawin natin kapag kaya." },
        { q: "Ano ang nagpaparamdam sa'yo na mahalaga ka?", kind: "Gusto kong gawin iyon nang mas madalas." },
        { q: "Ano ang nagpaparamdam sa'yo ng security sa isang relasyon?", kind: "Importante ang seguridad mo. Sasabihan mo ako." },
        { q: "Kapag may problema ka, mas gusto mo bang kausapin kita o bigyan muna kita ng space?", kind: "Sasabihin ko sa'yo kung alin ang kailangan ko rin." },
        { q: "Kapag nasasaktan ka, paano ka kadalasang nagre-react?", kind: "Hindi kita huhusgahan sa paraan mo. Gusto kitang maintindihan." },
        { q: "Madali ba para sa'yo na sabihin kapag may problema ka?", kind: "Kung mahirap, puwede tayong magsimula nang dahan-dahan." },
        { q: "Ano ang mga bagay na nakakapagparamdam sa'yo na hindi ka pinapahalagahan?", kind: "Ayokong maramdaman mo iyon. Sabihin mo sa akin." },
        { q: "Anong klaseng reassurance ang kailangan mo kapag nag-o-overthink ka?", kind: "Hindi ka OA. Kailangan mo lang ng tahimik na totoo." },
        { q: "Paano kita mas mamahalin nang hindi rin natin nakakalimutan ang sarili nating pangangailangan?", kind: "Ang pagmamahal ay hindi dapat maubos ang isa." },
        { q: "May kailangan ka ba sa akin na hindi mo masyadong nasasabi?", kind: "Sabihin mo. Hindi ito pabigat." },
        { q: "Para sa'yo, ano ba talaga ang ibig sabihin ng unconditional love?", kind: "Walang perpektong sagot. Ang atin, pinag-uusapan." }
      ],
      deeper: [
        { q: "May pagkakataon ba na naramdaman mong mag-isa ka kahit magkasama tayo?", kind: "Kung oo, gusto kong malaman para hindi na maulit nang ganoon." },
        { q: "May mga pangangailangan ka ba sa relasyon na nahihirapan kang sabihin sa akin?", kind: "Hindi kita minamadali. Pero nandito ako kapag handa ka." },
        { q: "Sa tingin mo, pareho ba tayong nag-e-effort para mapanatiling healthy ang relasyon natin?", kind: "Puwede tayong maging tapat nang hindi nagtuturuan." },
        { q: "Ano ang gusto mong maging mas maganda sa relasyon natin pagdating ng 2027?", kind: "Isang hakbang lang muna. Magkasama tayo." },
        { q: "May mga pagkakataon ba na hindi mo nararamdamang emotionally supported ka?", kind: "Kung may kulang, gusto kong marinig iyon nang malinaw." },
        { q: "Ano ang pinakamahirap para sa'yo kapag may hindi tayo pagkakaintindihan?", kind: "Hindi kita iiwan sa gitna ng hindi pagkakaintindihan." },
        { q: "Ano ang gusto mong maintindihan ko tungkol sa paraan mo ng pagmamahal?", kind: "Ituturo mo sa akin. Ako naman ang matututo." }
      ]
    },
    {
      id: "real-talk",
      title: "real talk",
      label: "15 minuto · pera at buhay",
      minutes: 15,
      tone: "#454c34",
      intro: "Hindi lang tungkol sa kung magkano ang kinikita, kundi kung paano ninyo gustong buuin ang future ninyo. Kasama rito ang marriage at expectations.",
      cards: [
        { q: "Masaya ka ba sa estado ng career mo ngayon?", kind: "Kahit hindi pa, ang kwento mo ay valid." },
        { q: "Ano ang pinakamalaking financial lesson mo ngayong taon?", kind: "Ang aral ay hindi kahihiyan. Simula iyon." },
        { q: "May financial decision ka bang pinagsisisihan?", kind: "Hindi kita huhusgahan. Pag-usapan natin ang natutunan." },
        { q: "Ano ang ibig sabihin ng financial stability para sa'yo?", kind: "Iba-iba ang ibig sabihin nito. Gusto kong malaman ang sa'yo." },
        { q: "Ano ang career goals mo sa 2027?", kind: "Susuportahan kita sa abot ng kaya ko." },
        { q: "Ano ang gusto mong ma-achieve financially sa susunod na taon?", kind: "Hindi kailangang malaki. Malinaw lang." },
        { q: "Anong financial habits ang gusto mong simulan?", kind: "Kung gusto mo, gawin natin nang magkasama." },
        { q: "Paano mo nakikita ang financial responsibilities kapag mag-asawa na?", kind: "Importante ito. Salamat sa pagiging tapat." },
        { q: "Ano ang mas mahalaga sa'yo: malaking income, financial freedom, o maraming oras para sa sarili at pamilya? Bakit?", kind: "Walang iisang tamang sagot. Ang dahilan mo ang mahalaga." },
        { q: "Ano ang willing mong isakripisyo ngayon para sa future mo?", kind: "Hindi mo kailangang isakripisyo ang sarili mo nang mag-isa." },
        { q: "Ano ang expectations mo sa marriage?", kind: "Mas mabuting marinig ngayon kaysa hulaan mamaya." },
        { q: "Para sa'yo, ano ang ibig sabihin ng pagiging committed sa isang tao?", kind: "Gusto kong malaman kung paano mo ito pinanghahawakan." }
      ],
      deeper: [
        { q: "Sa tingin mo, nakakatulong ba ang mga desisyon natin ngayon para sa future na gusto natin?", kind: "Puwede nating ayusin kung may hindi tugma." },
        { q: "Paano natin matutulungan ang isa't isa financially nang hindi nagiging pabigat sa isa't isa?", kind: "Ang tulong ay hindi dapat maging utang ng loob." },
        { q: "Pareho ba tayo ng pananaw pagdating sa marriage, finances, faith, family at lifestyle?", kind: "Kung may hindi pa pareho, doon tayo mag-usap nang matagal." },
        { q: "May expectations ka ba sa future natin na hindi pa natin napag-uusapan?", kind: "Sabihin mo ngayon. Mas magaan kapag alam natin pareho." }
      ]
    },
    {
      id: "faith",
      title: "faith",
      label: "10 minuto · pananampalataya",
      minutes: 10,
      tone: "#3d4c58",
      intro: "Mga tanong tungkol sa pananampalataya at kung paano ninyo gustong lumago bilang Christians.",
      cards: [
        { q: "Kumusta ang relationship mo kay Lord ngayong taon?", kind: "Walang dapat ikahiya sa tapat na sagot." },
        { q: "Ano ang pinakamalaking lesson na itinuro sa'yo ni God?", kind: "Salamat sa pagbabahagi. Itatago ko iyan." },
        { q: "May pagkakataon ba ngayong taon na nasubok ang faith mo?", kind: "Kung nasubok, hindi ka nag-iisa sa laban." },
        { q: "Ano ang pinaka-pinagpapasalamat mo kay Lord?", kind: "Ang pasasalamat mo ay maganda ring marinig." },
        { q: "May bagay ka bang matagal nang ipinagpe-pray?", kind: "Kung gusto mo, ipagpe-pray din kita." },
        { q: "Sa anong area ng buhay mo gusto mong mas magtiwala kay God?", kind: "Hindi mo kailangang kontrolin ang lahat." },
        { q: "Sa tingin mo, paano natin mas mapapalago ang faith natin together?", kind: "Kahit maliit na simula, okay lang." },
        { q: "Ano ang ibig sabihin sa'yo ng pagkakaroon ng God-centered relationship?", kind: "Gusto kong malaman kung paano ito magiging totoo sa atin." },
        { q: "Paano tayo magiging blessing sa ibang tao?", kind: "Ang maliit na kabaitan ay sapat nang simula." },
        { q: "Ano ang prayer mo para sa atin sa 2027?", kind: "Isasama ko ang prayer mo sa akin." }
      ],
      deeper: [
        { q: "Sa mga nangyari sa buhay mo, saan mo pinakanaramdaman ang faithfulness ni Lord?", kind: "Ang kwentong iyon ay karapat-dapat maalala." },
        { q: "May mga bagay ba tayong masyadong pinipilit kontrolin imbes na ipagkatiwala kay God?", kind: "Puwede nating bitawan iyon nang dahan-dahan, magkasama." }
      ]
    },
    {
      id: "looking-forward",
      title: "papunta sa 2027",
      label: "15 minuto · future",
      minutes: 15,
      tone: "#5a4520",
      intro: "Dito ninyo pag-usapan kung pareho ba kayo ng direksyon sa buhay, at kung anong klaseng buhay ang gusto nating buuin.",
      cards: [
        { q: "Saan mo nakikita ang sarili mo five years from now?", kind: "Kahit malabo pa, okay lang. Nagsisimula tayo sa pangarap." },
        { q: "Ano ang dream life mo?", kind: "Gusto kong marinig ang buong larawan, hindi lang ang madali." },
        { q: "Anong klaseng bahay at environment ang gusto mong tirhan?", kind: "Ang bahay ay pakiramdam din, hindi lang pader." },
        { q: "Gusto mo bang magkaroon ng sariling business balang araw?", kind: "Kung oo o hindi, susuportahan kita sa desisyon mo." },
        { q: "Ano ang mga experiences na gusto mong ma-experience natin together?", kind: "Isang listahan muna. Mamaya na ang plano." },
        { q: "Ano ang mga bagay na hindi mo kayang i-compromise sa future?", kind: "Salamat sa malinaw na hangganan. Irerespeto ko iyon." },
        { q: "Ano ang pinakamalaking fear mo pagdating sa future?", kind: "Hindi mo kailangang dalhin iyon nang mag-isa." },
        { q: "Anong klaseng couple ang gusto mong maging tayo habang tumatagal?", kind: "Gusto ko ring maging ganoon tayo. Simulan natin ngayon." }
      ],
      deeper: [
        { q: "Ano ang itsura ng peaceful life para sa'yo?", kind: "Kung ang peace mo ay ganoon, gusto kong tulungan kang abutin iyon." }
      ]
    }
  ],
  rare: {
    id: "bihira",
    title: "bihira nating itanong",
    label: "opsyonal · mas malalim",
    minutes: 0,
    tone: "#2a211c",
    intro: "Ito ang mas personal at introspective na questions. Hindi kailangang madaliin ang pagsagot. Bubuksan lang ito kung handa kayong dalawa.",
    cards: [
      { q: "Ano ang isang bagay na nahihirapan kang aminin kahit sa sarili mo?", kind: "Hindi mo kailangang tapusin ang sagot ngayon." },
      { q: "Anong experience noong bata ka ang hanggang ngayon ay nakakaapekto sa pagkatao mo?", kind: "Salamat sa tiwala. Hindi ko ito gagamitin laban sa'yo." },
      { q: "Paano nakaapekto sa pananaw mo sa pagmamahal ang kinalakihan mong pamilya?", kind: "Ang nakaraan mo ay bahagi mo. Pinapakinggan kita." },
      { q: "May sugat ka ba sa past na hanggang ngayon ay hindi mo pa tuluyang napapagaling?", kind: "Hindi kita pipiliting gumaling ngayong gabi." },
      { q: "Ano ang bagay na pakiramdam mo kailangan mong patunayan sa ibang tao?", kind: "Sa akin, hindi mo kailangang patunayan ang sarili mo." },
      { q: "Kailan mo pinakanararamdaman na hindi ka naiintindihan?", kind: "Gusto kitang intindihin, kahit hindi ko agad makuha." },
      { q: "Kung may isang bagay kang mababago sa past mo, ano iyon?", kind: "Ang pinili mong sagot ay sapat na." },
      { q: "Ano ang definition mo ng happiness ngayon kumpara noong five years ago?", kind: "Nagbabago ang tao. Okay lang iyon." },
      { q: "Nabubuhay ka ba sa buhay na gusto mo talaga o sa buhay na inaasahan ng ibang tao sa'yo?", kind: "Ang buhay mo ay sa'yo. Nandito ako." },
      { q: "Ano ang ayaw mong pagsisihan kapag tumanda ka na?", kind: "Tandaan natin iyan. Hindi lang ngayong gabi." },
      { q: "Bukod sa pera at career, ano ang ibig sabihin ng successful life para sa'yo?", kind: "Ang sagot mo ay mas mahalaga kaysa sa sukatan ng iba." },
      { q: "Kung hindi ka matatakot mabigo, ano ang gusto mong gawin sa buhay?", kind: "Kung sakaling matakot ka pa, hahawakan kita." }
    ],
    deeper: []
  },
  closing: [
    { about: "About yourself", q: "Ano ang pinakamalaking realization mo tungkol sa sarili mo ngayong 2026?", kind: "Ang realization mo ay simula, hindi hatol." },
    { about: "About life", q: "Ano ang isang bagay na matagal mo nang dinadala na gusto mong mas maintindihan ng mga taong malapit sa'yo?", kind: "Salamat sa pagbaba ng dala. Hindi ka nag-iisa." },
    { about: "About us", q: "Ano ang kailangan mo sa akin para mas maramdaman mong mahal, naiintindihan at secure ka sa relasyon natin?", kind: "Sasabihin ko rin ang sa akin. Pareho tayong aalagaan." },
    { about: "About our future", q: "Sigurado ba tayong pareho tayo ng gustong direksyon sa buhay? Ano ang kailangan pa nating pag-usapan?", kind: "Kung may natitira, babalikan natin. Hindi ito huling usapan." },
    { about: "About faith", q: "Saan mo nakita ang kabutihan ni Lord ngayong taon, at ano ang gusto mong ipagkatiwala sa Kanya sa 2027?", kind: "Ipagkatiwala natin. Hindi natin kailangang buhatin ang lahat." }
  ],
  promises: [
    "Sa 2027, gusto kong mas maging",
    "Gusto ko nang tigilan ang",
    "Gusto kong simulan ang",
    "Gusto kong mas pagtuunan ng pansin ang",
    "Gusto kong mas pagbutihin ang relasyon natin sa pamamagitan ng",
    "Gusto kong ma-experience natin together ang",
    "Gusto kong maging mas responsible financially sa pamamagitan ng",
    "Gusto kong mas mapalapit kay Lord sa pamamagitan ng",
    "Isang pangako ko sa sarili ko ay",
    "Isang pangako ko sa'yo ay"
  ],
  promiseChoices: [
    ["mas matiyaga", "mas present", "mas matatag", "mas tapat"],
    ["pag-iwas sa mahihirap na usapan", "pagkikimkim ng sama ng loob", "sobrang pag-aalala", "pagpapabukas ng mahahalagang bagay"],
    ["regular na check-in natin", "mas malinaw na paghingi ng tawad", "oras na walang phone", "maliit na gawi na aalagaan ang atin"],
    ["kalusugan ko", "oras natin together", "pananampalataya ko", "pangarap na matagal ko nang tinatabi"],
    ["mas tahimik na pakikinig", "mas madalas na pasasalamat", "mas mabilis na pag-aayos pagkatapos mag-away", "mas sinasadyang quality time"],
    ["isang biyahe na matagal na nating pinaplano", "isang bagong gawi bilang couple", "mas maraming ordinaryong araw na masaya", "isang panahon na mas tahimik at mas malapit"],
    ["mas malinaw na budget", "regular na ipon", "tapat na usapan tungkol sa pera", "mas kaunting padalos-dalos na gastos"],
    ["mas regular na panalangin", "mas madalas na pagbabasa ng Salita", "pananalangin nating dalawa", "pagsamba na mas sinasadya"],
    ["aalagaan ko ang katawan at isip ko", "tatapusin ko ang mga sinimulan ko", "hindi ko tatalikuran ang mga pangarap ko", "magpapahinga ako kapag kailangan"],
    ["makikinig ako bago ako sumagot", "sasabihin ko ang totoo nang may lambing", "pipiliin kita araw-araw", "mananatili ako kapag mahirap"]
  ],
  personalChoice: "Sasabihin ko nang personal",
  sections: [
    {
      id: "s1",
      title: "1. Balikan natin ang 2026",
      intro: "Mga tanong tungkol sa mga pinagdaanan, masasayang alaala, at mga hindi inaasahang nangyari.",
      questions: [
        "Kung ilalarawan mo ang 2026 mo sa tatlong salita, ano ang mga iyon?",
        "Ano ang pinaka-masayang nangyari sa'yo ngayong taon?",
        "Ano ang pinakamahirap na pinagdaanan mo?",
        "Ano ang nangyari ngayong taon na hindi mo talaga inaasahan?",
        "Ano ang pinaka-proud kang nagawa mo?",
        "May nangyari ba ngayong taon na nagpabago ng pananaw mo sa buhay?",
        "Kung may isang araw kang puwedeng balikan ngayong taon, anong araw iyon at bakit?",
        "Ano ang isang bagay na hindi nangyari ngayong taon pero umaasa kang mangyari sana?",
        "Ano ang pinakamalaking realization mo ngayong taon?",
        "Kung may isang bagay kang gustong iwan sa 2026, ano iyon?"
      ],
      deeper: [
        "Sa lahat ng pinagdaanan mo ngayong taon, ano ang pinakamalaking pagbabago sa pagkatao mo?",
        "Masaya ka ba sa direksyon ng buhay mo ngayon?"
      ]
    },
    {
      id: "s2",
      title: "2. Kilalanin natin ang sarili natin",
      intro: "Mga tanong tungkol sa personal growth, insecurities, pagkakamali, at mga bagay na gusto pa nating baguhin sa sarili.",
      questions: [
        "Sa anong bagay mo masasabi na mas nag-mature ka ngayong taon?",
        "Ano ang natutunan mo tungkol sa sarili mo na ngayon mo lang napansin?",
        "Ano ang weakness mo na mas naging aware ka ngayong taon?",
        "May takot ka bang nalampasan?",
        "Ano ang bagay na gusto mo pang baguhin sa sarili mo?",
        "May ugali ka bang gusto mo nang tigilan?",
        "Ano ang isang bagay na pinagsisisihan mo at ano ang natutunan mo roon?",
        "Kailan mo naramdaman na proud na proud ka sa sarili mo?",
        "Ano ang gusto mong mas maintindihan ng ibang tao tungkol sa'yo?",
        "Sa tingin mo, anong klaseng tao ka na ngayon kumpara noong January?"
      ],
      deeper: [
        "Masaya ka ba talaga sa kung sino ka ngayon?",
        "May parte ba ng sarili mo na nahihirapan ka pa ring tanggapin?"
      ]
    },
    {
      id: "s3",
      title: "3. Tayo naman: Kumusta ang relasyon natin?",
      intro: "Mga tanong para malaman kung paano ninyo naranasan ang relasyon ninyo ngayong taon.",
      questions: [
        "Ano ang pinaka-favorite mong memory natin ngayong taon?",
        "Kailan mo naramdaman na pinakamahal kita?",
        "Ano ang pinaka-na-appreciate mo sa akin?",
        "May pagkakataon ba na naramdaman mong hindi kita naiintindihan?",
        "Ano ang sa tingin mo ay maganda nating nagagawa bilang mag-partner?",
        "May bagay ba tayong dapat mas pagbutihin bilang couple?",
        "Ano ang natutunan mo tungkol sa pagmamahal dahil sa relasyon natin?",
        "May pagkakataon ba na may gusto kang sabihin sa akin pero pinili mong sarilinin?",
        "Sa tingin mo, mas nakikilala ba natin ang isa't isa habang tumatagal?",
        "Ano ang gusto mong mas madalas nating gawin together?"
      ],
      deeper: [
        "May pagkakataon ba na naramdaman mong mag-isa ka kahit magkasama tayo?",
        "May mga pangangailangan ka ba sa relasyon na nahihirapan kang sabihin sa akin?",
        "Sa tingin mo, pareho ba tayong nag-e-effort para mapanatiling healthy ang relasyon natin?",
        "Ano ang gusto mong maging mas maganda sa relasyon natin pagdating ng 2027?"
      ]
    },
    {
      id: "s4",
      title: "4. Emotions, love at understanding",
      intro: "Mga tanong para mas maintindihan kung paano ninyo nararamdaman at ipinapakita ang pagmamahal.",
      questions: [
        "Ano ang nagpaparamdam sa'yo na mahalaga ka?",
        "Ano ang nagpaparamdam sa'yo ng security sa isang relasyon?",
        "Kapag may problema ka, mas gusto mo bang kausapin kita o bigyan muna kita ng space?",
        "Kapag nasasaktan ka, paano ka kadalasang nagre-react?",
        "Madali ba para sa'yo na sabihin kapag may problema ka?",
        "Ano ang mga bagay na nakakapagparamdam sa'yo na hindi ka pinapahalagahan?",
        "Anong klaseng reassurance ang kailangan mo kapag nag-o-overthink ka?",
        "Paano kita mas mamahalin nang hindi rin natin nakakalimutan ang sarili nating pangangailangan?",
        "May kailangan ka ba sa akin na hindi mo masyadong nasasabi?",
        "Para sa'yo, ano ba talaga ang ibig sabihin ng unconditional love?"
      ],
      deeper: [
        "May mga pagkakataon ba na hindi mo nararamdamang emotionally supported ka?",
        "Ano ang pinakamahirap para sa'yo kapag may hindi tayo pagkakaintindihan?",
        "Ano ang gusto mong maintindihan ko tungkol sa paraan mo ng pagmamahal?"
      ]
    },
    {
      id: "s5",
      title: "5. Pera, trabaho at financial goals",
      intro: "Hindi lang tungkol sa kung magkano ang kinikita, kundi kung paano ninyo gustong buuin ang future ninyo.",
      questions: [
        "Masaya ka ba sa estado ng career mo ngayon?",
        "Ano ang pinakamalaking financial lesson mo ngayong taon?",
        "May financial decision ka bang pinagsisisihan?",
        "Ano ang ibig sabihin ng financial stability para sa'yo?",
        "Ano ang career goals mo sa 2027?",
        "Ano ang gusto mong ma-achieve financially sa susunod na taon?",
        "Anong financial habits ang gusto mong simulan?",
        "Paano mo nakikita ang financial responsibilities kapag mag-asawa na?",
        "Ano ang mas mahalaga sa'yo: malaking income, financial freedom, o maraming oras para sa sarili at pamilya? Bakit?",
        "Ano ang willing mong isakripisyo ngayon para sa future mo?"
      ],
      deeper: [
        "Sa tingin mo, nakakatulong ba ang mga desisyon natin ngayon para sa future na gusto natin?",
        "Paano natin matutulungan ang isa't isa financially nang hindi nagiging pabigat sa isa't isa?"
      ]
    },
    {
      id: "s6",
      title: "6. Faith at relationship with God",
      intro: "Mga tanong tungkol sa pananampalataya at kung paano ninyo gustong lumago bilang Christians.",
      questions: [
        "Kumusta ang relationship mo kay Lord ngayong taon?",
        "Ano ang pinakamalaking lesson na itinuro sa'yo ni God?",
        "May pagkakataon ba ngayong taon na nasubok ang faith mo?",
        "Ano ang pinaka-pinagpapasalamat mo kay Lord?",
        "May bagay ka bang matagal nang ipinagpe-pray?",
        "Sa anong area ng buhay mo gusto mong mas magtiwala kay God?",
        "Sa tingin mo, paano natin mas mapapalago ang faith natin together?",
        "Ano ang ibig sabihin sa'yo ng pagkakaroon ng God-centered relationship?",
        "Paano tayo magiging blessing sa ibang tao?",
        "Ano ang prayer mo para sa atin sa 2027?"
      ],
      deeper: [
        "Sa mga nangyari sa buhay mo, saan mo pinakanaramdaman ang faithfulness ni Lord?",
        "May mga bagay ba tayong masyadong pinipilit kontrolin imbes na ipagkatiwala kay God?"
      ]
    },
    {
      id: "s7",
      title: "7. Future natin: Anong klaseng buhay ang gusto nating buuin?",
      intro: "Dito ninyo pag-usapan kung pareho ba kayo ng direksyon at expectations sa buhay.",
      questions: [
        "Saan mo nakikita ang sarili mo five years from now?",
        "Ano ang dream life mo?",
        "Anong klaseng bahay at environment ang gusto mong tirhan?",
        "Gusto mo bang magkaroon ng sariling business balang araw?",
        "Ano ang mga experiences na gusto mong ma-experience natin together?",
        "Ano ang mga bagay na hindi mo kayang i-compromise sa future?",
        "Ano ang pinakamalaking fear mo pagdating sa future?",
        "Ano ang expectations mo sa marriage?",
        "Para sa'yo, ano ang ibig sabihin ng pagiging committed sa isang tao?",
        "Anong klaseng couple ang gusto mong maging tayo habang tumatagal?"
      ],
      deeper: [
        "Pareho ba tayo ng pananaw pagdating sa marriage, finances, faith, family at lifestyle?",
        "Ano ang itsura ng peaceful life para sa'yo?",
        "May expectations ka ba sa future natin na hindi pa natin napag-uusapan?"
      ]
    },
    {
      id: "s8",
      title: "8. Mga tanong na bihira nating itanong sa isa't isa",
      intro: "Ito ang mas personal at introspective na questions. Hindi kailangang madaliin ang pagsagot.",
      questions: [
        "Ano ang isang bagay na nahihirapan kang aminin kahit sa sarili mo?",
        "Anong experience noong bata ka ang hanggang ngayon ay nakakaapekto sa pagkatao mo?",
        "Paano nakaapekto sa pananaw mo sa pagmamahal ang kinalakihan mong pamilya?",
        "May sugat ka ba sa past na hanggang ngayon ay hindi mo pa tuluyang napapagaling?",
        "Ano ang bagay na pakiramdam mo kailangan mong patunayan sa ibang tao?",
        "Kailan mo pinakanararamdaman na hindi ka naiintindihan?",
        "Kung may isang bagay kang mababago sa past mo, ano iyon?",
        "Ano ang definition mo ng happiness ngayon kumpara noong five years ago?",
        "Nabubuhay ka ba sa buhay na gusto mo talaga o sa buhay na inaasahan ng ibang tao sa'yo?",
        "Ano ang ayaw mong pagsisihan kapag tumanda ka na?",
        "Bukod sa pera at career, ano ang ibig sabihin ng successful life para sa'yo?",
        "Kung hindi ka matatakot mabigo, ano ang gusto mong gawin sa buhay?"
      ],
      deeper: []
    },
    {
      id: "s9",
      title: "9. Mga gusto nating gawin sa 2027",
      intro: "Pagkatapos ng reflection, mag-set naman kayo ng intentions para sa susunod na taon. Puwede ninyong kumpletuhin ang mga pangungusap na ito.",
      questions: [
        "Sa 2027, gusto kong mas maging ______.",
        "Gusto ko nang tigilan ang ______.",
        "Gusto kong simulan ang ______.",
        "Gusto kong mas pagtuunan ng pansin ang ______.",
        "Gusto kong mas pagbutihin ang relasyon natin sa pamamagitan ng ______.",
        "Gusto kong ma-experience natin together ang ______.",
        "Gusto kong maging mas responsible financially sa pamamagitan ng ______.",
        "Gusto kong mas mapalapit kay Lord sa pamamagitan ng ______.",
        "Isang pangako ko sa sarili ko ay ______.",
        "Isang pangako ko sa'yo ay ______."
      ],
      deeper: []
    }
  ]
};
