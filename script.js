const ZEROS = {
	"Xbox 360": {
		"Real Lag Values (traditional-style)": { audio: 0, video: 0, type: "normal"},
		"Real Lag Values (av/input-style)": { audio: 0, video: 0, type: "av_comp" },

		"Guitar Hero II (Vanilla)": { audio: 0, video: 2, type: "comp" },
		"Guitar Hero II (Calibration Fix)": { audio: 0, video: 2, type: "normal"},

		"Guitar Hero III & Aerosmith": { audio: -17, video: 19, type: "normal"},
		"Guitar Hero World Tour": { audio: -26, video: 14, type: "normal"},
		"Guitar Hero: Metallica & Smash Hits": { audio: -27, video: 13, type: "normal"},
		"Guitar Hero: Van Halen": { audio: -32, video: 13, type: "normal"},
		"Guitar Hero 5 & Band Hero": { audio: -14, video: -4, type: "normal"},
		"Guitar Hero: Warriors of Rock": { audio: -5, video: 14, type: "normal"},

		"Rock Band": { audio: -30, video: 1, type: "av_comp" },  // To input: Audio = AV + Comp, Video = Comp

		"Rock Band 2 (Halfway)": { audio: -6, video: 2, type: "normal"}, 
		"Rock Band 2 (Guitar)": { audio: 3, video: 11, type: "normal"},
		"Rock Band 2 (Drums)": { audio: -15, video: -7, type: "normal"},

		"LEGO Rock Band (Halfway)": { audio: -24, video: -16, type: "normal"},
		"LEGO Rock Band (Guitar)": { audio: -15, video: -7, type: "normal"},
		"LEGO Rock Band (Drums)": { audio: -33, video: -25, type: "normal"},

		"The Beatles: Rock Band": { audio: -25, video: 6, type: "normal"},  // i don't believe this game has controller lag at all

		// fuck this game
		"Green Day: Rock Band (Halfway, good luck)": { audio: -22.5, video: 2.5, type: "normal" },
		"Green Day: Rock Band (Guitar)": { audio: -45, video: -20, type: "normal"},
		"Green Day: Rock Band (Drums)": { audio: 0, video: 25, type: "normal"},

		"Rock Band 3 (Halfway)": { audio: -17, video: 10, type: "normal"},
		"Rock Band 3 (Guitar)": { audio: -8, video: 19, type: "normal"},
		"Rock Band 3 (Drums)": { audio: -26, video: 1, type: "normal"},

		"Rock Band 3 (RB3DX Custom-Optimal)": { audio: 0, video: 27, type: "normal"},
		
		"Rock Band Blitz (Official controller)": { audio: -61, video: 5, type: "normal"},

		"DJ Hero (Stock turntable)": { audio: 8, video: 27, type: "normal"},
		"DJ Hero (Santroller 200hz turntable)": { audio: 5, video: 24, type: "normal"},
		"DJ Hero 2 (Stock turntable)": { audio: 60, video: 40, type: "normal"},
		"DJ Hero 2 (Santroller 200hz turntable)": { audio: 57, video: 37, type: "normal"},

		"DJ Hero": { audio: 8, video: 27, type: "normal"},
		"DJ Hero 2": { audio: 60, video: 40, type: "normal"},

		"Rock Revolution": { audio: 10, video: 10, type: "av_comp" },                                 // kinda educated guess this game sucks
		"Power Gig: Rise of the SixString (Swap +/- for A/V)": { audio: -11, video: -11, type: "av_comp" }  // educated guess this game sucks
	},
	"Xbox One": {
		"Real Lag Values (traditional-style)": { audio: 0, video: 0, type: "normal"},
		"Real Lag Values (av/input-style)": { audio: 0, video: 0, type: "av_comp" },
		"Rock Band 4 (Low-Latency Guitar)": { audio: 21, video: 52, type: "normal"},
		"Rock Band 4 (Mad Catz/PDP Controller)": { audio: 29, video: 60, type: "normal"},
		"Fortnite Festival (Low-Latency)": { audio: 116, video: 37, type: "normal"}
	},
	"PS2": {
		"Real Lag Values (traditional-style)": { audio: 0, video: 0, type: "normal"},
		"Real Lag Values (av/input-style)": { audio: 0, video: 0, type: "av_comp" },
		"Guitar Hero II/80s (Vanilla)": { audio: -16, video: 11, type: "comp" },
		"Guitar Hero II/80s (Calibration Fix)": { audio: -16, video: 11, type: "normal"},
		"Guitar Hero III: Legends of Rock": { audio: 17, video: 36, type: "comp" },
		"Guitar Hero: Aerosmith": { audio: -19, video: 34, type: "normal"},
		"Guitar Hero World Tour - Band Hero": { audio: -16, video: 29, type: "normal"}
	},
	"PS3": {
		"Real Lag Values (traditional-style)": { audio: 0, video: 0, type: "normal"},
		"Real Lag Values (av/input-style)": { audio: 0, video: 0, type: "av_comp" },
		"Rock Band 3 (Halfway)": { audio: -2, video: 17, type: "normal"},
		"Rock Band 3 (Guitar)": { audio: -5, video: 14, type: "normal"},
		"Rock Band 3 (Drums)": { audio: 1, video: 20, type: "normal"},
		"Rock Band 3 (RB3DX Custom-Optimal)": { audio: 8, video: 27, type: "normal"}
	},
	"PS4": {
		"Real Lag Values (traditional-style)": { audio: 0, video: 0, type: "normal"},
		"Real Lag Values (av/input-style)": { audio: 0, video: 0, type: "av_comp" },
		"Rock Band 4 (Low-Latency PS4 guitar)": { audio: 93, video: 77, type: "normal"},
		"Rock Band 4 (RB4DX per-controller lag: -6 PS4, +2 legacy)": { audio: 98, video: 82, type: "normal"},
		"Amplitude (2016) (Swap +/-)": { audio: 0, video: -2, type: "comp" },
		"Hatsune Miku: Project DIVA Future Tone (Swap +/-) (experimental)": { audio: -17, video: 0, type: "comp" },
		"Taiko no Tatsujin: Drum Session! (experimental)": { audio: 0, video: 0, type: "av_comp" }
	},
	"PS5": {
		"Real Lag Values (traditional-style)": { audio: 0, video: 0, type: "normal"},
		"Real Lag Values (av/input-style)": { audio: 0, video: 0, type: "av_comp" },
		"Fortnite Festival (rough)": { audio: 92, video: 28, type: "normal"}
	},
	"Wii": {
		"Real Lag Values (traditional-style)": { audio: 0, video: 0, type: "normal"},
		"Real Lag Values (av/input-style)": { audio: 0, video: 0, type: "av_comp" },
		"Guitar Hero III: Legends of Rock": { audio: 7, video: 38, type: "comp" },
		"Guitar Hero: Aerosmith": { audio: 43, video: 48, type: "normal"},
		"Guitar Hero World Tour - Band Hero": { audio: 0, video: 74, type: "normal"},
		"Guitar Hero: Warriors of Rock": { audio: 17, video: 74, type: "normal"},
		"Rock Band": { audio: -35, video: -15, type: "av_comp" },
		"Rock Band Track Packs (Vol. 2 and later)": { audio: -35, video: -15, type: "normal"},
		"Rock Band 2": { audio: -15, video: 55, type: "normal"},
		"LEGO Rock Band": { audio: -5, video: 40, type: "normal"},
		"The Beatles: Rock Band": { audio: -35, video: 60, type: "normal"},
		"Green Day: Rock Band": { audio: -60, video: 30, type: "normal"},
		"Rock Band 3": { audio: -105, video: -7, type: "normal"},
		"DJ Hero": { audio: 19, video: 28, type: "normal"},
		"DJ Hero 2": { audio: 64, video: 28, type: "normal"}
	},
	"Switch 2 (Docked)": {
		"Real Lag Values (traditional-style)": { audio: 0, video: 0, type: "normal"},
		"Real Lag Values (av/input-style)": { audio: 0, video: 0, type: "av_comp" },
		"Fortnite Festival": { audio: 194, video: 46, type: "normal"},
		"Fortnite Festival (CRKD NS Mode, Wired/Dongle)": { audio: 217, video: 69, type: "normal"},
		"Fortnite Festival (CRKD NS Mode, Bluetooth)": { audio: 221, video: 73, type: "normal"}  // i really really hate this game, educated guess
	},
	"Switch 2 (Handheld, enable CRT Mode)": {
		//"Real Lag Values (traditional-style)": { audio: 6, video: 3, type: "normal"},
		//"Real Lag Values (av/input-style)": { audio: 6, video: 3, type: "av_comp" },
		"Fortnite Festival": { audio: 200, video: 49, type: "normal"},
		"Fortnite Festival (CRKD NS Mode, Wired/Dongle)": { audio: 223, video: 72, type: "normal"},
		"Fortnite Festival (CRKD NS Mode, Bluetooth)": { audio: 227, video: 76, type: "normal"}  // i really really hate this game, educated guess
	},
	"Internal": {
		"Real Lag Values (traditional-style)": { audio: 0, video: 0, type: "normal"},
		"Real Lag Values (av/input-style)": { audio: 0, video: 0, type: "av_comp" },
		"Neversoft Debug Skew": { audio: 0, video: 0, type: "ns_int" },
		"GH3-GHA 360 Internal": { audio: 66, video: 0, type: "ns_int" },
		"GHWT-WoR 360 Internal": { audio: 61, video: 16, type: "ns_int" },
		"GH3 1.0 PS3 Internal": { audio: 117, video: 0, type: "ns_int" },
		"GH3 Update / GHA PS3 Internal": { audio: 157, video: 0, type: "ns_int" },
		"GHWT-era PS3 Internal": { audio: 112, video: 12, type: "ns_int" },
		"GH5-GHWoR PS3 Internal": { audio: 110, video: 18, type: "ns_int" },
		"GH3/GHA PS2/Wii Internal": { audio: 41, video: 0, type: "ns_int" },
		"GHWT-WoR Wii Internal": { audio: 38, video: -22, type: "ns_int" },
		"GHWT-BH PS2 Internal": { audio: 60, video: 5, type: "ns_int" },
	}
};

