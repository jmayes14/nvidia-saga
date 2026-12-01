/* All facts live here. Every item names its sources (keys of SOURCES). */
const SOURCES = {
  bis_2022:{t:"Commerce Dept (BIS): New export controls on advanced computing and chipmaking items to China (Oct 7, 2022)",u:"https://www.bis.gov/press-release/commerce-implements-new-export-controls-advanced-computing-semiconductor-manufacturing-items-peoples",k:"official"},
  bis_2023:{t:"Commerce Dept (BIS): Commerce strengthens restrictions on advanced computing chips (Oct 17, 2023)",u:"https://www.bis.gov/press-release/commerce-strengthens-restrictions-advanced-computing-semiconductors-semiconductor-manufacturing-equipment",k:"official"},
  doj_mega:{t:"DOJ & Commerce joint statement on the Megaspeed investigation (Nov 18, 2026)",u:"https://www.justice.gov/opa/pr/joint-statement-department-commerce-and-department-justice-megaspeed-investigation",k:"official"},
  doj_smci:{t:"DOJ: Three charged with conspiring to divert AI technology to China (Mar 19, 2026)",u:"https://www.justice.gov/opa/pr/three-charged-conspiring-unlawfully-divert-cutting-edge-us-artificial-intelligence",k:"official"},
  doj_lui:{t:"DOJ: California man arrested for smuggling more than $300 million in servers to China (Oct 2026)",u:"https://www.justice.gov/opa/pr/california-man-arrested-smuggling-more-300-million-export-controlled-computer-servers-china",k:"official"},
  doj_hao:{t:"DOJ: U.S. authorities shut down major China-linked AI tech smuggling network",u:"https://www.justice.gov/opa/pr/us-authorities-shut-down-major-china-linked-ai-tech-smuggling-network",k:"official"},
  doj_fl:{t:"DOJ: U.S. citizens and Chinese nationals arrested for exporting AI technology to China",u:"https://www.justice.gov/opa/pr/us-citizens-and-chinese-nationals-arrested-exporting-artificial-intelligence-technology",k:"official"},
  doj_zke:{t:"DOJ: Chinese national and two U.S. citizens charged with conspiring to smuggle AI technology (Mar 25, 2026)",u:"https://www.justice.gov/opa/pr/chinese-national-and-two-us-citizens-charged-conspiring-smuggle-artificial-intelligence",k:"official"},
  doj_alx:{t:"DOJ: Two Chinese nationals arrested on complaint alleging illegal shipment of AI chips (ALX Solutions)",u:"https://www.justice.gov/opa/pr/two-chinese-nationals-arrested-complaint-alleging-they-illegally-shipped-china-sensitive",k:"official"},
  fr:{t:"Federal Register 2026-23999: Additions to the Entity List (Nov 25, 2026)",u:"https://regulations.justia.com/regulations/fedreg/2026/11/25/2026-23999.html",k:"official"},
  nv_ceo:{t:"NVIDIA: NVIDIA Announces CEO Transition (Nov 12, 2026)",u:"https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition",k:"official"},
  s_mega:{t:"Sayari: Megaspeed International Pte Ltd",u:"https://graph.sayari.com/resource/entity/FN6-5HO_izVKgXRmQfy1jg",k:"sayari"},
  s_speed:{t:"Sayari: Speedmatrix Sdn Bhd",u:"https://graph.sayari.com/resource/entity/mT36ZKxU6CJ3k_iSvPbE7g",k:"sayari"},
  s_swift:{t:"Sayari: Swiftdata Pte Ltd",u:"https://graph.sayari.com/resource/entity/suMpm_3sU-j4OqC5_21HYA",k:"sayari"},
  s_msf:{t:"Sayari: MSFusion Sdn Bhd",u:"https://graph.sayari.com/resource/entity/iIGaqak0QygB_eecCv2FTQ",k:"sayari"},
  s_earth:{t:"Sayari: Earthmade Computer Corp",u:"https://graph.sayari.com/resource/entity/ob7j-81fFqM7oiphErBjLQ",k:"sayari"},
  s_aivres:{t:"Sayari: Aivres Systems Inc",u:"https://graph.sayari.com/resource/entity/AyIzhROGRdxVhVGRWL0WnQ",k:"sayari"},
  tw:{t:"Taiwan indicts nine over Nvidia B300 servers sent to China (Aug 24, 2026)",via:"Reuters and Focus Taiwan",u:"https://www.implicator.ai/taiwan-indicts-nine-over-74-nvidia-b300-servers-routed-to-china",k:"news"},
  sg_mha:{t:"AsiaOne: Singapore MHA on Megaspeed and Alice Huang",u:"https://www.asiaone.com/singapore/alice-huang-singapore-entry-ban-nvidia-megaspeed",k:"news"},
  ap_mega:{t:"AP via The Independent: Megaspeed says Alice Huang left in 2025",u:"https://www.independent.co.uk/news/nvidia-singapore-chinese-todd-blanche-donald-trump-b3085208.html",k:"news"},
  cnbc_li:{t:"CNBC: U.S. probes Megaspeed, Alice Huang as new figure emerges (Nov 23, 2026)",u:"https://www.cnbc.com/amp/2026/11/23/nvidia-megaspeed-chipmaker-us.html",k:"news"},
  ft_aivres:{t:"Megaspeed, Aivres and Inspur",via:"the Financial Times",u:"https://mlq.ai/news/ft-investigation-links-alice-huangs-megaspeed-to-a-gaming-group-inspurs-us-unit-and-an-alleged-prince-group-figure",k:"news"},
  wired:{t:"WIRED: 4 people indicted in alleged conspiracy to smuggle supercomputers and Nvidia chips",u:"https://www.wired.com/story/smuggling-supercomputers-china-nvidia-indictment",k:"news"},
  h200:{t:"CRN Asia: Trump greenlights Nvidia H200 sales to China",u:"https://www.crnasia.com/news/2026/components-and-peripherals/trump-greenlights-nvidia-h200-chip-sales-to-china-after-mont?itc=refresh",k:"news"}
};
const KIND = {official:["t-official","Official"],news:["t-news","News"],sayari:["t-sayari","Sayari"]};

