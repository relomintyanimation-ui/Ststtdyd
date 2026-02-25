// Configuration
const BOT_TEAM_CODE = "1694161";
const MAX_UIDS = 5;

// Server configurations
const SERVERS = {
    india: {
        name: 'India',
        api: 'https://bankeyhwhdh-my-ff-bot.hf.space',
        color: '#ff9933',
        flag: '🇮🇳'
    },
    pakistan: {
        name: 'Pakistan',
        api: 'https://bankeyhwhdh-b2k-ff-pk-bot.hf.space',
        color: '#00ff00',
        flag: '🇵🇰'
    },
    bangladesh: {
        name: 'Bangladesh',
        api: 'https://bankeyhwhdh-bd-bot-ff.hf.space',
        color: '#ff0000',
        flag: '🇧🇩'
    }
};

// Current active server (default: India)
let activeServer = 'india';
let activeApiUrl = SERVERS.india.api;
let uidCount = 1;
let synth = window.speechSynthesis;
let voiceEnabled = true;
let audioEnabled = true;
let currentCategory = 'all';

// COMPLETE EMOTE DATA (Full list as promised)
const EMOTE_DATA = {
    "Evo Guns": [
        { "name": "p90", "id": 909049010 }, { "name": "m60", "id": 909051003 }, { "name": "mp5", "id": 909033002 }, { "name": "groza", "id": 909041005 }, { "name": "thompson_evo", "id": 909038010 }, { "name": "m10_red", "id": 909039011 }, { "name": "mp40_blue", "id": 909040010 }, { "name": "m10_green", "id": 909000081 }, { "name": "xm8", "id": 909000085 }, { "name": "ak", "id": 909000063 }, { "name": "mp40", "id": 909000075 }, { "name": "m4a1", "id": 909033001 }, { "name": "famas", "id": 909000090 }, { "name": "scar", "id": 909000068 }, { "name": "ump", "id": 909000098 }, { "name": "m18", "id": 909035007 }, { "name": "fist", "id": 909037011 }, { "name": "g18", "id": 909038012 }, { "name": "an94", "id": 909035012 }, { "name": "woodpecker", "id": 909042008 }
    ],
    "Special Emotes": [
        { "name": "money", "id": 909000055 }, { "name": "paisa", "id": 909000055 }, { "name": "heart", "id": 909000045 }, { "name": "love", "id": 909000045 }, { "name": "rose", "id": 909000010 }, { "name": "throne", "id": 909000014 }, { "name": "pirate", "id": 909000034 }, { "name": "flag", "id": 909000034 }, { "name": "car", "id": 909000039 }, { "name": "dust", "id": 909000039 }, { "name": "lol", "id": 909000002 }, { "name": "laugh", "id": 909000002 }, { "name": "cobra", "id": 909000072 }, { "name": "ghost", "id": 909036001 }, { "name": "fire", "id": 909033001 }, { "name": "sholay", "id": 909050020 }, { "name": "blade", "id": 909050013 }, { "name": "sword", "id": 909050013 }
    ],
    "Basic Emotes": [
        { "name": "hello", "id": 909000001 }, { "name": "hi", "id": 909000001 }, { "name": "dab", "id": 909000005 }, { "name": "chicken", "id": 909000006 }, { "name": "dance", "id": 909000008 }, { "name": "babyshark", "id": 909000009 }, { "name": "pushup", "id": 909000012 }, { "name": "dragon", "id": 909000015 }, { "name": "highfive", "id": 909000025 }, { "name": "selfie", "id": 909000032 }, { "name": "breakdance", "id": 909000040 }, { "name": "kungfu", "id": 909000041 }
    ],
    "Popular Emotes": [
        { "name": "thor", "id": 909050008 }, { "name": "rasengan", "id": 909047015 }, { "name": "ninja", "id": 909047018 }, { "name": "clone", "id": 909047019 }, { "name": "fireball", "id": 909050005 }, { "name": "hammer", "id": 909050008 }, { "name": "hello", "id": 909000001 }, { "name": "lol", "id": 909000002 }, { "name": "provoke", "id": 909000003 }, { "name": "applause", "id": 909000004 }, { "name": "dab", "id": 909000005 }, { "name": "chicken", "id": 909000006 }, { "name": "armwave", "id": 909000007 }, { "name": "g18", "id": 909038012 }, { "name": "m10red", "id": 909039011 }, { "name": "xm8", "id": 909000085 }, { "name": "mp40", "id": 909000075 }, { "name": "groza", "id": 909041005 }, { "name": "scar", "id": 909000068 }, { "name": "pushup", "id": 909000012 }, { "name": "puffyride", "id": 909051014 }, { "name": "circle", "id": 909050009 }, { "name": "petals", "id": 909051013 }, { "name": "bow", "id": 909051012 }, { "name": "motorbike", "id": 909051010 }, { "name": "shower", "id": 909051004 }, { "name": "dream", "id": 909051002 }, { "name": "angelic", "id": 909051001 }, { "name": "paint", "id": 909048015 }, { "name": "sword", "id": 909044015 }, { "name": "flar", "id": 909041008 }, { "name": "owl", "id": 909049003 }, { "name": "bigdill", "id": 909049001 }, { "name": "csgm", "id": 909041013 }, { "name": "mapread", "id": 909050014 }, { "name": "tomato", "id": 909050015 }, { "name": "ninjasummon", "id": 909050002 }, { "name": "lvl100", "id": 909042007 }, { "name": "100", "id": 909042007 }, { "name": "auraboat", "id": 909050028 }, { "name": "flyingguns", "id": 909049012 }, { "name": "iheartyou", "id": 909000045 }, { "name": "pirateflag", "id": 909000034 }, { "name": "valentineheart", "id": 909038004 }, { "name": "rampagebook", "id": 909034001 }, { "name": "guildflag", "id": 909049017 }, { "name": "fish", "id": 909040004 }, { "name": "inosuke", "id": 909041003 }, { "name": "shootdance", "id": 909000008 }, { "name": "babyshark", "id": 909000009 }, { "name": "flowrs", "id": 909000010 }, { "name": "mummydance", "id": 909000011 }, { "name": "shuffling", "id": 909000013 }, { "name": "dragonfist", "id": 909000015 }, { "name": "dangerousgame", "id": 909000016 }, { "name": "jaguardance", "id": 909000017 }, { "name": "threaten", "id": 909000018 }, { "name": "shakewithme", "id": 909000019 }, { "name": "devilsmove", "id": 909000020 }, { "name": "furiousslam", "id": 909000021 }, { "name": "moonflip", "id": 909000022 }, { "name": "wigglewalk", "id": 909000023 }, { "name": "battledance", "id": 909000024 }, { "name": "shakeitup", "id": 909000026 }, { "name": "gloriousspin", "id": 909000027 }, { "name": "cranekick", "id": 909000028 }, { "name": "partydance", "id": 909000029 }, { "name": "jigdance", "id": 909000031 }, { "name": "soulshaking", "id": 909000033 }, { "name": "healingdance", "id": 909000035 }, { "name": "topdj", "id": 909000036 }, { "name": "deathglare", "id": 909000037 }, { "name": "powerofmoney", "id": 909000038 }, { "name": "eatmydust", "id": 909000039 }, { "name": "bonappetit", "id": 909000042 }, { "name": "aimfire", "id": 909000043 }, { "name": "swan", "id": 909000044 }, { "name": "teatime", "id": 909000046 }, { "name": "bringiton", "id": 909000047 }, { "name": "whyohwhy", "id": 909000048 }, { "name": "fancyhands", "id": 909000049 }, { "name": "shimmy", "id": 909000051 }, { "name": "doggie", "id": 909000052 }, { "name": "challengeon", "id": 909000053 }, { "name": "lasso", "id": 909000054 }, { "name": "imrich", "id": 909000055 }, { "name": "morepractice", "id": 909000079 }, { "name": "ffws2021", "id": 909000080 }, { "name": "dracossoul", "id": 909000081 }, { "name": "goodgame", "id": 909000082 }, { "name": "greetings", "id": 909000083 }, { "name": "walker", "id": 909000084 }, { "name": "bornoflight", "id": 909000085 }, { "name": "mythosfour", "id": 909000086 }, { "name": "championgrab", "id": 909000087 }, { "name": "winandchill", "id": 909000088 }, { "name": "hadouken", "id": 909000089 }, { "name": "bloodwraith", "id": 909000090 }, { "name": "bigsmash", "id": 909000091 }, { "name": "fancysteps", "id": 909000092 }, { "name": "allincontrol", "id": 909000093 }, { "name": "debugging", "id": 909000094 }, { "name": "waggorwave", "id": 909000095 }, { "name": "crazyguitar", "id": 909000096 }, { "name": "poof", "id": 909000097 }, { "name": "chosenvictor", "id": 909000098 }, { "name": "challenger", "id": 909000099 }, { "name": "partygame5", "id": 909000100 }, { "name": "partygame6", "id": 909000101 }, { "name": "partygame3", "id": 909000102 }, { "name": "partygame4", "id": 909000103 }, { "name": "partygame7", "id": 909000104 }, { "name": "partygame1", "id": 909000105 }, { "name": "partygame8", "id": 909000106 }, { "name": "partygame2", "id": 909000107 }, { "name": "dribbleking", "id": 909000121 }, { "name": "ffwsguitar", "id": 909000122 }, { "name": "mindit", "id": 909000123 }, { "name": "goldencombo", "id": 909000124 }, { "name": "sickmoves", "id": 909000125 }, { "name": "rapswag", "id": 909000126 }, { "name": "battleinstyle", "id": 909000127 }, { "name": "rulersflag", "id": 909000128 }, { "name": "moneythrow", "id": 909000129 }, { "name": "endlessbullets", "id": 909000130 }, { "name": "smoothsway", "id": 909000131 }, { "name": "number1", "id": 909000132 }, { "name": "fireslam", "id": 909000133 }, { "name": "heartbroken", "id": 909000134 }, { "name": "rockpaperscissors", "id": 909000135 }, { "name": "shatteredreality", "id": 909000136 }, { "name": "haloofmusic", "id": 909000137 }, { "name": "burntbbq", "id": 909000138 }, { "name": "switchingsteps", "id": 909000139 }, { "name": "creedslay", "id": 909000140 }, { "name": "leapoffail", "id": 909000141 }, { "name": "rhythmgirl", "id": 909000142 }, { "name": "helicoptership", "id": 909000143 }, { "name": "kungfutigers", "id": 909000144 }, { "name": "possessedwarrior", "id": 909000145 }, { "name": "raiseyourthumb", "id": 909000150 }
    ],
    "33xxx Series": [
        { "name": "fireborn", "id": 909033001 }, { "name": "goldenfeather", "id": 909033002 }, { "name": "comeanddance", "id": 909033003 }, { "name": "dropkick", "id": 909033004 }, { "name": "sitdown", "id": 909033005 }, { "name": "booyahsparks", "id": 909033006 }, { "name": "ffwsdance", "id": 909033007 }, { "name": "easypeasy", "id": 909033008 }, { "name": "winnerthrow", "id": 909033009 }, { "name": "weightofvictory", "id": 909033010 }
    ],
    "34xxx Series": [
        { "name": "chronicle", "id": 909034001 }, { "name": "collapse", "id": 909034002 }, { "name": "flaminggroove", "id": 909034003 }, { "name": "energetic", "id": 909034004 }, { "name": "ridicule", "id": 909034005 }, { "name": "teasewaggor", "id": 909034006 }, { "name": "greatconductor", "id": 909034007 }, { "name": "fakedeath", "id": 909034008 }, { "name": "twerk", "id": 909034009 }, { "name": "brheroic", "id": 909034010 }, { "name": "brmaster", "id": 909034011 }, { "name": "csheroic", "id": 909034012 }, { "name": "csmaster", "id": 909034013 }, { "name": "yesido", "id": 909034014 }
    ],
    "35xxx Series": [
        { "name": "freemoney", "id": 909035001 }, { "name": "singersb03", "id": 909035002 }, { "name": "singersb0203", "id": 909035003 }, { "name": "singersb010203", "id": 909035004 }, { "name": "victoriouseagle", "id": 909035005 }, { "name": "flyingsaucer", "id": 909035006 }, { "name": "weaponmagician", "id": 909035007 }, { "name": "bobbledance", "id": 909035008 }, { "name": "weighttraining", "id": 909035009 }, { "name": "beautifullove", "id": 909035010 }, { "name": "groovemoves", "id": 909035011 }, { "name": "howlersrage", "id": 909035012 }, { "name": "louderplease", "id": 909035013 }, { "name": "ninjastand", "id": 909035014 }, { "name": "creatorinaction", "id": 909035015 }
    ],
    "36xxx Series": [
        { "name": "ghostfloat", "id": 909036001 }, { "name": "shibasurf", "id": 909036002 }, { "name": "waiterwalk", "id": 909036003 }, { "name": "grafficameraman", "id": 909036004 }, { "name": "agileboxer", "id": 909036005 }, { "name": "sunbathing", "id": 909036006 }, { "name": "skateboardswag", "id": 909036008 }, { "name": "phantomtamer", "id": 909036009 }, { "name": "signal", "id": 909036010 }, { "name": "eternaldescent", "id": 909036011 }, { "name": "swaggydance", "id": 909036012 }, { "name": "admire", "id": 909036014 }
    ],
    "37xxx Series": [
        { "name": "reindeerfloat", "id": 909037001 }, { "name": "bamboodance", "id": 909037002 }, { "name": "constellationdance", "id": 909037003 }, { "name": "trophygrab", "id": 909037004 }, { "name": "starryhands", "id": 909037005 }, { "name": "yum", "id": 909037006 }, { "name": "happydancing", "id": 909037007 }, { "name": "juggle", "id": 909037008 }, { "name": "neonsign", "id": 909037009 }, { "name": "beasttease", "id": 909037010 }, { "name": "drachentear", "id": 909037011 }, { "name": "clapdance", "id": 909037012 }
    ],
    "38xxx Series": [
        { "name": "influencer", "id": 909038001 }, { "name": "macarena", "id": 909038002 }, { "name": "technoblast", "id": 909038003 }, { "name": "valentine", "id": 909038004 }, { "name": "angrywalk", "id": 909038005 }, { "name": "makesomenoise", "id": 909038006 }, { "name": "crocohooray", "id": 909038008 }, { "name": "scorpionspin", "id": 909038009 }, { "name": "cindersummon", "id": 909038010 }, { "name": "shallwedance", "id": 909038011 }, { "name": "g18", "id": 909038012 }, { "name": "spinmaster", "id": 909038013 }
    ],
    "39xxx Series": [
        { "name": "festival", "id": 909039001 }, { "name": "artisticdance", "id": 909039002 }, { "name": "forwardbackward", "id": 909039003 }, { "name": "scorpionfriend", "id": 909039004 }, { "name": "achingpower", "id": 909039005 }, { "name": "earthlyforce", "id": 909039006 }, { "name": "grenademagic", "id": 909039007 }, { "name": "ohyeah", "id": 909039008 }, { "name": "graceonwheels", "id": 909039009 }, { "name": "flex", "id": 909039010 }, { "name": "m10red", "id": 909039011 }, { "name": "firebeasttamer", "id": 909039012 }, { "name": "crimsontunes", "id": 909039013 }, { "name": "swaggyvsteps", "id": 909039014 }
    ],
    "40xxx Series": [
        { "name": "chromaticfinish", "id": 909040001 }, { "name": "smashthefeather", "id": 909040002 }, { "name": "sonoroussteps", "id": 909040003 }, { "name": "fish", "id": 909040004 }, { "name": "chromaticpop", "id": 909040005 }, { "name": "chromatwist", "id": 909040006 }, { "name": "birthofjustice", "id": 909040008 }, { "name": "spidersense", "id": 909040009 }, { "name": "chromasonicshot", "id": 909040010 }, { "name": "playwiththunderbolt", "id": 909040011 }, { "name": "anniversary", "id": 909040012 }, { "name": "wisdomswing", "id": 909040013 }
    ],
    "41xxx Series": [
        { "name": "thunderflash", "id": 909041001 }, { "name": "whirlpool", "id": 909041002 }, { "name": "inosuke", "id": 909041003 }, { "name": "flyinginksword", "id": 909041004 }, { "name": "groza", "id": 909041005 }, { "name": "dancepuppet", "id": 909041006 }, { "name": "highknees", "id": 909041007 }, { "name": "flar", "id": 909041008 }, { "name": "feeltheelectricity", "id": 909041009 }, { "name": "whacacotton", "id": 909041010 }, { "name": "honorablemention", "id": 909041011 }, { "name": "brgrandmaster", "id": 909041012 }, { "name": "csgm", "id": 909041013 }, { "name": "monsterclubbing", "id": 909041014 }, { "name": "basudaradance", "id": 909041015 }
    ],
    "42xxx Series": [
        { "name": "stirfryfrostfire", "id": 909042001 }, { "name": "moneyrain", "id": 909042002 }, { "name": "frostfirecalling", "id": 909042003 }, { "name": "stompingfoot", "id": 909042004 }, { "name": "thisway", "id": 909042005 }, { "name": "excellentservice", "id": 909042006 }, { "name": "lvl100", "id": 909042007 }, { "name": "realtiger", "id": 909042008 }, { "name": "celebrationschuss", "id": 909042009 }, { "name": "dawnvoyage", "id": 909042011 }, { "name": "lamborghiniride", "id": 909042012 }, { "name": "toiletman", "id": 909042013 }, { "name": "handgrooves", "id": 909042016 }, { "name": "kemusan", "id": 909042018 }
    ],
    "43xxx Series": [
        { "name": "ribbitrider", "id": 909043001 }, { "name": "innerself", "id": 909043002 }, { "name": "emperortreasure", "id": 909043003 }, { "name": "whysochaos", "id": 909043004 }, { "name": "hugefeast", "id": 909043005 }, { "name": "colorburst", "id": 909043006 }, { "name": "dragonswipe", "id": 909043007 }, { "name": "samba", "id": 909043008 }, { "name": "speedsummon", "id": 909043009 }, { "name": "whatamatch", "id": 909043010 }, { "name": "whatapair", "id": 909043013 }
    ],
    "44xxx Series": [
        { "name": "bytemounting", "id": 909044001 }, { "name": "unicyclist", "id": 909044002 }, { "name": "basketrafting", "id": 909044003 }, { "name": "happylamb", "id": 909044004 }, { "name": "paradox", "id": 909044005 }, { "name": "harmoniousparadox", "id": 909044006 }, { "name": "raiseyourthumb2", "id": 909044007 }, { "name": "claphands", "id": 909044008 }, { "name": "donedeal", "id": 909044009 }, { "name": "starcatcher", "id": 909044010 }, { "name": "paradoxwings", "id": 909044011 }, { "name": "zombified", "id": 909044012 }, { "name": "sword", "id": 909044015 }, { "name": "honkup", "id": 909044016 }
    ],
    "45xxx Series": [
        { "name": "cyclone", "id": 909045001 }, { "name": "springrocker", "id": 909045002 }, { "name": "giddyup", "id": 909045003 }, { "name": "goosydance", "id": 909045004 }, { "name": "captainvictor", "id": 909045005 }, { "name": "youknowimgood", "id": 909045006 }, { "name": "stepstep", "id": 909045007 }, { "name": "superyay", "id": 909045008 }, { "name": "moonwalk", "id": 909045009 }, { "name": "flowersalute", "id": 909045010 }, { "name": "foxyrun", "id": 909045011 }, { "name": "waggorsseesaw", "id": 909045012 }, { "name": "floatingmeditation", "id": 909045015 }, { "name": "naatunaatu", "id": 909045016 }, { "name": "championswalk", "id": 909045017 }
    ],
    "46xxx Series": [
        { "name": "auraboarder", "id": 909046001 }, { "name": "booyahchamp", "id": 909046002 }, { "name": "controlledcombustion", "id": 909046003 }, { "name": "cheerstovictory", "id": 909046004 }, { "name": "shoeshining", "id": 909046005 }, { "name": "gunspinning", "id": 909046006 }, { "name": "crowdpleaser", "id": 909046007 }, { "name": "nosweat", "id": 909046008 }, { "name": "magmaquake", "id": 909046009 }, { "name": "maxfirepower", "id": 909046010 }, { "name": "canttouchthis", "id": 909046011 }, { "name": "firestarter", "id": 909046012 }, { "name": "ffwsflag", "id": 909046013 }, { "name": "beatdrop", "id": 909046014 }, { "name": "spatialawareness", "id": 909046015 }, { "name": "trapping", "id": 909046016 }, { "name": "soaringup", "id": 909046017 }
    ],
    "47xxx Series": [
        { "name": "wontbowdown", "id": 909047001 }, { "name": "aurora", "id": 909047002 }, { "name": "couchfortwo", "id": 909047003 }, { "name": "flutterdash", "id": 909047004 }, { "name": "slipperythrone", "id": 909047005 }, { "name": "acceptancespeech", "id": 909047006 }, { "name": "lovemelovemenot", "id": 909047007 }, { "name": "scissorsavvy", "id": 909047008 }, { "name": "thinker", "id": 909047009 }, { "name": "matchcountdown", "id": 909047010 }, { "name": "hiptwists", "id": 909047011 }, { "name": "jkt48", "id": 909047012 }, { "name": "stormyascent", "id": 909047013 }, { "name": "rasengan", "id": 909047015 }, { "name": "thousandyears", "id": 909047016 }, { "name": "ninjasign", "id": 909047017 }, { "name": "ninjarun", "id": 909047018 }, { "name": "clonejutsu", "id": 909047019 }
    ],
    "48xxx Series": [
        { "name": "rescue", "id": 909048001 }, { "name": "midnightperuse", "id": 909048002 }, { "name": "guitargroove", "id": 909048003 }, { "name": "keyboardplayer", "id": 909048004 }, { "name": "ondrums", "id": 909048005 }, { "name": "chacchac", "id": 909048006 }, { "name": "pillowfight", "id": 909048007 }, { "name": "targetpractice", "id": 909048008 }, { "name": "goofycamel", "id": 909048009 }, { "name": "hitasix", "id": 909048010 }, { "name": "flagsummon", "id": 909048011 }, { "name": "swiftsteps", "id": 909048012 }, { "name": "carnivalfunk", "id": 909048013 }, { "name": "slurp", "id": 909048014 }, { "name": "paint", "id": 909048015 }, { "name": "halftime", "id": 909048016 }, { "name": "throwin", "id": 909048017 }, { "name": "bailalorocky", "id": 909048018 }
    ],
    "49xxx Series": [
        { "name": "bigdill", "id": 909049001 }, { "name": "handraise", "id": 909049002 }, { "name": "owl", "id": 909049003 }, { "name": "slapandtwist", "id": 909049004 }, { "name": "sidewiggle", "id": 909049005 }, { "name": "creationdays", "id": 909049006 }, { "name": "rainingcoins", "id": 909049007 }, { "name": "clapclaphooray", "id": 909049008 }, { "name": "infiniteloops", "id": 909049009 }, { "name": "p90surfer", "id": 909049010 }, { "name": "boxingmachine", "id": 909049011 }, { "name": "flyingguns", "id": 909049012 }, { "name": "comicbarf", "id": 909049013 }, { "name": "driveby", "id": 909049014 }, { "name": "pedalmetal", "id": 909049015 }, { "name": "spearspin", "id": 909049016 }, { "name": "guildflag", "id": 909049017 }, { "name": "discodazzle", "id": 909049018 }, { "name": "squatchallenge", "id": 909049019 }, { "name": "winninggoal", "id": 909049020 }, { "name": "headhigh", "id": 909049021 }
    ],
    "50xxx Series": [
        { "name": "ninjasummon", "id": 909050002 }, { "name": "finalbattle", "id": 909050003 }, { "name": "foreheadpoke", "id": 909050004 }, { "name": "fireballjutsu", "id": 909050005 }, { "name": "flyingraijin", "id": 909050006 }, { "name": "thor", "id": 909050008 }, { "name": "circle", "id": 909050009 }, { "name": "drumtwirl", "id": 909050010 }, { "name": "bunnyaction", "id": 909050011 }, { "name": "broomswoosh", "id": 909050012 }, { "name": "bladefromheart", "id": 909050013 }, { "name": "mapread", "id": 909050014 }, { "name": "tomato", "id": 909050015 }, { "name": "tacticalmoveout", "id": 909050016 }, { "name": "bunnywiggle", "id": 909050017 }, { "name": "flamingheart", "id": 909050018 }, { "name": "rainorshine", "id": 909050019 }, { "name": "sholay", "id": 909050020 }, { "name": "peakpoints", "id": 909050021 }
    ],
    "51xxx Series": [
        { "name": "dream", "id": 909051002 }, { "name": "angelic", "id": 909051001 }, { "name": "shower", "id": 909051004 }, { "name": "motorbike", "id": 909051010 }, { "name": "bow", "id": 909051012 }, { "name": "petals", "id": 909051013 }, { "name": "puffyride", "id": 909051014 }
    ],
    "52xxx Series": [
        { "name": "jett one", "id": 909052001 }, { "name": "jett two", "id": 909052002 }, { "name": "jett three", "id": 909052003 }, { "name": "jett four", "id": 909052004 }, { "name": "jett five", "id": 909052005 }, { "name": "jett six", "id": 909052006 }, { "name": "jett seven", "id": 909052007 }, { "name": "jett eight", "id": 909052008 }, { "name": "jett nine", "id": 909052009 }, { "name": "jett ten", "id": 909052010 }, { "name": "jett eleven", "id": 909052011 }, { "name": "jett twelve", "id": 909052012 }, { "name": "jett thirteen", "id": 909052013 }, { "name": "jett fourteen", "id": 909052014 }, { "name": "jett fifteen", "id": 909052015 }, { "name": "jett sixteen", "id": 909052016 }, { "name": "jett seventeen", "id": 909052017 }
    ]
};