let GAME_LIST = document.getElementById("game-list");
let PLATFORM_LIST = document.getElementById("platform-list");
let GAME_SELECT = document.getElementById("game-select");
let PLATFORM_SELECT = document.getElementById("platform-select");
let SOURCE_FORM = document.getElementById("source-form");
let CRT_FORM = document.getElementById("crt-form");
let CRT_TOGGLE = document.getElementById("crt-toggle");

let VIDEO_OFFSET = document.getElementById("video-offset");
let AUDIO_OFFSET = document.getElementById("audio-offset");
let AV_OFFSET = document.getElementById("av-offset");
let GEM_OFFSET = document.getElementById("gem-offset");
let INPUT_OFFSET = document.getElementById("input-offset");

let VIDEO_OFFSET_OUTER = document.getElementById("video-offset-outer");
let AUDIO_OFFSET_OUTER = document.getElementById("audio-offset-outer");
let AV_OFFSET_OUTER = document.getElementById("av-offset-outer");
let GEM_OFFSET_OUTER = document.getElementById("gem-offset-outer");
let INPUT_OFFSET_OUTER = document.getElementById("input-offset-outer");

let TARGET_PLATFORM = "Xbox 360";
let SOURCE_PLATFORM = "Xbox 360";
let SOURCE_GAME = "Real Lag Values (traditional-style)";
let CRT_MODE = false;