const CASES = [
  {id:"smci", title:"Super Micro co-founder case", where:"U.S. · Southern District of New York", when:"Unsealed Mar 19, 2026", status:"alleged", juris:"us",
   pts:["Three people charged: a Super Micro co-founder, its Taiwan general manager (a fugitive), and a broker described as a \"fixer.\"",
        "An unnamed Southeast Asian \"Company-1\" bought about $2.5 billion of servers in 2024–2025, supposedly for its own use.",
        "At least about $510 million was diverted to China between late April and mid-May 2025 alone.",
        "Thousands of non-working \"dummy\" servers were allegedly staged to fool Super Micro's auditors and a Commerce Department inspection."],
   src:["doj_smci"]},
  {id:"taiwan", title:"Taiwan B300 case", where:"Taiwan · Keelung District Prosecutors", when:"Indicted Aug 24, 2026", status:"alleged", juris:"asia",
   pts:["Nine people charged, including a distribution manager at NVIDIA's Taiwan office and two Super Micro Taiwan sales managers.",
        "130 servers with B300 chips were ordered for a supposed Taiwan facility. 74 reached China (50 via Indonesia, 16 directly, 8 via Japan and Hong Kong). Customs stopped 56.",
        "The charges are forgery and breach of trust. Breaking U.S. export rules isn't itself a crime in Taiwan. Neither company was charged."],
   src:["tw"]},
  {id:"earthmade", title:"Earthmade Computer case", where:"U.S. · Central District of California", when:"Announced Oct 2026", status:"alleged", juris:"us",
   pts:["Owner Greg Lui is charged with smuggling more than $300 million of GPU servers to China through Malaysia and Singapore.",
        "From January to October 2024, Earthmade allegedly received more than $176 million from two Malaysia-based shipping companies.",
        "Sayari shows Earthmade Computer Corp was registered in California on Nov 10, 2023, describes its business as \"Resell Computer Hardware,\" and lists Lui as CEO."],
   src:["doj_lui","s_earth"]},
  {id:"hao", title:"Hao Global / \"SANDKYAN\" network", where:"U.S. · Southern District of Texas", when:"Plea Oct 10, 2025", status:"guilty", juris:"us",
   pts:["Alan Hao Hsu and his Houston-area company Hao Global LLC pleaded guilty to smuggling. Between Oct 2024 and May 2025 they exported or tried to export at least $160 million of H100 and H200 GPUs.",
        "Hsu and Hao Global received more than $50 million wired from China to fund it.",
        "Two other men are charged. Workers allegedly peeled off NVIDIA labels and relabeled the GPUs \"SANDKYAN,\" a fake brand.",
        "More than $50 million in NVIDIA hardware and cash was seized."],
   src:["doj_hao"]},
  {id:"florida", title:"Florida \"real estate\" case", where:"U.S. · Middle District of Florida", when:"Indictment unsealed", status:"alleged", juris:"us",
   pts:["Four people charged. Prosecutors say they shipped GPUs to China through Malaysia and Thailand between September 2023 and November 2025, including 400 A100 GPUs.",
        "The front company, Janford Realtor LLC in Tampa, \"was never involved in any real estate transactions,\" according to the Justice Department.",
        "Attempts to ship 10 HPE supercomputers with H100 chips and 50 H200 chips were stopped.",
        "More than $3.89 million was allegedly wired from China to pay for it."],
   src:["doj_fl","wired"]},
  {id:"zke", title:"\"GPU Partnership\" chat case", where:"U.S. · DOJ National Security Division", when:"Announced Mar 25, 2026", status:"alleged", juris:"us",
   pts:["A Chinese national and two U.S. citizens are charged with conspiring to smuggle GPUs to China.",
        "Prosecutors quote a group chat: \"I'm not breaking my back. I fake these weeks ago,\" about fake company documents."],
   src:["doj_zke"]},
  {id:"alx", title:"ALX Solutions case", where:"U.S. · Central District of California", when:"Complaint, 2025", status:"alleged", juris:"us",
   pts:["Two Chinese nationals and their El Monte, California company allegedly exported AI chips to China from Oct 2022 to Jul 2025.",
        "Prosecutors say the company was founded shortly after the license rules took effect."],
   src:["doj_alx"]},
  {id:"megaspeed", title:"Megaspeed investigation", where:"U.S. DOJ + Commerce · Singapore police", when:"Open since 2024 · Entity List Nov 23, 2026", status:"open", juris:"asia",
   pts:["Commerce opened an investigation in 2024. NVIDIA put Megaspeed on its \"no sell\" list in June 2025. The Justice Department now leads a criminal investigation.",
        "Singapore is investigating servers that passed through Singapore to Malaysia and were suspected of going on to other destinations, contrary to customs declarations.",
        "Separately, a Chinese national, Li Ming, is charged in Singapore with misleading Super Micro. Megaspeed isn't named in those charges.",
        "No charges against Megaspeed. The company says it runs a lawful business."],
   src:["doj_mega","fr","sg_mha","cnbc_li","ap_mega"]}
];

