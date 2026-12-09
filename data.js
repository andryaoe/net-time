const ERA_ANCHORS = [1998, 2004, 2009, 2012, 2016, 2020, 2026];

const ERAS = {
  1998: {
    os:"Windows 98 SE", style:"classic", browser:"Netscape Navigator 4.5", chatApp:"mIRC #nostalgia",
    sysLabel:"My Computer", status:"Done (56.6 kbps)", botName:"CyberSurfer98",
    stats:{users:"147M (~2.5% world)",speed:"56k Dial-Up",topBrowser:"Netscape 4 / IE 4",milestone:"Google Beta & GeoCities"},
    slang:[
      {label:"a/s/l?",reply:"21/m/USA — u new to #nostalgia?"},
      {label:"brb mom needs phone",reply:"hurry back!! don't drop the modem!"},
      {label:"check my webring!",reply:"cool homepage! signed ur GeoCities guestbook ^_^"}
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
    sysLabel:"My Computer", status:"Done", botName:"xX_EmoKid_04_Xx",
    stats:{users:"910M (~14% world)",speed:"1.5 Mbps DSL",topBrowser:"Internet Explorer 6",milestone:"Friendster, MySpace & Gmail"},
    slang:[
      {label:"nudge!!",reply:"*SCREEN SHAKES* hey!! stop ignoring me lol"},
      {label:"roflcopter",reply:"ROFL:ROFL:LOL:ROFL! add my Friendster pls!"},
      {label:"pc4pc?",reply:"sure! comment my MySpace pic & ur in my Top 8!"}
    ],
    sites:[
      {name:"Wikipedia (2004)",url:"en.wikipedia.org"},
      {name:"BBC News (2004)",url:"news.bbc.co.uk"},
      {name:"Yahoo! (2004)",url:"yahoo.com"},
      {name:"Slashdot (2004)",url:"slashdot.org"}
    ],
    memes:[
      {art:"🎧",wiki:"Numa_Numa",name:"Numa Numa",year:"2004",desc:"Gary Brolsma's webcam lip-sync viral clip.",src:"https://en.wikipedia.org/wiki/Numa_Numa"},
      {art:"🦡",wiki:"Badgers_(animation)",name:"Badger Badger",year:"2004",desc:"Looping Weebl Flash animation.",src:"https://en.wikipedia.org/wiki/Badgers_(animation)"},
      {art:"⚔️",wiki:"Leeroy_Jenkins",name:"Leeroy Jenkins",year:"2005",desc:"World of Warcraft raid viral video.",src:"https://en.wikipedia.org/wiki/Leeroy_Jenkins"}
    ]
  },
  2009: {
    os:"Windows 7 Aero", style:"aero", browser:"Internet Explorer 8", chatApp:"Yahoo! Messenger",
    sysLabel:"Computer", status:"Done", botName:"LOLcat_2009",
    stats:{users:"1.76B (~26% world)",speed:"10 Mbps Broadband",topBrowser:"IE 8 / Firefox 3",milestone:"YouTube HD & Twitter Feed"},
    slang:[
      {label:"epic fail!",reply:"omg Twitter Fail Whale is up again!!"},
      {label:"u got rickrolled",reply:"NOOO I clicked a link and got Rick Astley >:("},
      {label:"i can has cheezburger?",reply:"kthxbai!! brb making memes in MS Paint"}
    ],
    sites:[
      {name:"Wikipedia (2009)",url:"en.wikipedia.org"},
      {name:"Reddit (2009)",url:"reddit.com"},
      {name:"BBC (2009)",url:"bbc.co.uk"},
      {name:"Internet Archive",url:"archive.org"}
    ],
    memes:[
      {art:"🎤",wiki:"Rickrolling",name:"Rickrolling",year:"2009",desc:"Bait-and-switch Rick Astley video prank.",src:"https://en.wikipedia.org/wiki/Rickrolling"},
      {art:"😈",wiki:"Trollface",name:"Trollface",year:"2009",desc:"MS Paint Rage Comics across Reddit & 4chan.",src:"https://en.wikipedia.org/wiki/Trollface"},
      {art:"🐱",wiki:"Keyboard_Cat",name:"Keyboard Cat",year:"2009",desc:"Cat playing synth tune after fail clips.",src:"https://en.wikipedia.org/wiki/Keyboard_Cat"}
    ]
  },
  2012: {
    os:"Windows 8 Metro", style:"metro", browser:"Google Chrome 20", chatApp:"Facebook Chat",
    sysLabel:"This PC", status:"Connected", botName:"TumblrMutual_12",
    stats:{users:"2.4B (~34% world)",speed:"25 Mbps + 4G",topBrowser:"Google Chrome",milestone:"1 Billion YouTube Views"},
    slang:[
      {label:"yolo!!",reply:"literally screaming!! reblogging on Tumblr rn"},
      {label:"such meme. very wow.",reply:"much nostalgia. very 2012."},
      {label:"oppa gangnam style!",reply:"1 BILLION views on YouTube already?!"}
    ],
    sites:[
      {name:"Wikipedia (2012)",url:"en.wikipedia.org"},
      {name:"Hacker News (2012)",url:"news.ycombinator.com"},
      {name:"BBC (2012)",url:"bbc.com"}
    ],
    memes:[
      {art:"🐕",wiki:"Doge_(meme)",name:"Doge",year:"2012",desc:"Shiba Inu with colorful Comic Sans captions.",src:"https://en.wikipedia.org/wiki/Doge_(meme)"},
      {art:"😾",wiki:"Grumpy_Cat",name:"Grumpy Cat",year:"2012",desc:"Tardar Sauce unimpressed reaction face.",src:"https://en.wikipedia.org/wiki/Grumpy_Cat"},
      {art:"🕶️",wiki:"Gangnam_Style",name:"Gangnam Style",year:"2012",desc:"First video to hit 1 billion YouTube views.",src:"https://en.wikipedia.org/wiki/Gangnam_Style"}
    ]
  },
  2016: {
    os:"Windows 10", style:"modern", browser:"Google Chrome 52", chatApp:"Discord",
    sysLabel:"This PC", status:"Connected", botName:"VineEnjoyer#2016",
    stats:{users:"3.4B (~46% world)",speed:"50 Mbps Fiber",topBrowser:"Chrome & Safari",milestone:"Live Streams & AR Mobile"},
    slang:[
      {label:"do it for the vine",reply:"RIP Vine :( 6 seconds of pure comedy"},
      {label:"pokemon go?",reply:"Meet at the park PokéStop!!"},
      {label:"it's lit fam",reply:"100 emoji!! watching Twitch all night"}
    ],
    sites:[
      {name:"Wikipedia (2016)",url:"en.wikipedia.org"},
      {name:"Hacker News (2016)",url:"news.ycombinator.com"},
      {name:"Example.com",url:"example.com"}
    ],
    memes:[
      {art:"🦍",wiki:"Harambe",name:"Harambe",year:"2016",desc:"Gorilla tribute meme dominating 2016 feeds.",src:"https://en.wikipedia.org/wiki/Harambe"},
      {art:"📍",wiki:"Pokémon_Go",name:"Pokémon GO",year:"2016",desc:"Global AR gaming summer phenomenon.",src:"https://en.wikipedia.org/wiki/Pok%C3%A9mon_Go"},
      {art:"🧊",wiki:"Mannequin_Challenge",name:"Mannequin Challenge",year:"2016",desc:"Frozen group video challenge.",src:"https://en.wikipedia.org/wiki/Mannequin_Challenge"}
    ]
  },
  2020: {
    os:"Windows 10 / 20H2", style:"modern", browser:"Chrome 85", chatApp:"Discord & Zoom",
    sysLabel:"This PC", status:"Connected", botName:"Crewmate_2020",
    stats:{users:"4.6B (~59% world)",speed:"100 Mbps Fiber",topBrowser:"Chrome / Safari",milestone:"Remote Work & Quarantine Web"},
    slang:[
      {label:"red is sus",reply:"Emergency meeting!! Red vented in Electrical!!"},
      {label:"you're on mute!",reply:"Oops sorry!! Can everyone see my screen?"},
      {label:"dalgona coffee",reply:"whisking instant coffee 400 times lol"}
    ],
    sites:[
      {name:"Wikipedia (2020)",url:"en.wikipedia.org"},
      {name:"Hacker News (2020)",url:"news.ycombinator.com"},
      {name:"Internet Archive",url:"archive.org"}
    ],
    memes:[
      {art:"⚰️",wiki:"Dancing_Pallbearers",name:"Coffin Dance",year:"2020",desc:"Ghanaian pallbearers viral lockdown meme.",src:"https://en.wikipedia.org/wiki/Dancing_Pallbearers"},
      {art:"🚀",wiki:"Among_Us",name:"Among Us 'Sus'",year:"2020",desc:"Social deduction betrayal humor.",src:"https://en.wikipedia.org/wiki/Among_Us"},
      {art:"☕",wiki:"Dalgona_coffee",name:"Dalgona Coffee",year:"2020",desc:"Quarantine whipped coffee TikTok trend.",src:"https://en.wikipedia.org/wiki/Dalgona_coffee"}
    ]
  },
  2026: {
    os:"Spatial OS 26", style:"modern", browser:"Chrome / Web26", chatApp:"Channels",
    sysLabel:"System", status:"Connected · 1 Gbps", botName:"TimeTraveler_26",
    stats:{users:"5.6B+ (~69% world)",speed:"1 Gbps+ 5G/Fiber",topBrowser:"Chrome / Arc / Safari",milestone:"AI Web & Onchain Bounties"},
    slang:[
      {label:"no cap, peak nostalgia",reply:"fr!! 1998 GeoCities next to 2026 hits hard."},
      {label:"shipped for poidh!",reply:"LFG!! bounty #1585 on Base!"},
      {label:"touch grass?",reply:"after one more round of Snake lol"}
    ],
    sites:[
      {name:"POIDH #1585",url:"poidh.xyz/base/bounty/1585"},
      {name:"Wikipedia",url:"en.wikipedia.org"},
      {name:"Neocities",url:"neocities.org"}
    ],
    memes:[
      {art:"🤖",wiki:"Frutiger_Aero",name:"Frutiger Aero Revival",year:"2026",desc:"Y2K & glossy Aero UI celebrated as comfort art.",src:"https://en.wikipedia.org/wiki/Frutiger_Aero"},
      {art:"🌐",wiki:"Neocities",name:"Indie Web Revival",year:"2026",desc:"Personal HTML homepages thriving again.",src:"https://en.wikipedia.org/wiki/Neocities"},
      {art:"🕹️",wiki:"Wayback_Machine",name:"Web Preservation",year:"2026",desc:"Digital archives preserving web history.",src:"https://en.wikipedia.org/wiki/Wayback_Machine"}
    ]
  }
};
