const MAX_FRAME_WIDTH = 32;
const MAX_FRAME_HEIGHT = 9;

const rawProfiles = [
  profile("frog", "#31b83f", "#2383ff", "#ff7a1a", "hop", "flies", [
    ["   @..@   ", "  (----)  ", " (  \\/  ) ", "/(  --  )\\", "  ^^  ^^  "],
    ["   -..@   ", "  (----)  ", " (  \\/  ) ", "/(  --  )\\", "  ^^  ^^  "],
    ["   @..@   ", " _(----)_ ", "(   \\/   )", "  /_--_\\  ", "   ^  ^   "],
  ], [accent("~o~", "accent", 17, 27), accent("o", "accent", 70, 8), accent("------.&", "secondary", 55, 52)]),
  profile("cat", "#4b4a45", "#d99b35", "#8a8177", "tail-flick", "paw", [
    [" /\\_/\\    ", "( o.o )~~ ", " > ^ <    ", " /   \\    "],
    [" /\\_/\\    ", "( -.- )~~ ", " > ^ <    ", " /   \\    "],
    [" /\\_/\\  ~~", "( o.o )   ", "  >^<     ", " /   \\    "],
  ], [accent(". .", "accent", 20, 72), accent("*", "secondary", 70, 25)]),
  profile("dog", "#8b5a2b", "#c7442e", "#e6b36a", "tail-wag", "bone", [
    [" / \\__/\\  ", "(  o.o )~ ", " /  ^  \\  ", "/_|___|_\\ ", "  U   U   "],
    [" / \\__/\\  ", "(  -.- )~ ", " /  ^  \\  ", "/_|___|_\\ ", "  U   U   "],
    [" / \\__/\\ ~", "(  o.o )  ", " /  ^  \\  ", "/_|___|_\\ ", " U     U  "],
  ], [accent("=={ }==", "accent", 68, 63), accent("..", "secondary", 26, 78)], {
    variants: [
      variation("puppy", [
        [" /\\_/\\  ", "( o.o ) ", "/  ^  \\ ", " U---U  "],
        [" /\\_/\\  ", "( -.- ) ", "/  ^  \\ ", " U---U  "],
        [" /\\_/\\  ", "( o.o ) ", "/  ^  \\ ", "U     U "],
      ]),
    ],
  }),
  profile("bird", "#2f7abf", "#66aee8", "#f2a23a", "wing-flap", "air", [
    ["   ,_     ", " __(o)>   ", "\\_  )    ", "  ^^      "],
    ["  \\,_     ", " __(o)>   ", "  _ )\\   ", "  ^^      "],
    ["   ,_/    ", " __(-)>   ", "\\_  )    ", "  ^^      "],
  ], [accent("~~~", "accent", 16, 26), accent("~", "secondary", 76, 39)], {
    variants: [
      variation("perched", [
        ["  __      ", " <(o )    ", " /)__)    ", "  ||      "],
        [" \\__      ", " <(o )    ", "  )__)    ", "  ||      "],
        ["  __/     ", " <(- )    ", " /)__)    ", "  ||      "],
      ]),
    ],
  }),
  profile("rabbit", "#b7aaa0", "#d7b08d", "#7f746c", "hop", "dust", [
    [" (\\_/)   ", " (o.o)   ", " /| |\\   ", "c(_ _)   "],
    [" (\\_/)   ", " (-.-)   ", " /| |\\   ", "c(_ _)   "],
    [" (\\_/)   ", " (o.o)   ", "  /| |\\  ", " c(_ _)  "],
  ], [accent(".. ..", "accent", 18, 78), accent("'", "secondary", 73, 30)], {
    variants: [
      variation("sitting", [
        [" (\\_/)   ", " (o.o)   ", "c(\")(\")  "],
        [" (\\_/)   ", " (-.-)   ", "c(\")(\")  "],
        [" (\\_/)   ", " (o.o)   ", " c(\")(\") "],
      ]),
    ],
  }),
  profile("owl", "#7b5b3e", "#e2b84d", "#d7d2c8", "blink", "stars", [
    ["  ,___,  ", " {o,o}  ", " /)__)\\ ", "  \" \"   "],
    ["  ,___,  ", " {-,-}  ", " /)__)\\ ", "  \" \"   "],
    ["  ,___,  ", " {o,o}  ", " /(__)\\ ", "  \" \"   "],
  ], [accent("*", "accent", 22, 22), accent("*", "secondary", 72, 16)]),
  profile("fox", "#c96d2d", "#f0b35a", "#5d3a22", "tail-flick", "leaves", [
    [" /\\   /\\   ", "(  o.o  ) ", " >  ^  <  ", " /\\___/\\~~"],
    [" /\\   /\\   ", "(  -.-  ) ", " >  ^  <  ", " /\\___/\\~~"],
    [" /\\   /\\ ~~", "(  o.o  ) ", "  > ^ <   ", " /\\___/\\  "],
  ], [accent(",,", "accent", 19, 70), accent("`", "secondary", 78, 34)]),
  profile("bear", "#6b4a32", "#d8a65f", "#3e3026", "blink", "paw", [
    [" (o)_(o) ", "(  ._.  )", " /|   |\\ ", "  \"   \"  "],
    [" (o)_(o) ", "(  -.-  )", " /|   |\\ ", "  \"   \"  "],
    [" (o)_(o) ", "(  ._.  )", " /|___|\\ ", "  \"   \"  "],
  ], [accent(". .", "accent", 22, 76), accent("h", "secondary", 74, 45)]),
  profile("mouse", "#8d8f92", "#e0b17a", "#5b5d60", "scurry", "crumbs", [
    [" ()__()  ", "(='.' ) ", " (\")_(\") "],
    [" ()__()  ", "(='-' ) ", " (\")_(\") "],
    [" ()__()  ", "(='.' ) ", "  (\")_(\")"],
  ], [accent("..", "accent", 72, 67), accent(".", "secondary", 22, 50)]),
  profile("fish", "#1f9ca0", "#88d8e8", "#0f6d72", "swim", "bubbles", [
    ["  ><(((('>  ", " <'))))><   ", "    ~~~     "],
    ["   ><(((('> ", "<'))))><    ", "   ~~~      "],
    [" ><(((('>   ", "  <'))))><  ", "    ~~~     "],
  ], [accent("o o", "accent", 72, 22), accent("~ ~", "secondary", 18, 63)]),
  profile("turtle", "#4e8a48", "#b8a66d", "#2e5f36", "crawl", "trail", [
    ["    ____   ", " __/ oo\\_ ", "/  \\__/ \\", "\\__/  \\_/"],
    ["    ____   ", " __/ -o\\_ ", "/  \\__/ \\", "\\__/  \\_/"],
    ["    ____   ", " __/ oo\\_ ", "/  \\__/ \\", " \\_/  \\_/"],
  ], [accent("....", "accent", 17, 74), accent("_", "secondary", 78, 70)], {
    variants: [
      variation("shell", [
        ["   ___     ", " _/o _\\_  ", "/_//__\\  ", "  '--'--  "],
        ["   ___     ", " _/- _\\_  ", "/_//__\\  ", "  '--'--  "],
        ["   ___     ", " _/o _\\_  ", "/_/ /__   ", " '--'--   "],
      ]),
    ],
  }),
  profile("crab", "#d95e4f", "#d8bc82", "#8f3f35", "scuttle", "sand", [
    [" \\  _ _  / ", "  (o o)   ", "<(  .  )> ", " ^^   ^^  "],
    [" _\\ _ _ /_ ", "  (o o)   ", "<(  .  )> ", " ^^   ^^  "],
    [" \\  _ _  / ", "  (- o)   ", "<(  .  )> ", "  ^^ ^^   "],
  ], [accent(". .", "accent", 20, 76), accent("'", "secondary", 77, 55)]),
  profile("butterfly", "#7d65c8", "#ef8ab8", "#5aa1d8", "flutter", "pollen", [
    ["  _   _  ", " / \\ / \\ ", "(  \\|/  )", " \\_/ \\_/ "],
    [" \\     / ", " ( \\|/ ) ", "  \\ | /  ", "  /   \\  "],
    ["  _   _  ", " / \\ / \\ ", "(  /|\\  )", " \\_/ \\_/ "],
  ], [accent(". .", "accent", 76, 28), accent("*", "secondary", 22, 20)]),
  profile("bee", "#d6a21f", "#2f2f2f", "#f2cf61", "flutter", "pollen", [
    ["  \\   /  ", " >(o o)< ", "  \\===/  ", "  /===\\  "],
    ["   \\ /   ", " >(o o)< ", "  /===\\  ", "  \\===/  "],
    ["  \\   /  ", " >(- o)< ", "  \\===/  ", "  /===\\  "],
  ], [accent("...", "secondary", 72, 30), accent("+", "accent", 20, 55)]),
  profile("snake", "#4f8b45", "#d24632", "#2f5f35", "slither", "tongue", [
    ["   __      ", " _/o \\___ ", "<__    _/ ", "   \\__/   "],
    ["   __      ", " _/- \\___ ", "<__    _/ ", "   \\__/   "],
    ["    __     ", "__/o \\__  ", "\\__   _/  ", "  \\__/    "],
  ], [accent("--", "accent", 73, 48), accent("..", "secondary", 20, 73)]),
  profile("penguin", "#34383d", "#7ec8e3", "#f2b94b", "waddle", "snow", [
    ["   _~_    ", "  (o o)   ", "  / V \\   ", " /(   )\\  ", "  ^^ ^^   "],
    ["   _~_    ", "  (- o)   ", "  / V \\   ", " /(   )\\  ", "  ^^ ^^   "],
    ["   _~_    ", "  (o o)   ", "  / V \\   ", " /(   )\\  ", "   ^^ ^^  "],
  ], [accent("* *", "accent", 18, 22), accent("_ _", "secondary", 70, 75)]),
  profile("duck", "#d6a33b", "#ed8f2f", "#6aa8c8", "wing-flap", "ripples", [
    ["  __      ", "<(o )___  ", " (____  )>", "   ^^ ^^  "],
    ["  __      ", "<(- )___  ", " (____  )>", "   ^^ ^^  "],
    ["  __      ", "<(o )___  ", " (___   )>", "   ^^ ^^  "],
  ], [accent("~ ~", "secondary", 20, 73), accent(">", "accent", 76, 40)], {
    variants: [
      variation("floating", [
        ["  __      ", "<(o )__  ", " (____/  ", "  ~~~    "],
        ["  __      ", "<(- )__  ", " (____/  ", " ~~~     "],
        ["  __      ", "<(o )__  ", " (___/   ", "   ~~~   "],
      ]),
    ],
  }),
  profile("bat", "#3f3c4d", "#9c8fd1", "#242331", "wing-flap", "night", [
    [" /\\       /\\ ", "/  \\/\\_/\\/  \\", "   ( o o )   ", "    \\ ^ /    "],
    ["  /\\     /\\  ", " /  \\/\\_/\\/  \\", "   ( - o )   ", "    \\ ^ /    "],
    [" /\\       /\\ ", "/  \\/\\_/\\/  \\", "   ( o o )   ", "     \\_/     "],
  ], [accent("*", "accent", 18, 22), accent("`", "secondary", 76, 32)]),
  profile("snail", "#8a704f", "#b7c26f", "#6d8a4f", "crawl", "trail", [
    ["   __@     ", " _/o \\___ ", "(_____  _)", "    '--'  "],
    ["   __@     ", " _/- \\___ ", "(_____  _)", "    '--'  "],
    ["    __@    ", " __/o \\__ ", "(_____  _)", "    '--'  "],
  ], [accent(".....", "accent", 18, 76), accent("_", "secondary", 72, 72)]),
  profile("dinosaur", "#4f9b64", "#d4a13d", "#2f6f46", "stomp", "dust", [
    ["        __ ", " __    /o_)", "/  \\__/ / ", "\\______/  ", "  /\\ /\\   "],
    ["        __ ", " __    /-_)", "/  \\__/ / ", "\\______/  ", "  /\\ /\\   "],
    ["        __ ", " __    /o_)", "/  \\__/ / ", "\\______/  ", " /\\  /\\   "],
  ], [accent("..", "accent", 22, 78), accent("!", "secondary", 76, 48)]),
  profile("kangaroo", "#a96c3e", "#d4a36c", "#7c4c2c", "hop", "dust", [
    ["   /\\_    ", "  (o  )   ", "  /|\\_)   ", " /  __)   ", "/_/  U    "],
    ["   /\\_    ", "  (-  )   ", "  /|\\_)   ", " /  __)   ", "/_/  U    "],
    ["   /\\_    ", "  (o  )   ", "  /|\\_)   ", "  / __)   ", " /_/ U    "],
  ], [accent(".. ..", "accent", 18, 79), accent("'", "secondary", 73, 34)], {
    variants: [
      variation("joey", [
        ["   /\\_    ", "  (o  )   ", "  /|\\_)   ", "   / /    ", "  (_/     "],
        ["   /\\_    ", "  (-  )   ", "  /|\\_)   ", "   / /    ", "  (_/     "],
        ["   /\\_    ", "  (o  )   ", "  /|\\_)   ", "    / /   ", "   (_/    "],
      ]),
    ],
  }),
  profile("whale", "#3a7894", "#9bd4e5", "#26506a", "swim", "spout", [
    ["   ____     ", "< o  _\\___ ", " \\_______) ", "    ~~~    "],
    ["   ____     ", "< -  _\\___ ", " \\_______) ", "   ~~~     "],
    ["   ____     ", "< o  _\\___ ", " \\_______) ", "     ~~~   "],
  ], [accent("o", "accent", 50, 13), accent("~ ~", "secondary", 18, 72)]),
  profile("octopus", "#9b6ad6", "#62c3d5", "#68469a", "float", "bubbles", [
    ["  .---.   ", " ( o o )  ", "  \\___/   ", " /| | |\\  ", "/_|_|_|_\\"],
    ["  .---.   ", " ( - o )  ", "  \\___/   ", " / | | \\  ", "/_|_|_|_\\"],
    ["  .---.   ", " ( o o )  ", "  \\___/   ", "/ | | | \\ ", " _|_|_|_ "],
  ], [accent("o o", "accent", 72, 20), accent("~", "secondary", 19, 65)]),
  profile("jellyfish", "#c07bd8", "#8cd3e8", "#8050a0", "float", "bubbles", [
    ["  .---.   ", " (~~~~~)  ", "  \\___/   ", "  /| |\\   ", " / | | \\  "],
    ["  .---.   ", " (~~~~~)  ", "  \\___/   ", "   | |\\   ", "  / | |   "],
    ["  .---.   ", " (~~~~~)  ", "  \\___/   ", "  /| |    ", " / | |\\   "],
  ], [accent("o", "accent", 72, 25), accent(".", "secondary", 23, 64)]),
  profile("lizard", "#6a9c4b", "#d78d45", "#456a35", "slither", "tongue", [
    ["  __       ", " (o )__-- ", "/      \\_ ", "\\_/\\_/\\_/ "],
    ["  __       ", " (- )__-- ", "/      \\_ ", "\\_/\\_/\\_/ "],
    ["   __      ", "__(o )_-- ", "  /     \\ ", " _/\\_/\\_/ "],
  ], [accent("--", "accent", 72, 48), accent(",,", "secondary", 20, 74)]),
  profile("unicorn", "#d8d1e8", "#c07bd8", "#7aa7d9", "prance", "sparkle", [
    ["   /\\     ", "  /  \\_   ", " (o  )\\  ", " /|\\_/   ", " / \\     "],
    ["   /\\     ", "  /  \\_   ", " (-  )\\  ", " /|\\_/   ", "  /\\     "],
    ["   /\\     ", "  /  \\_   ", " (o  )\\  ", " /|\\_/   ", " /  \\    "],
  ], [accent("* *", "accent", 72, 20), accent("+", "secondary", 21, 35)], {
    variants: [
      variation("proud", [
        ["   /\\     ", "  <o )\\   ", "  /|\\_    ", "  /  \\    "],
        ["   /\\     ", "  <- )\\   ", "  /|\\_    ", "   /\\     "],
        ["   /\\     ", "  <o )\\   ", "  /|\\_    ", "  /  \\    "],
      ]),
    ],
  }),
  profile("robot-pet", "#68707a", "#42b6ff", "#f2ba4b", "blink", "signal", [
    ["  [o_o]  ", " /|___|\\ ", "  /   \\  ", " /_| |_\\ "],
    ["  [-_o]  ", " /|___|\\ ", "  /   \\  ", " /_| |_\\ "],
    ["  [o_o]  ", " /|___|\\ ", "   / \\   ", " /_| |_\\ "],
  ], [accent("101", "accent", 72, 26), accent(".", "secondary", 19, 60)]),
  profile("axolotl", "#d982a8", "#78c7d8", "#bf5e8a", "swim", "bubbles", [
    [" <\\o_o/> ", "<(  |  )>", "  /   \\  "],
    [" <\\-_o/> ", "<(  |  )>", "  /   \\  "],
    [" <\\o_o/> ", "<(  |  )>", "  \\   /  "],
  ], [accent("o o", "accent", 72, 24), accent("~", "secondary", 18, 66)], {
    variants: [
      variation("gills", [
        [" =<o.o>= ", "< (   ) >", "  /| |\\  "],
        [" =<- .>= ", "< (   ) >", "  /| |\\  "],
        [" =<o.o>= ", "< (   ) >", "  \\| |/  "],
      ]),
    ],
  }),
  profile("masked-critter", "#5d5a55", "#d29b52", "#2f2f2f", "scurry", "spark", [
    [" /\\_/\\   ", "( o-o )  ", " /| |\\   ", " /___\\   "],
    [" /\\_/\\   ", "( - o )  ", " /| |\\   ", " /___\\   "],
    [" /\\_/\\   ", "( o-o )  ", " \\| |/   ", " /___\\   "],
  ], [accent("..", "accent", 72, 67), accent("*", "secondary", 23, 30)], {
    variants: [
      variation("bandit", [
        [" /\\_/\\   ", "(=o-o=)  ", " /| |\\   ", " /___\\   "],
        [" /\\_/\\   ", "(=- o=)  ", " /| |\\   ", " /___\\   "],
        [" /\\_/\\   ", "(=o-o=)  ", " \\| |/   ", " /___\\   "],
      ]),
    ],
  }),
  profile("horse", "#8a5832", "#c48a4d", "#563821", "prance", "dust", [
    ["  ,__     ", " /  oo\\   ", "/_/|__)   ", "  /| |\\   ", " /_| |_\\  "],
    ["  ,__     ", " /  -o\\   ", "/_/|__)   ", "  /| |\\   ", " /_| |_\\  "],
    ["  ,__     ", " /  oo\\   ", "/_/|__)   ", "  /| |\\   ", " /_|  |_\\ "],
  ], [accent("..", "accent", 20, 78), accent("'", "secondary", 75, 40)], {
    variants: [
      variation("mane", [
        ["   ,_)    ", "  / oo\\   ", " /#/|__)  ", "   / \\    "],
        ["   ,_)    ", "  / -o\\   ", " /#/|__)  ", "   / \\    "],
        ["   ,_)    ", "  / oo\\   ", " /#/|__)  ", "  /   \\   "],
      ]),
    ],
  }),
  profile("seal", "#6f7882", "#8fd0df", "#505860", "slide", "splash", [
    ["    __    ", " __/o )_  ", "/______/  ", "  /  \\    ", "   ~~~    "],
    ["    __    ", " __/- )_  ", "/______/  ", "  /  \\    ", "  ~~~     "],
    ["    __    ", " __/o )_  ", "/______/  ", "  /  \\    ", "    ~~~   "],
  ], [accent("~ ~", "accent", 20, 73), accent("o", "secondary", 73, 23)]),
  profile("squid", "#8f6bd8", "#72c9d8", "#5a3f9a", "float", "bubbles", [
    ["   /\\    ", "  /oo\\   ", " /____\\  ", "  /||\\   ", " / || \\  "],
    ["   /\\    ", "  /-o\\   ", " /____\\  ", "  /||\\   ", " / || \\  "],
    ["   /\\    ", "  /oo\\   ", " /____\\  ", "  \\||/   ", " / || \\  "],
  ], [accent("o", "accent", 72, 26), accent(".", "secondary", 22, 66)]),
  profile("goat", "#b7aa94", "#d9b56f", "#6d6255", "head-bob", "grass", [
    [" /\\ /\\   ", " (o.o)   ", "  \\=/    ", " /| |\\   ", "  / \\    "],
    [" /\\ /\\   ", " (-.-)   ", "  \\=/    ", " /| |\\   ", "  / \\    "],
    [" /\\ /\\   ", " (o.o)   ", "  \\=/    ", " /| |\\   ", " /   \\   "],
  ], [accent("^^^^", "accent", 20, 78), accent("'", "secondary", 74, 36)]),
  profile("cow", "#3f3f3f", "#d9b56f", "#ffffff", "chew", "grass", [
    ["  ^__^    ", " (oo)\\___ ", " (__)\\   )", "     ||--||"],
    ["  ^__^    ", " (-o)\\___ ", " (__)\\   )", "     ||--||"],
    ["  ^__^    ", " (oo)\\___ ", " (__)\\___)", "     ||  ||"],
  ], [accent("^^^^", "accent", 20, 78), accent("..", "secondary", 72, 28)], {
    variants: [
      variation("spotted", [
        ["  (__ )   ", " (oo  )   ", "/|o |\\   ", " /----\\   "],
        ["  (__ )   ", " (-o  )   ", "/|o |\\   ", " /----\\   "],
        ["  (__ )   ", " (oo  )   ", "/|_o|\\   ", " /    \\   "],
      ]),
    ],
  }),
  profile("pig", "#d98a9d", "#c45e73", "#f0b0bd", "wiggle", "mud", [
    ["  ^..^    ", " (o  o)   ", "  (oo)    ", " /|  |\\   ", "  ^^ ^^   "],
    ["  ^..^    ", " (-  o)   ", "  (oo)    ", " /|  |\\   ", "  ^^ ^^   "],
    ["  ^..^    ", " (o  o)   ", "  (--)    ", " \\|  |/   ", "  ^^ ^^   "],
  ], [accent(".. ..", "accent", 18, 78), accent("~", "secondary", 72, 70)]),
  profile("sheep", "#d8d2c4", "#7f746c", "#f3efe6", "bounce", "puff", [
    [" (oooo)   ", "( o.o )   ", "(_____)   ", " ^^  ^^   "],
    [" (oooo)   ", "( -.- )   ", "(_____)   ", " ^^  ^^   "],
    [" (oooo)   ", "( o.o )   ", " (____)   ", "  ^^ ^^   "],
  ], [accent("oo", "secondary", 22, 22), accent(".", "accent", 74, 60)]),
  profile("chicken", "#d9a43a", "#c7472f", "#f1d06a", "peck", "grain", [
    ["   __     ", " _/o )>   ", "(  _/     ", " /|\\      ", "  / \\     "],
    ["   __     ", " _/- )>   ", "(  _/     ", " /|\\      ", "  / \\     "],
    ["   __     ", " _/o )>   ", "(  _/     ", " \\|/      ", "  / \\     "],
  ], [accent("..", "accent", 70, 70), accent(".", "secondary", 24, 76)]),
  profile("parrot", "#2f9a71", "#d34e3f", "#f2c14e", "wing-flap", "air", [
    ["   __     ", " <(o )>   ", "  /|\\__   ", "  / \\     ", "  ||      "],
    ["  \\__     ", " <(o )>   ", "  /|\\__   ", "  / \\     ", "  ||      "],
    ["   __/    ", " <(- )>   ", "  /|\\__   ", "  / \\     ", "  ||      "],
  ], [accent("~~~", "accent", 17, 26), accent("!", "secondary", 74, 38)]),
  profile("koala", "#7d8588", "#b5bec0", "#4f5558", "blink", "leaf", [
    [" ( )_( )  ", "(  o o  ) ", " \\  O  /  ", "  /___\\   "],
    [" ( )_( )  ", "(  - -  ) ", " \\  O  /  ", "  /___\\   "],
    [" ( )_( )  ", "(  o o  ) ", " \\ ___ /  ", "  /___\\   "],
  ], [accent(",,", "accent", 20, 68), accent("`", "secondary", 75, 34)]),
  profile("sloth", "#8b7356", "#b7a27e", "#5f503d", "slow-wave", "leaf", [
    ["  _____   ", " (o.o )   ", " /|___|\\_ ", "  |   |   ", " /     \\  "],
    ["  _____   ", " (-.- )   ", " /|___|\\_ ", "  |   |   ", " /     \\  "],
    ["  _____   ", " (o.o )   ", " _|___|\\  ", "  |   |   ", " /     \\  "],
  ], [accent(",,", "accent", 21, 68), accent("_", "secondary", 74, 75)]),
];