function selectPlatform() {
    SOURCE_PLATFORM = PLATFORM_SELECT.value;
    fillGames();
    SOURCE_GAME = GAME_SELECT.options[0].innerText;
    updateInputs();
    updateList();
}

function selectGame() {
    SOURCE_GAME = GAME_SELECT.value;
    updateInputs();
    updateList();
}

function setCrtMode() {
    CRT_MODE = CRT_TOGGLE.checked;
    SOURCE_FORM.hidden = CRT_MODE;
    updateList();
}

function fillGames() {
    let options = [];
    for (const game in ZEROS[SOURCE_PLATFORM]) {
        options.push(`<option>${game}</option>`)
    }
    GAME_SELECT.innerHTML = options.join("\n");
}

function fillPlatforms() {
    let options = [];
    for (const platform in ZEROS) {
        options.push(`<option>${platform}</option>`)
    }
    PLATFORM_SELECT.innerHTML = options.join("\n");
}

function updateInputs() {
    let data = ZEROS[SOURCE_PLATFORM][SOURCE_GAME];
    switch (data.type) {
        case "av_comp":
            VIDEO_OFFSET_OUTER.hidden = true;
            AUDIO_OFFSET_OUTER.hidden = true;
            AV_OFFSET_OUTER.hidden = false;
            GEM_OFFSET_OUTER.hidden = true;
            INPUT_OFFSET_OUTER.hidden = false;
            break;
        case "comp":
            VIDEO_OFFSET_OUTER.hidden = true;
            AUDIO_OFFSET_OUTER.hidden = true;
            AV_OFFSET_OUTER.hidden = true;
            GEM_OFFSET_OUTER.hidden = true;
            INPUT_OFFSET_OUTER.hidden = false;
            break;
        case "normal":
            VIDEO_OFFSET_OUTER.hidden = false;
            AUDIO_OFFSET_OUTER.hidden = false;
            AV_OFFSET_OUTER.hidden = true;
            GEM_OFFSET_OUTER.hidden = true;
            INPUT_OFFSET_OUTER.hidden = true;
            break;
        case "ns_int":
            VIDEO_OFFSET_OUTER.hidden = true;
            AUDIO_OFFSET_OUTER.hidden = true;
            AV_OFFSET_OUTER.hidden = true;
            GEM_OFFSET_OUTER.hidden = false;
            INPUT_OFFSET_OUTER.hidden = false;
            break;
    }
}