/* Route map: real coordinates [lon, lat]. Points mark the place named in the source, not exact addresses. */
const RPLACES = {
  us:  {c:[-121.9,37.35], l:"United States"},
  la:  {c:[-118.05,34.02], l:"Los Angeles area"},
  sj:  {c:[-121.9,37.35], l:"San Jose, CA"},
  fl:  {c:[-82.46,27.95], l:"Florida"},
  tx:  {c:[-95.6,29.6],   l:"Texas"},
  tw:  {c:[121.3,24.9],   l:"Taiwan"},
  jp:  {c:[139.7,35.7],   l:"Japan"},
  hk:  {c:[114.17,22.3],  l:"Hong Kong"},
  cn:  {c:[113.5,31.0],   l:"Mainland China", end:true},
  kl:  {c:[101.69,3.14],  l:"Kuala Lumpur"},
  jb:  {c:[103.65,1.75],  l:"Johor, Malaysia"},
  my:  {c:[101.2,4.6],    l:"Malaysia"},
  sg:  {c:[103.82,1.29],  l:"Singapore"},
  id:  {c:[106.8,-6.2],   l:"Indonesia"},
  th:  {c:[100.5,13.75],  l:"Thailand"},
  sea: {c:[107.5,8.5],    l:"SE Asia (country not named)", fuzzy:true}
};
/* Leg types: ship = shipment described in charges/statements; sus = suspected, unproven;
   money = payment; trade = trade-record link (legal on its face). */