export const animalLibrary = Object.fromEntries(rawProfiles.map((item) => [item.name, item]));

assertAsciiLibrary(animalLibrary);

export function getAnimalProfile(name, variantName = "default") {
  const baseProfile = animalLibrary[name] || animalLibrary.frog;
  const variant = getAnimalVariant(baseProfile, variantName);
  return {
    ...baseProfile,
    variant: variant.name,
    frames: variant.frames,
  };
}

export function getAnimalFrames(name) {
  return getAnimalProfile(name).frames;
}

export function getAnimalNames() {
  return Object.keys(animalLibrary);
}

export function getAnimalProfiles() {
  return Object.values(animalLibrary);
}

export function getAnimalVariants(name) {
  const baseProfile = animalLibrary[name] || animalLibrary.frog;
  return baseProfile.variants.map((variant) => variant.name);
}

function profile(name, color, accentColor, secondaryColor, motionType, accentType, frames, accentFrames, options = {}) {
  const normalizedFrames = normalizeFrames(frames.map((frame) => frame.join("\n")));
  const variants = [
    { name: "default", frames: normalizedFrames },
    { name: "mirror", frames: normalizedFrames.map(mirrorFrame) },
    ...(options.variants || []).map((variant) => ({
      ...variant,
      frames: normalizeFrames(variant.frames.map((frame) => frame.join("\n"))),
    })),
  ];

  return {
    name,
    frames: normalizedFrames,
    color,
    accentColor,
    secondaryColor,
    motionType,
    accentType,
    accentFrames,
    variants,
  };
}

