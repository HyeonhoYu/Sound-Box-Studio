/* Sound Box Studio word sets
   Each word: "word = segments". Segments are the phonograms in order, joined by "-".
   Add ":n" to choose the n-th sound of a phonogram from data.js (example: s:2 is /z/ in "is").
   One segment = one sound box. */
window.LEVELS = [
  {
    id: "two",
    name: "2 Sounds",
    note: "Warm up with two-sound words.",
    words: [
      "at = a-t", "up = u-p", "in = i-n", "on = o-n", "it = i-t", "am = a-m",
      "us = u-s", "if = i-f", "an = a-n", "is = i-s:2", "me = m-e:2", "go = g-o:2",
      "no = n-o:2", "he = h-e:2", "we = w-e:2"
    ]
  },
  {
    id: "cvc",
    name: "Short Vowels",
    note: "Three sounds: consonant, short vowel, consonant.",
    words: [
      "cat = c-a-t", "dog = d-o-g", "sun = s-u-n", "pig = p-i-g", "hat = h-a-t",
      "bed = b-e-d", "map = m-a-p", "cup = c-u-p", "net = n-e-t", "sit = s-i-t",
      "mud = m-u-d", "hop = h-o-p", "jam = j-a-m", "rug = r-u-g", "ten = t-e-n",
      "wig = w-i-g", "bus = b-u-s", "hen = h-e-n", "log = l-o-g", "van = v-a-n"
    ]
  },
  {
    id: "digraph",
    name: "Digraphs",
    note: "Two letters, one sound: sh, ch, th, ck, ng.",
    words: [
      "ship = sh-i-p", "chin = ch-i-n", "fish = f-i-sh", "thin = th-i-n", "bath = b-a-th",
      "duck = d-u-ck", "ring = r-i-ng", "shop = sh-o-p", "chop = ch-o-p", "moth = m-o-th",
      "sock = s-o-ck", "back = b-a-ck", "wish = w-i-sh", "much = m-u-ch", "sing = s-i-ng",
      "rich = r-i-ch", "path = p-a-th", "kick = k-i-ck", "that = th:2-a-t", "this = th:2-i-s"
    ]
  },
  {
    id: "blend",
    name: "Blends",
    note: "Four sounds with consonant blends.",
    words: [
      "frog = f-r-o-g", "stop = s-t-o-p", "flag = f-l-a-g", "crab = c-r-a-b", "drum = d-r-u-m",
      "jump = j-u-m-p", "hand = h-a-n-d", "nest = n-e-s-t", "milk = m-i-l-k", "swim = s-w-i-m",
      "plum = p-l-u-m", "step = s-t-e-p", "lamp = l-a-m-p", "desk = d-e-s-k", "gift = g-i-f-t",
      "snap = s-n-a-p", "crib = c-r-i-b", "belt = b-e-l-t"
    ]
  },
  {
    id: "team",
    name: "Vowel Teams",
    note: "Vowel teams make one sound: ai, ay, ee, ea, oa, oo, oi, oy, ow, igh.",
    words: [
      "rain = r-ai-n", "boat = b-oa-t", "feet = f-ee-t", "play = p-l-ay", "coin = c-oi-n",
      "night = n-igh-t", "moon = m-oo-n", "seed = s-ee-d", "road = r-oa-d", "team = t-ea-m",
      "light = l-igh-t", "boy = b-oy", "snow = s-n-ow:2", "cow = c-ow", "tail = t-ai-l",
      "book = b-oo:2-k", "soap = s-oa-p", "toy = t-oy"
    ]
  },
  {
    id: "bossy",
    name: "Bossy R",
    note: "R-controlled vowels: ar, er, ir, or, ur.",
    words: [
      "car = c-ar", "bird = b-ir-d", "fork = f-or-k", "her = h-er", "turn = t-ur-n",
      "park = p-ar-k", "shirt = sh-ir-t", "corn = c-or-n", "star = s-t-ar", "burn = b-ur-n",
      "farm = f-ar-m", "girl = g-ir-l", "storm = s-t-or-m", "fern = f-er-n"
    ]
  }
];