const RCASES = {
  smci:{n:"Super Micro co-founder", value:"~$2.5B bought", src:"doj_smci", steps:[
    {at:"us", t:"\"Company-1\" orders servers from the U.S. manufacturer, claiming to be the end user. Many are assembled in the United States."},
    {legs:[["us","tw","ship"]], t:"The servers ship to the manufacturer's facilities in Taiwan."},
    {legs:[["tw","sea","ship"]], t:"They are delivered to Company-1 elsewhere in Southeast Asia. The indictment doesn't name the country."},
    {legs:[["sea","cn","ship"]], t:"A logistics company repacks them in unmarked boxes and ships them to China. At least about $510 million went this way between late April and mid-May 2025 alone."},
    {at:"sea", flag:"fake", t:"For an August 2025 audit, thousands of non-working \"dummy\" servers are staged in Company-1's warehouse. A hair dryer is used to swap serial-number stickers."}
  ]},
  taiwan:{n:"Taiwan B300", value:"130 servers", src:"tw", steps:[
    {at:"tw", flag:"fake", t:"130 B300 servers are ordered for a supposed data center in Taiwan. An inspection found it lacked the racks, power and bandwidth to run them."},
    {legs:[["tw","id","ship"],["id","cn","ship"]], t:"50 servers go to Indonesia, then on to China."},
    {legs:[["tw","cn","ship"]], t:"16 servers go directly to China."},
    {legs:[["tw","jp","ship"],["jp","hk","ship"],["hk","cn","ship"]], t:"8 servers go through a defendant-controlled Japanese company and Hong Kong to China."},
    {at:"tw", flag:"stop", t:"Taiwan customs stops the remaining 56, which had been declared for Japan."}
  ]},
  earthmade:{n:"Earthmade", value:">$300M", src:"doj_lui", steps:[
    {legs:[["my","la","money"]], t:"From January to October 2024, two Malaysia-based shipping companies pay Earthmade more than $176 million."},
    {legs:[["la","kl","ship"]], t:"January 2024: 27 servers (about $7.6 million) ship from Los Angeles to Kuala Lumpur. The packing list says they are export-controlled."},
    {legs:[["la","sg","ship"]], t:"Freight forwarders send other servers to Singapore, where no license is needed."},
    {legs:[["kl","cn","ship"],["sg","cn","ship"]], t:"Co-conspirators reship them to China. In March 2024, a co-conspirator emails a Malaysian official that the 27 servers went to a China-based buyer."}
  ]},
  florida:{n:"Florida case", value:"400 A100s", src:"doj_fl", steps:[
    {legs:[["cn","fl","money"]], t:"More than $3.89 million is wired from China to fund the scheme."},
    {legs:[["fl","th","ship"],["fl","my","ship"],["th","cn","ship"],["my","cn","ship"]], t:"Using Janford Realtor, a Tampa \"real estate\" company that never did real estate, they buy GPUs and send them to China through Malaysia and Thailand, including 400 A100s exported between October 2024 and January 2025."},
    {at:"fl", flag:"stop", t:"Law enforcement stops the next two exports: 10 HPE supercomputers with H100 chips, and 50 H200 GPUs."}
  ]},
  hao:{n:"Hao Global / SANDKYAN", value:"≥$160M", src:"doj_hao", steps:[
    {legs:[["cn","tx","money"]], t:"Hsu and Hao Global receive more than $50 million in wire transfers from China to fund the scheme (guilty plea)."},
    {at:"tx", flag:"fake", t:"GPUs bought through straw purchasers have their NVIDIA labels removed in U.S. warehouses and are relabeled \"SANDKYAN,\" a fake brand, then declared as generic computer parts."},
    {legs:[["tx","hk","ship"],["tx","cn","ship"]], t:"They are shipped, or attempted to be shipped, to China and Hong Kong. Hao Global's exports total at least $160 million (guilty plea)."},
    {at:"tx", flag:"stop", t:"Authorities seize more than $50 million in NVIDIA hardware and cash."}
  ]},
  megaspeed:{n:"Megaspeed (under investigation)", value:"not charged", src:"sg_mha", steps:[
    {legs:[["sj","jb","trade"]], t:"Sayari trade records show Aivres, a San Jose server maker that Sayari records as an Inspur subsidiary, shipping to Speedmatrix, Megaspeed's Malaysian subsidiary at Johor data centers. A trade record alone doesn't show wrongdoing.", src:"s_speed"},
    {legs:[["sg","jb","ship"]], t:"Singapore says servers bought through Megaspeed were exported from Singapore to Malaysia without entering the Singapore market."},
    {legs:[["jb","cn","sus"]], t:"Singapore suspects they then went to other destinations, contrary to customs declarations. That last leg hasn't been proven, and Megaspeed hasn't been charged."}
  ]}
};