function accent(text, colorRole, left, top) {
  return { text, colorRole, left, top };
}

function variation(name, frames) {
  return { name, frames };
}

function getAnimalVariant(profile, variantName) {
  return profile.variants.find((variant) => variant.name === variantName) || profile.variants[0];
}

function mirrorFrame(frame) {
  return frame
    .split("\n")
    .map((line) => [...line].reverse().map(mirrorChar).join(""))
    .join("\n");
}

function mirrorChar(char) {
  const pairs = {
    "(": ")",
    ")": "(",
    "[": "]",
    "]": "[",
    "{": "}",
    "}": "{",
    "<": ">",
    ">": "<",
    "/": "\\",
    "\\": "/",
  };
  return pairs[char] || char;
}

function normalizeFrames(rawFrames) {
  const splitFrames = rawFrames.map((frame) => frame.split("\n"));
  const height = Math.max(...splitFrames.map((frame) => frame.length));
  const width = Math.max(...splitFrames.flat().map((line) => line.length));

  return splitFrames.map((frame) => {
    const padded = [...frame];
    while (padded.length < height) padded.push("");
    return padded.map((line) => line.padEnd(width, " ")).join("\n");
  });
}

function assertAsciiLibrary(library) {
  for (const profile of Object.values(library)) {
    if (profile.frames.length < 3) {
      throw new Error(`${profile.name} must define at least 3 frames`);
    }

    const [firstWidth, firstHeight] = frameSize(profile.frames[0]);
    if (firstWidth > MAX_FRAME_WIDTH || firstHeight > MAX_FRAME_HEIGHT) {
      throw new Error(`${profile.name} is too large for the ZooDex hero slot`);
    }

    for (const [index, frame] of profile.frames.entries()) {
      const [width, height] = frameSize(frame);
      if (width !== firstWidth || height !== firstHeight) {
        throw new Error(`${profile.name} frame ${index} dimensions do not match`);
      }
      assertAscii(`${profile.name} frame ${index}`, frame);
    }

    for (const [index, accentFrame] of profile.accentFrames.entries()) {
      assertAscii(`${profile.name} accent ${index}`, accentFrame.text);
    }
  }
}

function frameSize(frame) {
  const lines = frame.split("\n");
  return [Math.max(...lines.map((line) => line.length)), lines.length];
}

function assertAscii(label, value) {
  for (const char of value) {
    const code = char.charCodeAt(0);
    const isAscii = code === 10 || (code >= 32 && code <= 126);
    if (!isAscii) {
      throw new Error(`${label} contains non-ASCII character ${JSON.stringify(char)}`);
    }
  }
}