// Sound Functions
function playSound(type) {
    if (!audioEnabled) return;
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.type = 'sine';
        const now = audioCtx.currentTime;
        if (type === 'click') {
            oscillator.frequency.setValueAtTime(800, now);
            gainNode.gain.setValueAtTime(0.1, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        } else if (type === 'success') {
            oscillator.frequency.setValueAtTime(600, now);
            oscillator.frequency.setValueAtTime(800, now + 0.1);
            gainNode.gain.setValueAtTime(0.1, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        } else if (type === 'error') {
            oscillator.frequency.setValueAtTime(300, now);
            oscillator.frequency.setValueAtTime(200, now + 0.1);
            gainNode.gain.setValueAtTime(0.1, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        }
        oscillator.start();
        oscillator.stop(now + 0.2);
    } catch (e) {}
}

function speak(text) {
    if (!voiceEnabled || !audioEnabled) return;
    try {
        synth.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;
        utterance.lang = 'hi-IN';
        synth.speak(utterance);
    } catch (e) { console.log('Voice not supported'); }
}

function showToast(message, type = 'info', speakOverride = true) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    playSound(type);
    
    if (typeof speakOverride === 'string') {
        speak(speakOverride);
    } else if (speakOverride === true && (type === 'success' || type === 'error')) {
        speak(message);
    }
    
    requestAnimationFrame(() => {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    });
}

function showLoading(show) {
    document.getElementById('loadingOverlay').classList.toggle('active', show);
}

// Server Logic
function switchServer(serverKey) {
    activeServer = serverKey;
    activeApiUrl = SERVERS[serverKey].api;
    document.querySelectorAll('.server-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`server${serverKey.charAt(0).toUpperCase() + serverKey.slice(1)}`).classList.add('active');
    document.getElementById('activeServer').textContent = SERVERS[serverKey].name;
    showToast(`${SERVERS[serverKey].flag} ${SERVERS[serverKey].name} server active`, 'success', false);
}

document.getElementById('serverIndia').addEventListener('click', () => { playSound('click'); speak('Select India'); switchServer('india'); });
document.getElementById('serverPakistan').addEventListener('click', () => { playSound('click'); speak('Select Pakistan'); switchServer('pakistan'); });
document.getElementById('serverBangladesh').addEventListener('click', () => { playSound('click'); speak('Select Bangladesh'); switchServer('bangladesh'); });

// UID Logic
function addUidField() {
    if (uidCount >= MAX_UIDS) { showToast(`Maximum ${MAX_UIDS} UIDs allowed`, 'error'); return; }
    uidCount++;
    const container = document.getElementById('uidContainer');
    const newUidId = `uid-${uidCount}`;
    const uidItem = document.createElement('div');
    uidItem.className = 'uid-item';
    uidItem.id = newUidId;
    uidItem.innerHTML = `<div class="uid-field"><input type="text" id="uid${uidCount}" placeholder=" " class="uid-input"><label>UID ${uidCount}</label></div><div class="remove-uid-btn" onclick="removeUidField('${newUidId}')">−</div>`;
    container.appendChild(uidItem);
    playSound('click');
    speak(`UID ${uidCount} added`);
    if (uidCount >= MAX_UIDS) {
        document.getElementById('addUidBtn').style.opacity = '0.5';
        document.getElementById('addUidBtn').style.pointerEvents = 'none';
    }
}

window.removeUidField = function(id) {
    if (uidCount <= 1) { showToast('At least 1 UID is required', 'error'); return; }
    const element = document.getElementById(id);
    if (element) {
        element.remove();
        uidCount--;
        const uidItems = document.querySelectorAll('.uid-item');
        uidItems.forEach((item, index) => {
            const newNumber = index + 1;
            const input = item.querySelector('.uid-input');
            const label = item.querySelector('label');
            input.id = `uid${newNumber}`;
            label.textContent = `UID ${newNumber}`;
            const removeBtn = item.querySelector('.remove-uid-btn');
            if (removeBtn) removeBtn.setAttribute('onclick', `removeUidField('uid-${newNumber}')`);
            item.id = `uid-${newNumber}`;
        });
        document.getElementById('addUidBtn').style.opacity = '1';
        document.getElementById('addUidBtn').style.pointerEvents = 'auto';
        playSound('click');
        speak('UID removed');
    }
};

document.getElementById('addUidBtn').addEventListener('click', addUidField);

function getAllUids() {
    const uids = [];
    for (let i = 1; i <= uidCount; i++) {
        const input = document.getElementById(`uid${i}`);
        if (input && input.value.trim()) uids.push(input.value.trim());
    }
    return uids;
}

// Emote Sending Logic
async function sendEmoteRequest(emoteId, emoteName) {
    const teamCode = document.getElementById('teamCode').value.trim();
    const uids = getAllUids();

    if (!teamCode) { showToast('Please enter Team Code', 'error'); return; }
    if (uids.length === 0) { showToast('Please enter at least one UID', 'error'); return; }

    showLoading(true);
    playSound('click');

    try {
        let url = `${activeApiUrl}/join?tc=${encodeURIComponent(teamCode)}&emote_id=${emoteId}`;
        uids.forEach((uid, index) => { url += `&uid${index + 1}=${encodeURIComponent(uid)}`; });
        for (let i = uids.length; i < 6; i++) { url += `&uid${i + 1}=`; }

        const response1 = await fetch(url, { method: 'GET', headers: { 'Accept': 'application/json' } });
        if (!response1.ok) throw new Error(`Failed (${response1.status})`);
        
        showToast(`${SERVERS[activeServer].flag} ${emoteName || emoteId} sent to ${uids.length} UID(s)!`, 'success', `${emoteName} Sent`);

        setTimeout(async () => {
            try {
                for (const uid of uids) {
                    const botUrl = `https://bankeyhwhdh-my-ff-bot.hf.space/join?tc=${BOT_TEAM_CODE}&uid1=${encodeURIComponent(uid)}&emote_id=${emoteId}`;
                    await fetch(botUrl, { method: 'GET', headers: { 'Accept': 'application/json' } });
                }
                showToast('Bot codes sent!', 'info', false);
            } catch (error) { console.error('Bot API error:', error); }
        }, 2000);
    } catch (error) {
        showToast(`${SERVERS[activeServer].flag} Error: ${error.message}`, 'error');
    } finally {
        showLoading(false);
    }
}

// UI Building
function createCategoryButtons() {
    const container = document.getElementById('categoryContainer');
    const fragment = document.createDocumentFragment();
    const allBtn = document.createElement('button');
    allBtn.className = 'category-btn active';
    allBtn.textContent = 'All Emotes';
    allBtn.dataset.category = 'all';
    allBtn.onclick = () => { playSound('click'); speak('All emotes'); filterEmotes('all'); };
    fragment.appendChild(allBtn);
    Object.keys(EMOTE_DATA).forEach(category => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.textContent = category;
        btn.dataset.category = category;
        btn.onclick = () => { playSound('click'); speak(category); filterEmotes(category); };
        fragment.appendChild(btn);
    });
    container.appendChild(fragment);
}

function filterEmotes(category) {
    currentCategory = category;
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.category === category));
    const grid = document.getElementById('emoteGrid');
    grid.innerHTML = '';
    if (category === 'all') {
        Object.entries(EMOTE_DATA).forEach(([catName, emotes]) => emotes.forEach(emote => addEmoteToGrid(grid, emote)));
    } else {
        EMOTE_DATA[category].forEach(emote => addEmoteToGrid(grid, emote));
    }
}