const NODES = {
  road:{x:150,y:70,t:"7Road International HK",s:"Hong Kong · former owner",type:"co",id:"2tnN1g-2O6Y6qClgUtLmCQ",
    d:"Former 100% shareholder of the Singapore company when it was still called 7Road International. Reporting says 7Road was the overseas arm of a Chinese video-game developer. Sayari connects it to Chinese owners further up the chain, but marks that link only as \"possibly the same,\" so it isn't treated as confirmed here.",src:["s_mega","ap_mega"]},
  tan:{x:470,y:60,t:"Tan Yong Pong",s:"Singapore · director, 100% owner",type:"person",id:"UgBjqNy6EV40_Aq5bF6rng",
    d:"Recorded as director and 100% shareholder of Swiftdata. AP reports Megaspeed's shares moved to an entity he owns by November 2023, after a British Virgin Islands company (Huang Le Limited) had held them from March 2023. He hasn't been accused of wrongdoing.",src:["s_swift","ap_mega"]},
  swift:{x:470,y:180,t:"Swiftdata Pte Ltd",s:"Singapore · reg. Oct 31, 2023",type:"co",listed:true,id:"suMpm_3sU-j4OqC5_21HYA",
    d:"Megaspeed's parent company, holding 100%. Registered Oct 31, 2023, weeks before it took ownership. Its business is listed as data processing and hosting. Added to the Entity List Nov 23, 2026.",src:["s_swift","fr"]},
  mega:{x:470,y:310,t:"Megaspeed International",s:"Singapore · reg. 2015 · renamed 2023",type:"co",listed:true,id:"FN6-5HO_izVKgXRmQfy1jg",
    d:"Registered Sep 28, 2015 as 7Road International Pte Ltd and renamed in 2023. Its business is listed as cloud services, data hosting and games publishing. Owns the Malaysian and Australian subsidiaries. Trade records show it trading with Giga Computing. NVIDIA placed it on a \"no sell\" list in June 2025. Under criminal investigation, not charged. Added to the Entity List Nov 23, 2026.",src:["s_mega","doj_mega","fr"]},
  au:{x:760,y:180,t:"Megaspeed Australia",s:"Australia · 100% owned",type:"co",id:"9N2Dh4EYOE2zTmNTiWU5Dg",
    d:"A 100% subsidiary of Megaspeed International. Not among the seven companies added to the Entity List.",src:["s_mega"]},
  my:{x:830,y:290,t:"Megaspeed Intl Sdn Bhd",s:"Malaysia · reg. Jul 3, 2024",type:"co",listed:true,id:"URvHx-DKHorck1VqtP1WTg",
    d:"A 100% subsidiary of Megaspeed International, with data processing and hosting as its business. Also recorded as \"PT Megaspeed International,\" the name the Entity List uses under Malaysia.",src:["s_mega","fr"]},
  msf:{x:830,y:410,t:"MSFusion Sdn Bhd",s:"Malaysia · reg. Mar 7, 2024",type:"co",listed:true,id:"iIGaqak0QygB_eecCv2FTQ",
    d:"Previously owned by Megaspeed International and Speedmatrix. Now recorded as 100% owned by WFCT Cayman Holdings. Data center and hosting business. Added to the Entity List Nov 23, 2026.",src:["s_msf","fr"]},
  wfct:{x:830,y:540,t:"WFCT Cayman Holdings",s:"Cayman · current owner of MSFusion",type:"co",id:"I8IaygQ--6o2L3Fgq6f9Hw",
    d:"Its only relationship in Sayari is owning 100% of MSFusion. No owner on record. Not on the Entity List.",src:["s_msf"]},
  speed:{x:470,y:450,t:"Speedmatrix Sdn Bhd",s:"Malaysia · reg. Feb 7, 2024",type:"co",listed:true,id:"mT36ZKxU6CJ3k_iSvPbE7g",
    d:"Megaspeed's Malaysian subsidiary, with addresses at data center campuses in Johor. Sayari shows more than 2,000 incoming shipments and about two dozen outgoing. Its main suppliers are Aivres Systems and Giga Computing. It shipped to Megaspeed (Thailand), NVIDIA International and a Hong Kong logistics company. The FT reports about $4.6 billion of imports declared from Aivres. Added to the Entity List Nov 23, 2026.",src:["s_speed","ft_aivres","fr"]},
  th:{x:600,y:585,t:"Megaspeed (Thailand)",s:"Thailand",type:"co",listed:true,id:"hQbwuakMImkx8B3YhbGlcw",
    d:"Receives shipments from Speedmatrix, according to trade records. Added to the Entity List Nov 23, 2026.",src:["s_speed","fr"]},
  nvi:{x:340,y:590,t:"NVIDIA International",s:"NVIDIA affiliate",type:"co",id:"iJawlPiLiOXM3i57Q5wQpw",
    d:"Trade records show shipments from Speedmatrix to this NVIDIA affiliate. The records don't say what they contained or why. Hardware returns are common.",src:["s_speed"]},
  aivres:{x:130,y:410,t:"Aivres Systems",s:"U.S. server maker · not listed",type:"co",id:"AyIzhROGRdxVhVGRWL0WnQ",
    d:"A U.S. server maker in San Jose. Sayari records it as a subsidiary of Inspur Electronic Information Industry, part of the Inspur group on the Entity List since 2023. Aivres itself isn't on the list. Sayari's trade records show it as Speedmatrix's largest supplier. The NYT reports it exported at least $5.6 billion of technology to Southeast Asia from April 2024 to February 2026.",src:["s_aivres","s_speed","ft_aivres"]},
  inspur:{x:130,y:250,t:"Inspur (China)",s:"parent · Entity List 2023",type:"co",listed:true,id:"z1jH7m8HkjpQBo_MS76W3A",
    d:"Inspur Electronic Information Industry, a major Chinese server maker. Sayari records Aivres as its subsidiary. The Inspur group was added to the Entity List in March 2023.",src:["s_aivres","ft_aivres"]},
  giga:{x:150,y:540,t:"Giga Computing",s:"Taiwan server maker",type:"co",id:"uS70FSscYjnSmIHjz_I0rA",
    d:"A Taiwanese server maker. Trade records show it shipping to both Megaspeed International and Speedmatrix. Nothing here suggests it did anything wrong.",src:["s_mega","s_speed"]},
  apex:{x:760,y:60,t:"Apex Enterprise Solutions",s:"Singapore",type:"co",listed:true,id:null,
    d:"Added to the Entity List with the Megaspeed companies on Nov 23, 2026. Reporting says Speedmatrix pledged equipment to Apex under a June 2024 agreement. Not traced in Sayari for this snapshot.",src:["fr"]}
};
const EDGES = [
  ["tan","swift","own"],["swift","mega","own"],["road","mega","former"],
  ["mega","au","own"],["mega","my","own"],["mega","speed","own"],["mega","msf","former"],["wfct","msf","own"],
  ["inspur","aivres","parent"],["aivres","speed","trade"],["giga","speed","trade"],["giga","mega","trade"],
  ["speed","th","trade"],["speed","nvi","trade"]
];
