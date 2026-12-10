const ERA_ANCHORS = [1998, 2004, 2009, 2012, 2016, 2020, 2026];

const DEFAULT_EMBEDS = {
  youtube: "https://youtu.be/2muVVnWAXmM?si=0pNpuCXQyINkzxdk",
  instagram: "https://www.instagram.com/reel/DSRiMJpkhzD/?gwpx=MWwyeDFuNGkwaTFobg==",
  tiktok: "https://vt.tiktok.com/ZSGLnS8jt/",
  facebook: "https://www.facebook.com/share/r/1ECryVoreW/"
};

const ERAS = {
  1998: {
    os:"Windows 98 SE", style:"classic", browser:"Netscape Navigator 4.5", chatApp:"mIRC #nostalgia",
    musicApp:"Winamp 2.0", musicSkin:"winamp", musicGlyph:"⚡", musicNote:"Winamp (1997) · 1998 Top Viral Hits",
    songs:[
      {title:"...Baby One More Time",artist:"Britney Spears",q:"Britney Spears Baby One More Time"},
      {title:"Iris",artist:"Goo Goo Dolls",q:"Goo Goo Dolls Iris"},
      {title:"Believe",artist:"Cher",q:"Cher Believe"}
    ],
    sysLabel:"My Computer", status:"Done (56.6 kbps)", botName:"CyberSurfer98",
    stats:{users:"147M (~2.5% world)",speed:"56k Dial-Up",topBrowser:"Netscape 4 / IE 4",milestone:"GeoCities, Yahoo! & Google Beta"},
    slang:[
      {label:"a/s/l?",reply:"21/m/USA — u new to #nostalgia?"},
      {label:"brb mom needs phone",reply:"hurry back!! don't drop the modem!"},
      {label:"winamp llama!",reply:"Winamp, it really whips the llama's ass!!"}
    ],
    sites:[
      {name:"Space Jam (1998)",url:"spacejam.com"},
      {name:"Yahoo! (1998)",url:"yahoo.com"},
      {name:"GeoCities",url:"geocities.com"},
      {name:"CNN (1998)",url:"cnn.com"}
    ],
    memes:[
      {art:"👶",wiki:"Dancing_baby",name:"Dancing Baby",year:"1998",desc:"Viral 3D-animated email & homepage GIF.",src:"https://en.wikipedia.org/wiki/Dancing_baby"},
      {art:"👾",wiki:"All_your_base_are_belong_to_us",name:"All Your Base",year:"1998",desc:"Sega Zero Wing mistranslation forum meme.",src:"https://en.wikipedia.org/wiki/All_your_base_are_belong_to_us"},
      {art:"🌐",wiki:"GeoCities",name:"GeoCities Homepages",year:"1998",desc:"Neighborhood personal HTML pages & GIFs.",src:"https://en.wikipedia.org/wiki/GeoCities"}
    ]
  },
  2004: {
    os:"Windows XP", style:"xp", browser:"Internet Explorer 6", chatApp:"MSN Messenger 6.2",
    musicApp:"Winamp 5", musicSkin:"winamp", musicGlyph:"⚡", musicNote:"Winamp MP3 Era · 2004 Viral Hits",
    songs:[
      {title:"Numb",artist:"Linkin Park",q:"Linkin Park Numb"},
      {title:"Hey Ya!",artist:"OutKast",q:"OutKast Hey Ya"},
      {title:"Yeah!",artist:"Usher",q:"Usher Yeah"}
    ],
    sysLabel:"My Computer", status:"Done", botName:"xX_EmoKid_04_Xx",
    stats:{users:"910M (~14% world)",speed:"1.5 Mbps DSL",topBrowser:"Internet Explorer 6",milestone:"Blogspot boom, Friendster & TheFacebook"},
    slang:[
      {label:"nudge!!",reply:"*SCREEN SHAKES* hey!! stop ignoring me lol"},
      {label:"check my blogspot!",reply:"cool blog template!! added u to my blogroll!"},
      {label:"pc4pc?",reply:"sure! comment my Friendster & ur in Top 8!"}
    ],
    sites:[
      {name:"Blogspot (2004)",url:"blogspot.com"},
      {name:"Facebook (2004)",url:"facebook.com"},
      {name:"Wikipedia (2004)",url:"en.wikipedia.org"},
      {name:"Yahoo! (2004)",url:"yahoo.com"}
    ],
    memes:[
      {art:"🎧",wiki:"Numa_Numa",name:"Numa Numa",year:"2004",desc:"Gary Brolsma's webcam lip-sync viral clip.",src:"https://en.wikipedia.org/wiki/Numa_Numa"},
      {art:"🦡",wiki:"Badgers_(animation)",name:"Badger Badger",year:"2004",desc:"Looping Weebl Flash animation.",src:"https://en.wikipedia.org/wiki/Badgers_(animation)"},
      {art:"⚔️",wiki:"Leeroy_Jenkins",name:"Leeroy Jenkins",year:"2005",desc:"World of Warcraft raid viral video.",src:"https://en.wikipedia.org/wiki/Leeroy_Jenkins"}
    ]
  },
  2009: {
    os:"Windows 7 Aero", style:"aero", browser:"Internet Explorer 8", chatApp:"Yahoo! Messenger",
    musicApp:"iTunes / SoundCloud", musicSkin:"itunes", musicGlyph:"🎧", musicNote:"iTunes & SoundCloud · 2009 Viral Hits",
    songs:[
      {title:"Poker Face",artist:"Lady Gaga",q:"Lady Gaga Poker Face"},
      {title:"I Gotta Feeling",artist:"Black Eyed Peas",q:"Black Eyed Peas I Gotta Feeling"},
      {title:"You Belong With Me",artist:"Taylor Swift",q:"Taylor Swift You Belong With Me"}
    ],
    sysLabel:"Computer", status:"Done", botName:"LOLcat_2009",
    stats:{users:"1.76B (~26% world)",speed:"10 Mbps Broadband",topBrowser:"IE 8 / Firefox 3",milestone:"Reddit rises, YouTube HD & Facebook 350M"},
    slang:[
      {label:"epic fail!",reply:"omg Twitter Fail Whale is up again!!"},
      {label:"frontpage of reddit",reply:"narwhal bacons at midnight!! upvoted!"},
      {label:"new blogspot post!",reply:"nice!! dropping a link on my Facebook Wall!"}
    ],
    sites:[
      {name:"YouTube",url:"youtube.com"},
      {name:"Facebook",url:"facebook.com"},
      {name:"Reddit (2009)",url:"reddit.com"},
      {name:"Blogspot (2009)",url:"blogspot.com"}
    ],
    memes:[
      {art:"🎤",wiki:"Rickrolling",name:"Rickrolling",year:"2009",desc:"Bait-and-switch Rick Astley video prank.",src:"https://en.wikipedia.org/wiki/Rickrolling"},
      {art:"😈",wiki:"Trollface",name:"Trollface",year:"2009",desc:"MS Paint Rage Comics across Reddit & 4chan.",src:"https://en.wikipedia.org/wiki/Trollface"},
      {art:"🐱",wiki:"Keyboard_Cat",name:"Keyboard Cat",year:"2009",desc:"Cat playing synth tune after fail clips.",src:"https://en.wikipedia.org/wiki/Keyboard_Cat"}
    ]
  },
  2012: {
    os:"Windows 8 Metro", style:"metro", browser:"Google Chrome 20", chatApp:"Facebook Chat",
    musicApp:"SoundCloud / Spotify", musicSkin:"itunes", musicGlyph:"☁️", musicNote:"SoundCloud & Early Spotify · 2012 Hits",
    songs:[
      {title:"Gangnam Style",artist:"PSY",q:"PSY Gangnam Style"},
      {title:"Somebody That I Used to Know",artist:"Gotye",q:"Gotye Somebody That I Used to Know"},
      {title:"Call Me Maybe",artist:"Carly Rae Jepsen",q:"Carly Rae Jepsen Call Me Maybe"}
    ],
    sysLabel:"This PC", status:"Connected", botName:"InstaFilter_12",
    stats:{users:"2.4B (~34% world)",speed:"25 Mbps + 4G",topBrowser:"Google Chrome",milestone:"Instagram $1B acquisition & 1B YouTube views"},
    slang:[
      {label:"valencia filter!",reply:"post that square photo on Instagram rn!!"},
      {label:"such meme. very wow.",reply:"much nostalgia. very 2012."},
      {label:"oppa gangnam style!",reply:"1 BILLION views on YouTube already?!"}
    ],
    sites:[
      {name:"Instagram",url:"instagram.com"},
      {name:"Facebook",url:"facebook.com"},
      {name:"YouTube",url:"youtube.com"},
      {name:"Reddit",url:"reddit.com"}
    ],
    memes:[
      {art:"🐕",wiki:"Doge_(meme)",name:"Doge",year:"2012",desc:"Shiba Inu with colorful Comic Sans captions.",src:"https://en.wikipedia.org/wiki/Doge_(meme)"},
      {art:"😾",wiki:"Grumpy_Cat",name:"Grumpy Cat",year:"2012",desc:"Tardar Sauce unimpressed reaction face.",src:"https://en.wikipedia.org/wiki/Grumpy_Cat"},
      {art:"🕶️",wiki:"Gangnam_Style",name:"Gangnam Style",year:"2012",desc:"First video to hit 1 billion YouTube views.",src:"https://en.wikipedia.org/wiki/Gangnam_Style"}
    ]
  },
  2016: {
    os:"Windows 10", style:"modern", browser:"Google Chrome 52", chatApp:"Discord",
    musicApp:"Spotify", musicSkin:"spotify", musicGlyph:"🟢", musicNote:"Spotify Streaming Era · 2016 Viral Hits",
    songs:[
      {title:"Closer",artist:"The Chainsmokers",q:"The Chainsmokers Closer"},
      {title:"Starboy",artist:"The Weeknd",q:"The Weeknd Starboy"},
      {title:"One Dance",artist:"Drake",q:"Drake One Dance"}
    ],
    sysLabel:"This PC", status:"Connected", botName:"VineEnjoyer#2016",
    stats:{users:"3.4B (~46% world)",speed:"50 Mbps Fiber",topBrowser:"Chrome & Safari",milestone:"IG Stories & TikTok/Douyin launch"},
    slang:[
      {label:"check my ig story",reply:"nice!! IG just added Stories this year!"},
      {label:"musical.ly / tiktok?",reply:"Douyin/TikTok just launched in Sept 2016!"},
      {label:"spotify discover weekly",reply:"this algorithm knows my taste better than me lol"}
    ],
    sites:[
      {name:"Instagram",url:"instagram.com"},
      {name:"TikTok",url:"tiktok.com"},
      {name:"YouTube",url:"youtube.com"},
      {name:"Facebook",url:"facebook.com"}
    ],
    memes:[
      {art:"🦍",wiki:"Harambe",name:"Harambe",year:"2016",desc:"Gorilla tribute meme dominating 2016 feeds.",src:"https://en.wikipedia.org/wiki/Harambe"},
      {art:"📍",wiki:"Pokémon_Go",name:"Pokémon GO",year:"2016",desc:"Global AR gaming summer phenomenon.",src:"https://en.wikipedia.org/wiki/Pok%C3%A9mon_Go"},
      {art:"🧊",wiki:"Mannequin_Challenge",name:"Mannequin Challenge",year:"2016",desc:"Frozen group video challenge.",src:"https://en.wikipedia.org/wiki/Mannequin_Challenge"}
    ]
  },
  2020: {
    os:"Windows 10 / 20H2", style:"modern", browser:"Chrome 85", chatApp:"Discord & Zoom",
    musicApp:"Spotify", musicSkin:"spotify", musicGlyph:"🟢", musicNote:"Spotify & TikTok Viral Hits · 2020",
    songs:[
      {title:"Blinding Lights",artist:"The Weeknd",q:"The Weeknd Blinding Lights"},
      {title:"Say So",artist:"Doja Cat",q:"Doja Cat Say So"},
      {title:"Dynamite",artist:"BTS",q:"BTS Dynamite"}
    ],
    sysLabel:"This PC", status:"Connected", botName:"Crewmate_2020",
    stats:{users:"4.6B (~59% world)",speed:"100 Mbps Fiber",topBrowser:"Chrome / Safari",milestone:"TikTok Global Boom & IG Reels"},
    slang:[
      {label:"on my fyp!",reply:"TikTok's For You Page algorithm is wild this year!!"},
      {label:"red is sus",reply:"Emergency meeting!! Red vented in Electrical!!"},
      {label:"lofi beats to study",reply:"listening to Spotify Lo-Fi during Zoom class lol"}
    ],
    sites:[
      {name:"TikTok",url:"tiktok.com"},
      {name:"Instagram",url:"instagram.com"},
      {name:"YouTube",url:"youtube.com"},
      {name:"Facebook",url:"facebook.com"}
    ],
    memes:[
      {art:"⚰️",wiki:"Dancing_Pallbearers",name:"Coffin Dance",year:"2020",desc:"Ghanaian pallbearers viral lockdown meme.",src:"https://en.wikipedia.org/wiki/Dancing_Pallbearers"},
      {art:"🚀",wiki:"Among_Us",name:"Among Us 'Sus'",year:"2020",desc:"Social deduction betrayal humor.",src:"https://en.wikipedia.org/wiki/Among_Us"},
      {art:"☕",wiki:"Dalgona_coffee",name:"Dalgona Coffee",year:"2020",desc:"Quarantine whipped coffee TikTok trend.",src:"https://en.wikipedia.org/wiki/Dalgona_coffee"}
    ]
  },
  2026: {
    os:"Spatial OS 26", style:"modern", browser:"Chrome / Web26", chatApp:"Channels",
    musicApp:"Spotify", musicSkin:"spotify", musicGlyph:"🟢", musicNote:"Spotify Streaming · 2025–2026 Hits",
    songs:[
      {title:"APT.",artist:"ROSÉ & Bruno Mars",q:"ROSE Bruno Mars APT"},
      {title:"Die With A Smile",artist:"Lady Gaga & Bruno Mars",q:"Lady Gaga Bruno Mars Die With A Smile"},
      {title:"Espresso",artist:"Sabrina Carpenter",q:"Sabrina Carpenter Espresso"}
    ],
    sysLabel:"System", status:"Connected · 1 Gbps", botName:"TimeTraveler_26",
    stats:{users:"5.6B+ (~69% world)",speed:"1 Gbps+ 5G/Fiber",topBrowser:"Chrome / Arc / Safari",milestone:"AI Web, Short-Form & Onchain"},
    slang:[
      {label:"no cap, peak nostalgia",reply:"fr!! 1998 Winamp next to 2026 Spotify hits hard."},
      {label:"shipped for poidh!",reply:"LFG!! bounty #1585 on Base!"},
      {label:"touch grass?",reply:"after checking my TikTok & Reddit feed lol"}
    ],
    sites:[
      {name:"TikTok",url:"tiktok.com"},
      {name:"Instagram",url:"instagram.com"},
      {name:"YouTube",url:"youtube.com"},
      {name:"Facebook",url:"facebook.com"}
    ],
    memes:[
      {art:"🤖",wiki:"Frutiger_Aero",name:"Frutiger Aero Revival",year:"2026",desc:"Y2K & glossy Aero UI celebrated as comfort art.",src:"https://en.wikipedia.org/wiki/Frutiger_Aero"},
      {art:"🌐",wiki:"Neocities",name:"Indie Web Revival",year:"2026",desc:"Personal HTML homepages thriving again.",src:"https://en.wikipedia.org/wiki/Neocities"},
      {art:"🕹️",wiki:"Wayback_Machine",name:"Web Preservation",year:"2026",desc:"Digital archives preserving web history.",src:"https://en.wikipedia.org/wiki/Wayback_Machine"}
    ]
  }
};