function addEmoteToGrid(grid, emote) {
    const card = document.createElement('div');
    card.className = 'emote-card';
    const imageUrl = `https://cdn.jsdelivr.net/gh/ShahGCreator/icon@main/PNG/${emote.id}.png`;
    const img = document.createElement('img');
    img.className = 'emote-image';
    img.loading = 'lazy';
    img.src = imageUrl;
    img.alt = emote.name;
    img.onerror = () => { img.src = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'55\' height=\'55\' viewBox=\'0 0 55 55\'%3E%3Crect width=\'55\' height=\'55\' fill=\'%23330a33\'/%3E%3Ctext x=\'27.5\' y=\'32\' font-size=\'10\' text-anchor=\'middle\' fill=\'%23ff00ff\'%3E' + emote.id + '%3C/text%3E%3C/svg%3E'; };
    const nameSpan = document.createElement('span');
    nameSpan.className = 'emote-name';
    nameSpan.textContent = emote.name;
    const idSpan = document.createElement('span');
    idSpan.className = 'emote-id';
    idSpan.textContent = emote.id;
    card.appendChild(img);
    card.appendChild(nameSpan);
    card.appendChild(idSpan);
    card.onclick = () => sendEmoteRequest(emote.id, emote.name);
    grid.appendChild(card);
}

function createParticles() {
    const container = document.getElementById('particles');
    const count = window.innerWidth < 500 ? 10 : 20;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 5 + 's';
        p.style.animationDuration = 10 + Math.random() * 10 + 's';
        container.appendChild(p);
    }
}

// Sound Toggle
const soundBtn = document.getElementById('soundToggle');
soundBtn.addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    voiceEnabled = audioEnabled;
    soundBtn.textContent = audioEnabled ? '🔊' : '🔇';
    document.getElementById('voiceStatus').style.opacity = audioEnabled ? '1' : '0.3';
    showToast(`Sound ${audioEnabled ? 'on' : 'off'}`, 'info');
    if (audioEnabled) speak('Sound on');
});

// Initialize
createParticles();
createCategoryButtons();
filterEmotes('all');
switchServer('india');