function selectTab(new_tab) {
    TARGET_PLATFORM = new_tab.innerText;
    PLATFORM_LIST.innerHTML = generateTabs(TARGET_PLATFORM);
    updateList();
}

function generateTabs(selected) {
    let tabs = [];

    for (const platform in ZEROS) {
        if (platform == selected) {
            tabs.push(`
                <li class="nav-item">
                    <a class="nav-link active">${platform}</a>
                </li>
            `);
        } else {
            tabs.push(`
                <li class="nav-item">
                    <a href="#" class="nav-link" onclick="selectTab(this)">${platform}</a>
                </li>
            `);
        }
    }
    return tabs.join("\n");
}

function generateGameEntry(audio, video, name, data) {
    let target_audio = Math.round(audio + data.audio);
    let target_video = Math.round(video + data.video);

    switch (data.type) {
        case "av_comp": {
            let av_offset = target_audio - target_video;
            let input_offset = target_video;
            return `
                <li class=list-group-item>
                    <div><strong>${name}</strong></div>
                    <div>A/V Offset: ${av_offset} | Input Offset: ${input_offset}</div>
                </li>
            `
        }
        case "comp": {
            let avg = Math.round((target_audio + target_video) / 2);
            return `
                <li class=list-group-item>
                    <div><strong>${name}</strong></div>
                    <div>Sync halfway: ${avg} | Sync to audio: ${target_audio} | Sync to video: ${target_video}</div>
                </li>
            `
        }
        case "normal": {
            return `
                <li class=list-group-item>
                    <div><strong>${name}</strong></div>
                    <div>Audio: ${target_audio} | Video: ${target_video}</div>
                </li>
            `
        }
        case "ns_int": {
            let gem_offset = -(target_audio - target_video);
            let input_offset = -target_audio;
            return `
                <li class=list-group-item>
                    <div><strong>${name}</strong></div>
                    <div>Gem Offset: ${gem_offset} | Input Offset: ${input_offset}</div>
                </li>
            `
        }
        default: {
            throw "unreachable";
        }
    }
}

// actual = source - src_zero
// target = actual + target_zero
function updateList() {
    let audio_offset = parseInt(AUDIO_OFFSET.value) || 0;
    let video_offset = parseInt(VIDEO_OFFSET.value) || 0;
    let gem_offset = parseInt(GEM_OFFSET.value) || 0;
    let av_offset = parseInt(AV_OFFSET.value) || 0;
    let input_offset = parseInt(INPUT_OFFSET.value) || 0;
    let source_data = ZEROS[SOURCE_PLATFORM][SOURCE_GAME];


    let zero_audio = 0;
    let zero_video = 0;

    if (!CRT_MODE) {
        switch (source_data.type) {
            case "av_comp": {
                let audio = av_offset + input_offset;
                let video = input_offset;
                zero_audio = audio - source_data.audio;
                zero_video = video - source_data.video;
                break;
            }
            case "comp": {
                let audio = input_offset;
                let video = input_offset;
                zero_audio = audio - source_data.audio;
                zero_video = video - source_data.video;
                break;
            }
            case "normal": {
                let audio = audio_offset;
                let video = video_offset;
                zero_audio = audio - source_data.audio;
                zero_video = video - source_data.video;
                break;
            }
            case "ns_int": {
                let audio = -input_offset;
                let video = -input_offset + gem_offset;
                zero_audio = audio - source_data.audio;
                zero_video = video - source_data.video;
                break;
            }
        }
    }

    let output = [];
    for (const name in ZEROS[TARGET_PLATFORM]) {
        let data = ZEROS[TARGET_PLATFORM][name];
        output.push(generateGameEntry(zero_audio, zero_video, name, data));
    }
    GAME_LIST.innerHTML = output.join("\n");
}

SOURCE_FORM.reset();
CRT_FORM.reset();
fillPlatforms();
selectPlatform();
PLATFORM_LIST.innerHTML = generateTabs(TARGET_PLATFORM);
updateInputs();
updateList();
