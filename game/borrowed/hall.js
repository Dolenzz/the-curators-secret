"use strict";
// The Borrowed Wall. Story order uses existing exhibit IDs, independent of puzzle numbering.
// Saved boards keep their original catalogue IDs. Reading never gates play.
const borrowed=(()=>{
 const mode='borrowed-1', hallOrder=[1,0,2,3],gardenOrder=[6,5,7,4];
 const chapters=[
  {
    "title": "The brass step",
    "lines": [
      "My great-uncle Edmund disappeared thirty years ago today. I didn’t mean to spend my first morning at Whitmore Museum thinking about him. But every October 14, Grandma Ruth had set a little lamp in its front window, so he could find his way up the walk. This was the first year she wouldn’t be there to light it.",
      "When Grandma died last spring, she left me the building. The board named me curator and asked me to reopen the museum. There were leaks to find, shutters to free and a century of dust to move. That seemed like plenty.",
      "“Hold your end up,” said Beatrice. “Higher. There.”",
      "She had been Edmund’s assistant. Now she was kneeling in front of the bird cabinet, fitting a little brass step back onto its base. As I raised my end, I saw a scrap of paper glued underneath. The letters were enormous.",
      "I HAVE PAID A WHOLE PENNY AND I CAN ONLY SEE THE BOTTOMS OF THE BIRDS.",
      "I was six when I wrote that.",
      "“I thought Uncle Edmund threw it away.”",
      "“He read it to the board. By Friday every tall case had a step.”",
      "She tightened the last screw, and the ring of keys at her belt, with its little brass owl, knocked against the cabinet. I climbed up, feeling foolish, and there behind the glass was my little owl. I had actually turned to tell him I could see it before I remembered.",
      "Beatrice pretended not to notice. She wiped off her screwdriver and held it out.",
      "“Keep it,” she said. “Everything in this place sticks. Start with the front desk.”"
    ],
    "docs": [
      [
        4,
        4
      ]
    ],
    "recap": "Your great-uncle Edmund vanished thirty years ago. Every October, Grandma Ruth lit a lamp for him. You’ve inherited her museum. Beatrice, Edmund’s old assistant, sent you to the front desk."
  },
  {
    "title": "The first delivery",
    "lines": [
      "The desk had a narrow drawer marked MAIL, with a slot above it. When I pulled, the knob came off in my hand. I worked Beatrice’s screwdriver into the gap and eased the drawer open.",
      "One envelope lay inside.",
      "“I put that through the slot this morning,” Beatrice said. “Your first letter.”",
      "Dear Curator,",
      "May we borrow a wall? A plain white one would be best. We’ll only need it for one evening.",
      "We’d like to bring you the village of Wrenwater. How many chairs can you spare?",
      "Yours truly,",
      "Edmund Whitmore",
      "P.S. When you count the chairs, remember to count yourself.",
      "I sat down.",
      "The big E in his name ended in his usual curl. When I was six, I decided it was a snail’s shell and gave it eyes. After that he always left room for them. He said the snail couldn’t go anywhere until I did.",
      "I turned the envelope over. It came from Upper Wren Elementary School, and it had been postmarked October 11, 1967. Three days ago.",
      "“Beatrice,” I said. “Did they ever find him?”",
      "She took the envelope. She looked at it much longer than it takes to read a date.",
      "“No,” she said. “They never did.”"
    ],
    "docs": [
      [
        3,
        8
      ]
    ],
    "recap": "An invitation signed by Edmund arrived from Upper Wren Elementary, postmarked three days ago. Your great-uncle disappeared thirty years ago."
  },
  {
    "title": "Two views from the gate",
    "lines": [
      "On Monday I called Upper Wren Elementary. “Who sent me Edmund Whitmore’s letter?” The teacher covered the receiver and counted to three.",
      "“WE DID!” shouted twenty-three fourth graders.",
      "They’d read about me in the paper and found a pad of invitations Edmund used to mail ahead of his traveling shows. They sent me a spare. It came Tuesday.",
      "I held both letters up beneath the newly repaired glass roof. The same curl, the same speck of ink beside it. His signature was printed on the pad. He hadn’t written to me at all.",
      "I had spent the whole weekend wondering what I would say to him.",
      "With the light coming in, I could see a green leather album wedged behind a shutter. Ruth’s name was on the cover. Inside were two photographs taken from the same farm gate.",
      "Wrenwater, October 1937. Our last walk down to the school.",
      "Same gate, June 1939. I still expect to hear the bell.",
      "In the first, a road ran downhill past a schoolhouse and a dozen homes. In the second, it ran straight into a lake.",
      "“They flooded the valley for the reservoir,” Beatrice said. “Everyone moved uphill. Even the school, stone by stone.”",
      "The children wanted to show us a village that was under water."
    ],
    "docs": [
      [
        6,
        7
      ]
    ],
    "recap": "The children used one of Edmund’s old printed invitations. They want to show you Wrenwater, the village that disappeared under the reservoir."
  },
  {
    "title": "Lights out",
    "lines": [
      "The moment we finished cleaning the display cases, Beatrice had me close the curtains.",
      "She lifted a squat black lantern out of the bottom cabinet, lit its lamp and slid in a square of painted glass. An owl as big as a refrigerator opened its eyes on the wall. I could count the feathers. I could almost hear it breathe.",
      "“Edmund built the lantern,” she said. “That’s only a practice slide. The school has twelve views of Wrenwater. My sister Nora painted them.”",
      "“Your sister? Will she come to see them?”",
      "Beatrice drew out the glass before answering, and the owl vanished.",
      "“Not if it’s like last time.”",
      "“What happened last time?”",
      "“Open the curtains, will you? I can’t find the box.”",
      "The box was in her other hand."
    ],
    "docs": [],
    "recap": "Edmund built the lantern. Beatrice says her sister Nora painted the school’s twelve slides. Something went wrong at the last show."
  },
  {
    "title": "The empty chairs",
    "lines": [
      "When the planets on our big brass orrery began to move, Saturn swung out at exactly the height of a picture. We would have to seat people somewhere else.",
      "In the drawer under the orrery was a folder Ruth had marked WRENWATER. It held a seating chart for a benefit on October 14, 1937, to help pay for moving the school. A newspaper clipping was pinned behind it, and behind that was a program for the show. Beatrice laid the program face down before I could open it.",
      "THE WHITMORE CHRONICLE · OCTOBER 16, 1937",
      "MUSEUM SHOW CANCELED, CURATOR MISSING",
      "The school’s pictures failed to arrive Thursday night. They were returned to the school Friday morning. Theater owner Henry Ashford says he paid Edmund Whitmore $600 at midnight to bring the pictures to his Lantern Island Pavilion instead, then saw him board the morning steamer down the coast. Neither Whitmore nor the money can be found.",
      "“So people thought he took the money,” I said.",
      "“Took it and ran.”",
      "“Grandma said he went looking for the slides.”",
      "“He did.” Beatrice stopped. “She always said he did.”",
      "She bent over the chart. “A hundred and twelve chairs. I counted them twice while we waited.”",
      "In the front row, Ruth had penciled my name. The chair beside it said Edmund, if there’s time."
    ],
    "docs": [
      [
        2,
        4
      ]
    ],
    "recap": "The 1937 benefit was canceled when the slides went missing. Ashford said he paid Edmund $600 and saw him leave the next morning. Ruth believed Edmund went after the slides. Beatrice turned the program facedown."
  },
  {
    "title": "A place in the front row",
    "lines": [
      "When the lily pond filled again, something under the leaves went clunk. I rolled up my sleeve and pulled out a brass handbell stamped WRENWATER SCHOOL.",
      "The fourth graders came to collect it. A girl named Kit rang it all the way up the path, then handed me a drawing of a house with a blue door.",
      "Please save a front seat for my grandpa. He painted that door when he was nine. He hasn’t seen it since the water.",
      "“He’ll have the best chair we’ve got,” I said.",
      "Their teacher waited until Kit had run off to name the fish. Then she opened a scrapbook she had kept as a girl. Under My Visit to Whitmore, she had carefully copied a museum label.",
      "THE WINDOWS OF WRENWATER",
      "Twelve paintings on glass by Edmund Whitmore",
      "“But Beatrice’s sister painted them,” I said.",
      "“Yes. Half of Wrenwater knew it.” She closed the book. “The school owns the glass. Before we lend it to you, we’d like to know what you’re going to write underneath.”"
    ],
    "docs": [
      [
        2,
        2
      ],
      [
        5,
        6
      ]
    ],
    "recap": "Kit wants a front seat for her grandfather. The museum credited Edmund with Nora’s paintings. The school wants to know whose name will be on the new label."
  },
  {
    "title": "Outside the frame",
    "lines": [
      "“Was this label really here?” I asked.",
      "“By the door. I dusted it every week.” Beatrice didn’t look up from the light table. “I told him it was wrong. He said he’d take care of it.”",
      "Beatrice laid another of Nora’s practice slides on the light table. I switched on the lamp we’d just repaired. A kitchen window glowed yellow. Four small panes. A blue jug on the sill.",
      "One corner of the black paper border had curled. I lifted it. There, just outside the picture, was tiny white lettering.",
      "Nora Vale · Wrenwater · 1925",
      "“Did Edmund cover that?”",
      "“I did. The black paper keeps light from leaking around the picture.” She smoothed the paper down, then stopped and peeled it back again. “That was our kitchen.”",
      "She stayed bent over it until the glass began to warm.",
      "“Does your sister have a telephone?” I asked.",
      "“She has one.” Beatrice switched off the lamp. “She may not answer if she knows it’s me.”"
    ],
    "docs": [
      [
        4,
        4
      ]
    ],
    "recap": "You found Nora Vale’s signature under the border of a practice slide. Beatrice put the border there to block stray light. She doubts her sister will take her call."
  },
  {
    "title": "The missing color",
    "lines": [
      "I made the call myself. Nora Vale arrived carrying pruning shears. She had rescued two of my orchids before she told me her name.",
      "Behind the last hanging basket we found a flower press. Inside lay a flat purple orchid, two strokes of paint and a penciled note: Ask Bea to hold the lamp. She knows when to stop me.",
      "“Did I write that?” said Nora. “I must have been feeling generous. She was thirteen and charged me a nickel a night.”",
      "“A week,” said Beatrice.",
      "For a moment they almost smiled at each other.",
      "I asked about the label. Nora snipped off a brown leaf.",
      "“A publisher once wanted me to illustrate a book. He asked where he could see my work, so I sent him here.”",
      "“Did you get the book?”",
      "“I got a letter asking why I’d claimed another artist’s pictures.” Snip. “I paint store signs. Very good ones.”",
      "“What did Edmund say?”",
      "“That the printer made a mistake.” She glanced at her sister. “Bea believed him. I told her to quit. She stayed and dusted his label.”",
      "Beatrice picked up the watering can, though she had just filled every pot."
    ],
    "docs": [],
    "recap": "The false label cost Nora a book illustration job. Edmund blamed the printer. Beatrice believed him, and the sisters fell out. The school is waiting for your label."
  },
  {
    "title": "The bird with one short wing",
    "lines": [
      "When the last pane was back in the conservatory roof, I sat down at the front desk and lettered a new card. I wanted to see the words before I promised them.",
      "Painted by Nora Vale.",
      "The old label had carried my family’s name for years. Beatrice read the new one over my shoulder. She touched the corner of the card, then went to put the kettle on.",
      "I called Kit’s teacher. “The roof’s stopped leaking,” I said. “And I’ve written the label.”",
      "I read it to her.",
      "For a moment I heard only the school bell.",
      "“We’ll bring them at three,” she said.",
      "She set a battered case on the potting bench. All twelve slides rested inside, and a brass bird stretched across its split lid. One wing was much shorter than the other.",
      "“Edmund ran out of brass,” Beatrice said, before the teacher had turned the lid toward her. “I held it while he put in the screws.”",
      "The school’s loan book was inside.",
      "OCTOBER 14, 1937",
      "One evening only: Whitmore Museum",
      "No other showing permitted",
      "Carrier: E. Whitmore",
      "Getting the slides here was Edmund’s responsibility.",
      "After they left, I kept thinking about that crooked bird. I had seen it somewhere. I opened Ruth’s folder and unfolded the bottom of the newspaper clipping.",
      "There was my great-uncle, lifting the case into a truck.",
      "The side of the truck said LANTERN ISLAND PAVILION."
    ],
    "docs": [
      [
        1,
        1
      ],
      [
        10,
        13
      ]
    ],
    "recap": "The school lent its slides after you credited Nora. Edmund was the authorized carrier in 1937. A photograph shows him loading the distinctive case onto a theater truck."
  },
  {
    "title": "The man in the photograph",
    "lines": [
      "I didn’t want it to be him. When the gem case was finished, I borrowed its magnifying glass and went over the newspaper photograph an inch at a time, looking for the mistake.",
      "Under the glass, the man had Edmund’s long chin and Edmund’s rolled sleeves. Beside his hand was the bird’s short wing.",
      "Edmund Whitmore loading the school’s pictures for the island, October 14, 1937.",
      "“That’s the train station,” said Beatrice. She hadn’t taken the glass. “The truck was bringing us ferns.”",
      "“Did the slides get here, too?”",
      "“The ferns did.”",
      "“That isn’t what I asked.”",
      "She was halfway to the door. “I’ll see if I can find those printing orders for Nora’s label.”"
    ],
    "docs": [
      [
        2,
        2
      ]
    ],
    "recap": "The photograph is genuine. Beatrice says the theater truck was delivering ferns. She won’t say whether the slides reached the museum."
  },
  {
    "title": "What came on the truck",
    "lines": [
      "I lifted the old planting plan out of its green binder. Photographs of the fern delivery slipped out from behind it. One was the picture the Chronicle had used.",
      "A thin young man in an apron was staggering under a fern twice his size.",
      "“Kit’s grandpa,” said Beatrice. For a moment she smiled.",
      "Beside him was Edmund with the case. The newspaper had cut off the bottom of the photograph. A white tag hung from the handle.",
      "WHITMORE MUSEUM",
      "I read it again, aloud. “He was sending them here, Beatrice. The paper had it wrong!”",
      "I grabbed her by both shoulders, laughing and close to tears. After thirty years, we finally had an answer to that photograph.",
      "Beatrice didn’t laugh.",
      "“Ruth should have seen that,” she said."
    ],
    "docs": [
      [
        4,
        4
      ]
    ],
    "recap": "The full photograph shows a tag for Whitmore Museum. That was the intended destination. Did the case get there?"
  },
  {
    "title": "Through the glass",
    "lines": [
      "It took three tries to light the fox display. Every time I stepped back, there I was in the glass, standing in the middle of the woods.",
      "Glass. I went back to the binder for the last snapshot.",
      "It showed our own front steps, with the theater truck so full of ferns that I couldn’t see into the back. But the museum’s glass door stood open beside it, and the door showed me the other side.",
      "There, among the pots, sat the case with the brass bird.",
      "The slides had reached us. They had been at our door.",
      "The glass had caught someone else, too: a young woman on the top step, cut off at the shoulders. She wore a dark skirt and a ring of keys. From the ring hung a little owl.",
      "I looked at Beatrice’s belt. She put her hand over it.",
      "“All sorts of people stood on those steps,” she said."
    ],
    "docs": [],
    "recap": "The door reflected the case still on the truck at the museum steps. The woman in the glass wore an owl charm on her key ring, just like Beatrice."
  },
  {
    "title": "Special handling",
    "lines": [
      "The crate that held our dinosaur’s jaw still wore two tags. The first sent it to a workshop. The second, pasted crookedly over it, sent it to us.",
      "CHANGE OF DESTINATION",
      "One copy for the shipping office.",
      "One copy for the truck owner.",
      "Even our dinosaur’s jaw had come on the theater’s truck. If anyone had rerouted the slides, the theater should have had a copy of the order.",
      "Six times Ruth had asked Henry Ashford for his shipping records. I had all six refusals.",
      "Ashford had died five years ago, with a brass plaque on his theater and not a word said against him. Only now had the new owners given his files to the town library.",
      "I picked up the telephone.",
      "“Do you have to do that today?” Beatrice asked.",
      "“Grandma waited thirty years.”",
      "“I know how long she waited.”",
      "The librarian answered. Beatrice took off her ring of keys, set it on the desk and walked out."
    ],
    "docs": [
      [
        1,
        3
      ]
    ],
    "recap": "Ruth tried six times to get Ashford’s shipping records. The library finally has them. Beatrice left her keys on the desk when you called."
  },
  {
    "title": "Two different shores",
    "lines": [
      "Beatrice’s keys were still on the desk the next morning. I moved the mail around them.",
      "Kit came to check on the chairs and wanted to know where the pictures had gone that night. We spread two maps across the restored chart table. She put one finger on our museum, up the hill. I put one on Lantern Island, out across the harbor.",
      "The librarian called while we were still leaning over the maps. I wrote down the order, repeating each line aloud for Kit.",
      "OCTOBER 14, 1937 · One case of glass slides",
      "Original destination: Whitmore Museum",
      "New destination: Lantern Island Pavilion",
      "By order of Henry Ashford, owner. As advertised.",
      "I made her read the name twice. It was Ashford’s order, not Edmund’s.",
      "Kit drew a red line from our door to the dock. Then she frowned over the last two words.",
      "“Advertised when?” she asked. “Didn’t anybody tell him no?”"
    ],
    "docs": [
      [
        3,
        6
      ]
    ],
    "recap": "Ashford ordered the case sent to Lantern Island. Kit spotted the words “As advertised.” When had he started selling tickets?"
  },
  {
    "title": "Six Saturdays",
    "lines": [
      "Someone had told him no.",
      "The librarian sent over a theater brochure from September 1937. On its cover was the model coral reef we had just put back together. The museum had lent it to the theater that summer. Inside was an advertisement: Whitmore’s Windows. Six Saturdays at Lantern Island. Tickets on sale now.",
      "Nora, who now came every morning to scold me about the orchids, read it over my shoulder. “Even the crook left me off,” she said. “I wish Bea could see that.” Then, quickly, “No, I don’t.”",
      "A carbon copy of Edmund’s answer was folded inside the theater’s account book.",
      "The school has said no, Henry. I will not bring the pictures across. You must give the money back.",
      "The accounts showed no refunds. The ticket money had paid for Ashford’s new roof. Beside Edmund’s name, where the $600 fee should have been, the bookkeeper had written, No agreement. Nothing paid.",
      "He had refused. For the first time in days, I could breathe. Then Nora turned over the last sheet. It was a list of passengers for the island on the night of the show.",
      "She didn’t read it aloud. She held her thumb beneath one line.",
      "10:00 p.m. E. Whitmore."
    ],
    "docs": [
      [
        4,
        4
      ],
      [
        8,
        8
      ]
    ],
    "recap": "Ashford’s books say Edmund refused the deal and took no fee. But the passenger list puts E. Whitmore on the ten o’clock boat to the island."
  },
  {
    "title": "The late boat",
    "lines": [
      "The bell on our model ship had been a present from the harbor pilot. Ruth had saved a letter from him.",
      "Your brother came to the dock after eight, asking for that case. I offered him a bed on the island. He said he had to get home. He had promised a little kid he would be home to see a snail get its eyes.",
      "The little kid was me.",
      "I had waited up for him. I remembered now. I had been cross.",
      "A newspaper clipping was folded inside the letter. A boat called the Mercy had gone down in the fog on her way back from the island that night. Ruth had circled one line.",
      "Lost with both crewmen and one unidentified passenger.",
      "The theater kept half of each pass in its book. The boatman collected the other half as each passenger boarded and dropped it into a tin box. When the box washed ashore, the only clue to the passenger’s identity was a torn pass numbered 62. The newspaper photograph showed half a punched star along the torn edge.",
      "Ruth had pinned her own note to the clipping. Mr. Ashford, whose name is on pass 62? Across the bottom he had written, No record. H.A.",
      "Nora read the letter, then went and stood by the desk for a long while, looking at her sister’s keys."
    ],
    "docs": [
      [
        1,
        1
      ],
      [
        5,
        5
      ]
    ],
    "recap": "Edmund went looking for the case. The Mercy sank on the return trip with one unidentified passenger. Half of pass 62 washed ashore. Ashford denied having a record."
  },
  {
    "title": "Handle with care",
    "lines": [
      "When the whale was safely overhead, the foreman handed me three forms. “Truck, lift and the fellows’ pay,” he said.",
      "Pay. Somebody must have been paid to bring the slides back.",
      "The librarian found the slip in the dock accounts.",
      "11:15 p.m. · Theater pickup canceled by school courier E. Whitmore. Return case to Wrenwater School on morning freight. Two men wanted. Paid in cash by E. Whitmore.",
      "The school’s loan book showed the case signed in the next morning. He had done it. He had gotten them back. He had signed the slip with his snail-shell E, and I caught myself reaching for a pencil to give it eyes.",
      "That night I sat down at the front desk and began a letter to the Chronicle. For once, the words came easily. My great-uncle took nothing, and he brought the pictures home.",
      "Keys scraped on the desk. Beatrice stood there in her coat. She hadn’t picked them up, only pushed them aside to read.",
      "“It’s all true,” I said.",
      "“Yes.” Her voice was hoarse. “Don’t send it yet. You haven’t gotten to why he had to go.”"
    ],
    "docs": [
      [
        3,
        3
      ]
    ],
    "recap": "At 11:15 that night, Edmund paid to send the slides home. You wrote that he took nothing. Beatrice asked you to wait before sending the letter to the Chronicle."
  },
  {
    "title": "The correction",
    "lines": [
      "Beatrice pulled open the wide drawer of the reading desk and took out an old printer’s proof. She didn’t need to search for it.",
      "“I found this the day you asked me about the truck,” she said.",
      "“Why didn’t you show me?”",
      "She glanced at my letter to the Chronicle.",
      "“For a little while, I wanted you to be right about him.”",
      "The 1926 label credited Nora with the paintings and Edmund with the lantern. Someone had crossed out Nora’s name in blue pencil.",
      "Take Miss Vale’s name off the paintings and put mine. People ask for Whitmore’s Windows. We’ll sell more tickets with one name. · E.W.",
      "The E ended in the same curl, years before I ever gave it eyes.",
      "I wanted it to be a forgery. I looked for a long time.",
      "“Back in 1926, Nora told me he’d done it on purpose,” Beatrice said. “I called her jealous.”",
      "She sat down.",
      "“In 1937 he promised me Nora’s name would be in the benefit program. I opened it the afternoon of the show, and there he was, all by himself. Then I saw the truck turn toward the pier with our slides still in the back. I could have run after it. I had hours to tell him.”",
      "“Why didn’t you?”",
      "“I thought it was a mix-up. The freight office always sent strays back in the morning. So I let him stand in front of all those people with an empty wall. I wanted that.”",
      "She looked at her keys. “At eight, with the chairs full, he asked me where the case was. I told him. He asked why I hadn’t stopped it, and I gave him the program. He looked at it a long time. Then he went to get them.”",
      "“Did you tell Grandma?”",
      "“I told her he went after the slides. I didn’t tell her I’d stood there and watched them go. When the Mercy sank, I thought I’d sent him to his death. Then Ashford said he’d seen Edmund the next morning, and I wanted that to be true more than I wanted to know. Ruth kept me on. She trusted me.”",
      "Her chin shook. “The slides came back in the morning. He didn’t.”"
    ],
    "docs": [
      [
        6,
        6
      ]
    ],
    "recap": "Edmund broke his promise to put Nora’s name in the program. Beatrice let him face an empty wall. She expected the slides back in the morning. When the Mercy sank, she blamed herself. Its passenger is still unidentified."
  },
  {
    "title": "One passenger",
    "lines": [
      "Beatrice told Nora herself. I waited by the globe and heard very little. When they came out, Nora’s face was gray.",
      "“You knew I was right the minute you opened that program,” said Nora. “You had thirty years to knock on my door.”",
      "“If I’d knocked,” Beatrice said, “I’d have had to tell you what I did next.”",
      "“I want both things in the paper,” Nora told me. “What he got back and what he took.”",
      "I had hoped to give my family one good week first. “Couldn’t the second part wait a little?”",
      "“It’s waited since 1926.”",
      "I turned my letter over and started again. This time I began with Nora’s name.",
      "That afternoon I opened Ruth’s card drawer under the globe. On the front of one card she’d written Mercy, pass 62. On the back, five words.",
      "Theater pass book. Ask again.",
      "I did. This time the librarian brought the book over. There was the office half of pass 62.",
      "No. 62 · Not transferable · E. Whitmore · Return to mainland, 11:40 p.m. · October 14, 1937 · Issued by H.A.",
      "Its torn edge fit the photograph in the newspaper. Two halves of a punched star became one.",
      "Ashford had told Grandma there was no record. Here it was, with his own initials. Edmund had left the island at eleven forty. Ashford couldn’t have paid him at midnight or seen him leave the next morning.",
      "The slides came home on the morning freight. My great-uncle took the Mercy.",
      "I reached for the telephone. For a second I had forgotten that I couldn’t call Grandma."
    ],
    "docs": [
      [
        10,
        10
      ]
    ],
    "recap": "Beatrice told Nora the truth. You began your letter again with Nora’s name. Ruth’s card led you to the other half of pass 62. Edmund was aboard the Mercy."
  },
  {
    "title": "A light in the window",
    "lines": [
      "When the hanging lamps were working, I found Ruth’s little window lamp among the spare bulbs. Her notebook lay beneath it. Most pages listed repairs. One said only this:",
      "People think I would rather he drowned than stole. I would give anything to see him walk in with every penny they say he took.",
      "Tucked into the back was a drawing of a snail shell with no eyes. Under it Ruth had written:",
      "He drew this for you before he went down to the museum. You were to do the eyes at breakfast.",
      "Beatrice read both pages standing up. “Every October I watched Ruth put that lamp in the window,” she said. “And every time I’d think, ‘I’ll tell her when she takes it down.’”",
      "I wanted to tell her it was all right. It wasn’t, and Ruth wasn’t here to say whether it ever could be.",
      "Nora had come in behind us. She picked up the keys from the desk and held them until her sister looked at her.",
      "“I’m still angry,” she said. “You’re still setting up my lantern.”",
      "She put the keys in Beatrice’s hand.",
      "It was long past the fourteenth. I carried the lamp to the front window anyway and plugged it in. Then I found a pencil. My hand wasn’t very steady, and one eye came out bigger than the other. I stood the page in the window beside Ruth’s lamp.",
      "“There,” I said. “Now he can go.”"
    ],
    "docs": [
      [
        1,
        1
      ],
      [
        3,
        3
      ]
    ],
    "recap": "You lit Ruth’s lamp and gave the snail its eyes. Nora handed Beatrice her keys. The sisters are going to show the twelve paintings together."
  },
  {
    "title": "The borrowed wall",
    "lines": [
      "Kit spent the afternoon at the telescope, asking if it could bring a village closer. “Not that one,” I told her. “Wait for tonight.”",
      "We had a hundred and twelve chairs, one white wall and twenty-three fourth graders who couldn’t sit still. The morning newspaper lay on Nora’s chair. Her name was big enough to read from the door.",
      "Before the lights went out, I set the new card beside the lantern.",
      "THE WINDOWS OF WRENWATER",
      "Painted on glass by Nora Vale, 1925",
      "Lantern by Edmund Whitmore",
      "Lent by Upper Wren Elementary School",
      "Beatrice slid in the first view. A road ran downhill past a little school. A dog slept on the step. Somebody called out its name, and three people disagreed.",
      "When the blue door came up, Kit’s grandfather leaned over from the best seat in the front row. “Your great-grandmother made me paint that twice,” he whispered.",
      "The last slide was Nora’s kitchen. Four yellow panes, the blue jug and, on the table, two plates.",
      "“Who’s the other one for?” Kit asked.",
      "“My little sister,” said Nora. “She was outside with me, holding up the lamp so I could draw. It was heavy. She kept switching hands.”",
      "Beside the lantern, Beatrice moved the slide holder from one hand to the other.",
      "I took it from her so she could sit down. After a moment Nora moved the newspaper off the next chair. Not far. Just onto her own lap.",
      "I left their kitchen on the wall for a long time.",
      "Then Kit tugged my sleeve. She had dragged a folding chair up beside the front row.",
      "“You forgot to count yourself,” she said."
    ],
    "docs": [
      [
        3,
        6
      ]
    ],
    "recap": "The show finally took place with Nora’s name beside the lantern. Kit remembered one more chair."
  }
];
 const active=()=>records.mode===mode;
 // Gallery project numbers start after the four Hall pairs and eight Conservatory trios.
 const wing=byRoom('natural');
 const galleryId=(g,j)=>12+g.first-wing.first+j;
 const galleryOrder=g=>g.works.map((_,j)=>galleryId(g,j));
 const routes={hall:hallOrder,garden:gardenOrder,natural:galleryOrder(wing),marine:galleryOrder(byRoom('marine')),archive:galleryOrder(byRoom('archive'))};
 const order=Object.values(routes).flat();
 const names=Object.keys(routes);
 const shelfOf=j=>j>=12?wing.first+j-12:gardenDrawers.findIndex(pair=>pair.includes(j))+2;
 const project=j=>j<4||j>=12?j:gardenDrawers[shelfOf(j)-2][0];
 const groups=j=>j<4||j>=12?[j]:gardenDrawers[shelfOf(j)-2];
 const groupFor=i=>i<8?hallGroup(i):i<32?gardenGroup(i):galleryId(byIndex(i),shelf(i)-byIndex(i).first);
 const exhibitName=j=>j>=12?collectionsFor(j).works[shelfOf(j)-collectionsFor(j).first]:titleOf(j);
 const collectionsFor=j=>byShelf(shelfOf(j));
 function pieces(j){
   if(j<4)return hallPairs[j];
   if(j<12)return groups(j).flatMap(g=>gardenSets[g-4]);
   const g=collectionsFor(j),first=g.start+(shelfOf(j)-g.first)*6;
   return Array.from({length:6},(_,k)=>first+k);
 }
 const chapter=j=>order.indexOf(project(j))+1;
 const done=j=>j>=12?pieces(j).every(i=>records[i]?.won):groups(j).every(unlocked);
 function earned(){
   const incomplete=order.findIndex(j=>!done(j));
   return incomplete<0?order.length:incomplete;
 }
 const lastRead=()=>records.readThrough??-1;
 const unread=()=>earned()-lastRead();
 const read=j=>lastRead()>=chapter(j);
 const prior=j=>exhibitName(order[chapter(j)-2]);
 const roomOpen=id=>Object.hasOwn(routes,id)&&earned()>=order.indexOf(routes[id][0]);
 const total=order.reduce((n,j)=>n+pieces(j).length,0);
 const available=i=>Number.isInteger(i)&&i>=0&&i<total&&chapter(groupFor(i))<=earned()+1;
 const upcoming=()=>order[earned()];
 const firstUnread=()=>Math.min(earned(),lastRead()+1);
 const marker=i=>i?'Entry '+String(i).padStart(2,'0'):'Opening';
 const label=i=>i?exhibitName(order[i-1]):'October 14, 1967';
 const roomFor=i=>i?roomOf(pieces(order[i-1])[0]):'hall';
 const display=j=>j<4?hallPair(j):drawer(shelfOf(j));
 const remaining=j=>pieces(j).filter(i=>!records[i]?.won).length;
 function nextBoard(i){
   const j=upcoming();
   if(j==null)return;
   const ids=pieces(j);
   if(i>=8&&i<32&&ids.includes(i)){
     const same=gardenSets[gardenGroup(i)-4].find(k=>!records[k]?.won);
     if(same!=null)return same;
   }
   return ids.find(k=>!records[k]?.won);
 }
 function pending(j){
   return j>=0&&done(j)?project(j):undefined;
 }
 const plate=['step','mail','gate','owl','orrery','bell','window','press','case','station','fernplan','station','foxglass','delivery','jaw','phone','chart','reef','shipbell','whale','pass',
   'drawer','indexcard','matchedPass','handback','october','telescope','schoolroad','bluedoor','kitchen','chair'];
 const desc=[
  'A handwritten note on the underside of the brass step. A little brass owl hangs from the key ring beside it.',
  'The drawer, loose knob and screwdriver beside the envelope. Upper Wren Elementary School. Postmarked October 11, 1967.',
  'The same gate in both photographs. The road descends to a school in 1937 and disappears into a reservoir in 1939.',
  'A brass and black magic lantern projects a painted owl onto the gallery wall.',
  'Saturn swings past rows of empty chairs facing a blank wall in the Grand Hall.',
  "A wet brass bell marked Wrenwater School beside Kit’s crayon drawing of a little house with a vivid blue door.","Four lit panes and a blue jug on a painted slide. The black paper curls back where Nora signed the glass.","A pressed violet orchid, two paint samples, and a pencil note asking Bea to hold the lamp.","A brass bird bridges a split in the case lid. Its left wing is long and its right one cut short.","A newspaper photograph of Edmund lifting the same case onto a truck marked Lantern Island Pavilion.",
  "A planting plan in a green binder, with prints tucked beneath it.","The full station photograph. A young man carries a fern. A tag reading Whitmore Museum hangs from the case.","A jacket and shirt reflected in the glass of the red fox display.","The museum door reflects the case among the ferns and a woman wearing a ring of keys with a little owl.","The Fossil Workshop label on the crate is partly covered by a second label for Whitmore Museum.","Beatrice’s keys with the owl charm lie next to a telephone with its receiver lifted.",
  "Kit’s red line leads from Whitmore Museum to the dock. Lantern Island lies across the harbor.",
  "The September 1937 Lantern Island Pavilion brochure shows the museum’s coral reef.",
  "The harbor pilot’s brass bell hangs beneath the sails of the model ship.",
  "The foreman’s forms and a coil of rope lie below the suspended humpback whale.",
  "A newspaper reproduction of the recovered half of pass 62.",
  "A folded proof and a blue pencil in the wide drawer of the reading desk.",
  "Ruth’s index card for the Mercy, pass 62, in a drawer beside the globe.",
  "The newspaper image and the office stub fit together at the star-shaped hole.",
  "Nora places the keys with the brass owl in Beatrice’s hand.",
  "Ruth’s lamp glows beside Edmund’s drawing, now with two uneven eyes.",
  "Kit at the brass telescope in the Archives.",
  "A dog sleeps on the school step beside the road down to Wrenwater.",
  "The red-roofed house with the bright blue front door.",
  "Light through four golden panes, a blue jug, and two plates on the kitchen table.",
  "Kit offers an empty folding chair beside the front row in the Grand Hall."
 ];
 const intro=['','An envelope in the mail drawer','A green album behind the shutters','A lantern in the bottom cabinet','A folder beneath the orrery','A handbell under the lily pads','A name on the edge of the glass','A note in the flower press','A case on the potting bench','A closer look at the newspaper photograph','Photographs behind the planting plan','A reflection in the glass','Two shipping tags on a crate','A call from the library','The theater’s September brochure','A letter from the harbor pilot','A slip from the dock accounts',
   'A printer’s proof in the reading desk','A card in Ruth’s index','A small lamp among the spare bulbs','An afternoon at the telescope'];
 function start(){
   if(!active()){records.mode=mode;persist()}
   enterHall();open(0);
 }
 function resume(){
   const j=records.pendingFind;
   if(order.includes(j)&&done(j)&&!read(j))return discover(j);
   // Saves that finished the previous release can continue straight into the new room.
   if(roomOpen('archive')&&!records.enteredArchive&&lastRead()>=16)return roomView('archive');
   if(roomOpen('marine')&&!records.enteredMarine&&lastRead()>=12)return roomView('marine');
   if(roomOpen('natural')&&!records.enteredNatural&&lastRead()>=8)return roomView('natural');
   if(roomOpen(records.storyRoom))return roomView(records.storyRoom);
   roomView(names.filter(roomOpen).at(-1));
 }
 function signs(){
   const j=upcoming(),here=currentRoom==='hall',local=routes[currentRoom];
   const spot=['hallDrawer1','deskWork','hallDrawer2','plinth','glazing','bench','pond','orchids'];
   for(const [n,a] of local.entries()){
     const node=$(a>=12?'display'+n:spot[a]);
     if(!available(pieces(a)[0])){
       node.disabled=true;node.classList.add('awaiting');
       node.firstChild.innerHTML=icon('lock')+exhibitName(a);
       node.setAttribute('aria-label',exhibitName(a)+' opens after '+prior(a));
     }else if(a===j)node.classList.add('currentExhibit');
   }
   const status=$('hub').querySelector('.location span');
   if(!local.includes(j)){
     const count=local.flatMap(pieces).length;
     status.textContent=currentRoom==='archive'&&lastRead()===order.length?'The Borrowed Wall · Story complete':'All '+count+' pictures restored';
     if(wins()===total&&unread()>0)status.textContent='Finish the journal to unlock the Storeroom';
     const next=names[names.indexOf(currentRoom)+1];
     if(next&&roomOpen(next)&&!exhibition.complete(records)){
       $('journalBtn').classList.remove('route');
       const conservatory=next==='garden';
       const visit=button($('dock'),icon({garden:'leaf',natural:'star',marine:'anchor',archive:'book'}[next])+(conservatory?'Conservatory':roomNames[next]),()=>roomView(next),{garden:'toConservatory',natural:'toNatural',marine:'toMarine',archive:'toArchive'}[next],'route');
       $('dock').prepend(visit);
     }
     return;
   }
   const left=remaining(j);
   status.textContent=exhibitName(j)+' · '+left+(left===1?' puzzle':' puzzles')+' until the next discovery';
   const play=$('quickPlay');
   if(play&&!pieces(j).some(i=>!records[i]?.won&&hasMarks(i))){
     play.innerHTML=icon('play')+exhibitName(j);
     play.onclick=()=>display(j);play.title=here?'Choose either puzzle':'Choose any of the six puzzles';
   }
 }
 function wingDrawer(p,g,s){
   const k=s-g.first,j=galleryId(g,k),left=remaining(j);
   const base=p.querySelector('.pull');
   p.querySelector('.drawerTop h2').textContent=exhibitName(j);
   if(left){
     base.querySelector('span').textContent=left+(left===1?' puzzle':' puzzles')+' until the next discovery';
     return;
   }
   p.classList.add('storyRestored');
   base.replaceChildren();
   button(base,read(j)?'Revisit entry':'Continue journal',()=>open(read(j)?chapter(j):firstUnread(),()=>drawer(s)),'galleryFind');
   button(base,'Replay restoration',()=>galleryReveal(g,k,false,()=>drawer(s)),'galleryReplay');
   if(upcoming()!=null)button(base,'Next · '+exhibitName(upcoming()),()=>display(upcoming()),'galleryNext');
 }
 function drawerActions(base,s){
   const [j,k]=gardenDrawers[s-2],left=remaining(j);
   if(left){
     const note=document.createElement('span');
     note.textContent=left===6?'Solve both rows in any order for one discovery.':left+(left===1?' puzzle':' puzzles')+' until the next discovery';
     base.append(note);
   }else{
     button(base,read(j)?'Revisit entry':'Continue journal',()=>open(read(j)?chapter(j):firstUnread(),()=>drawer(s)),'gardenFind');
   }
   if(unlocked(j))button(base,'Replay restoration',()=>gardenFilm(j,false,()=>drawer(s)),'gardenReplay');
   if(unlocked(k))button(base,'Replay arrival',()=>gardenFilm(k,false,()=>drawer(s)),'flightReplay');
   if(!left&&upcoming()!=null)button(base,'Next · '+exhibitName(upcoming()),()=>display(upcoming()),'gardenNext');
 }
 function gardenEnd(j,automatic,back){
   if(!automatic)return back?back():restorations();
   if(done(j))return discover(project(j));
   // A single trio earns its own film. Keep the companion trio available in the same drawer.
   drawer(shelfOf(j));
 }
 function purpose(j){
   if(unlocked(j))return 'Both pieces are in place. Select a picture to see it again.';
   if(j===1)return 'Fit the candle and key into the two brass mounts on the reception desk.';
   return hallPurpose[j];
 }
 function pairActions(base,j){
   if(!unlocked(j)){
     const other=hallPairs[j].find(i=>!records[i]?.won);
     if(hallCount(j))button(base,'Next · '+exhibits[other].name,()=>launchBoard(other,'hall'),'hallNext');
     else button(base,'All Hall exhibits',()=>catalogue(null),'hallIndex');
     return;
   }
   const next=upcoming();
   button(base,read(j)?'Revisit entry':'Continue journal',()=>open(read(j)?chapter(j):firstUnread(),()=>hallPair(j)),'readFind');
   button(base,'Replay restoration',()=>hallFilm(j,()=>hallPair(j)),'replayPair');
   if(next!=null)button(base,'Next · '+exhibitName(next),()=>display(next),'hallNext');
 }
 function restorations(){
   const p=panel('folio',home);
   const gardenPage=currentRoom==='garden',g=byRoom(currentRoom);
   p.innerHTML='<article class="history"><small>'+roomNames[currentRoom]+'</small><h2>Restorations</h2></article>';
   function row(items,heading){
     p.firstChild.insertAdjacentHTML('beforeend','<h3>'+heading+'</h3><div class="worksRow"></div>');
     const host=p.firstChild.lastChild;
     for(const j of items){
       const locked=!available(pieces(j)[0]),won=g?done(j):unlocked(j);
       const progress=g?(6-remaining(j))+' / 6':j<4?hallCount(j)+' / 2':gardenCount(j)+' / 3';
       const replay=()=>g?galleryReveal(g,shelfOf(j)-g.first,false):j<4?hallFilm(j,restorations):gardenFilm(j,false,restorations);
       button(host,exhibitName(j)+'<span>'+(locked?'After '+prior(project(j)):won?'↻ Replay':progress+' · Visit')+'</span>',()=>won?replay():display(project(j)),'replay'+j).disabled=locked;
     }
   }
   if(gardenPage){
     row(gardenOrder,'Exhibits');row(gardenOrder.map(j=>groups(j)[1]),'Butterfly arrivals');
   }else row(routes[currentRoom],roomNames[currentRoom]);
   button(p.firstChild,'Return to room',home,'doneWorks','plain');
 }
 function album(){
   const p=panel('albumPage',home);
   const ids=routes[currentRoom].flatMap(pieces);
   p.innerHTML='<div class="album"><header><h2>'+roomNames[currentRoom]+' pictures</h2><small>'+ids.filter(i=>records[i]?.won).length+' / '+ids.length+' RESTORED</small><button id="returnList">‹ Museum</button></header><div id="sheets" class="'+(currentRoom==='hall'?'wallAlbum':'gardenAlbum')+'"></div></div>';
   $('returnList').onclick=home;
   albumLink(album);
   for(const i of ids){
     const e=exhibits[i],won=records[i]?.won;
     const card=button($('sheets'),won?'<canvas></canvas>':'<strong>'+icon(available(i)?'grid':'lock')+sizeLabel(i)+'</strong>',()=>launchBoard(i,'album'),'picture'+i);
     card.disabled=!available(i);
     if(won)paintExhibit(i,e.image,card.firstChild);
     const text=document.createElement('span');text.textContent=won?e.name:exhibitName(groupFor(i));card.append(text);
   }
 }
 // This dialog sits above the scaled museum so its type stays readable at laptop size.
 let dialog=null,removeListener=()=>{},returnToHall=enterHall;
 function mount(){
   if(dialog)return;
   dialog=document.createElement('dialog');dialog.id='wall';
   dialog.setAttribute('aria-labelledby','wallTitle');document.body.append(dialog);
   dialog.oncancel=e=>{e.preventDefault();leave()};
   dialog.onkeydown=e=>{
     if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
     if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
     const pane=dialog.querySelector('.paperScroll');if(!pane||document.querySelector('#wallDetail[open]'))return;
     e.preventDefault();const dir=e.key==='ArrowRight'?1:-1;
     if(dir===1&&pane.scrollTop+pane.clientHeight>=pane.scrollHeight-2)$('wallNext').click();
     else if(dir===-1&&!pane.scrollTop)$('wallPrev').click();
     else pane.scrollBy(0,dir*Math.max(100,pane.clientHeight-115));
   };
   dialog.showModal();
 }
 function leave(){
   removeListener();removeListener=()=>{};
   dialog.close();dialog.remove();dialog=null;
   returnToHall();
 }
 function discover(j){
   roomView(roomFor(chapter(j)));returnToHall=home;
   const i=chapter(j),queue=unread()>1;
   mount();dialog.className='announcement';
   dialog.innerHTML='<article class="invitation"><small>'+exhibitName(j)+' restored</small><div class="wax">'+icon('book')+'</div><h2 id="wallTitle">A new discovery</h2><p>'+(queue?unread()+' unread entries. Up next<br><strong>'+chapters[firstUnread()].title+'</strong>':intro[i])+ '</p><footer></footer></article>';
   const f=dialog.querySelector('footer');
   function choose(now){
     delete records.pendingFind;persist();
     if(now)open(firstUnread());else leave();
   }
   dialog.oncancel=e=>{e.preventDefault();choose(false)};
   button(f,'Read later',()=>choose(false),'deferFind');
   button(f,queue?'Continue reading':'Read now',()=>choose(true),'readNow','primary').focus();
   findSound(j);
 }
 function open(i=firstUnread(),back=home){
   returnToHall=back;mount();dialog.className='';
   dialog.oncancel=e=>{e.preventDefault();leave()};
   show(i);
 }
 function detail(title,html){
   const box=$('wallDetail');box.className='';box.innerHTML='<h3>'+title+'</h3>'+html;
   button(box,'Close',()=>box.close(),'closeDetail');
   box.showModal();
   box.scrollTop=0;
   return box;
 }
 function contents(i){
   const box=detail('Museum journal','<div class="entryList"></div>');
   const list=box.querySelector('.entryList');
   for(let n=0;n<=firstUnread();n++){
     if(!n||roomFor(n)!==roomFor(n-1))list.insertAdjacentHTML('beforeend','<small class="wallSection">'+roomNames[roomFor(n)]+'</small>');
     const row=button(list,'<small>'+marker(n)+(n>lastRead()?' · Unread':'')+'</small>'+chapters[n].title,()=>{box.close();if(n!==i)show(n);else dialog.querySelector('.paperScroll').scrollTop=0},'wallEntry'+n);
     row.classList.toggle('selected',n===i);
     if(n===i)row.scrollIntoView({block:'nearest'});
   }
   if(unread()>1)list.insertAdjacentHTML('beforeend','<p>Finish this entry to read the next discovery. '+(unread()-1)+' more waiting.</p>');
 }
 // A single torn edge and star punch serve both entries.
 function passShape(side){
   const tear='M300 0l-4 9 6 9 -3 7 4 12 -6 8 3 9 -2 8 2 10 V132l4 10 -6 7 3 13 -4 6 6 7 -3 9 V200';
   const edge=side==='boat'?'H12Q12 188 0 188V12Q12 12 12 0Z':'H588Q588 188 600 188V12Q588 12 588 0Z';
   const star='M300 65L309 89 335 90 315 107 321 132 300 118 279 132 285 107 265 90 291 89Z';
   return '<path d="'+tear+edge+'"/><path d="'+star+'" fill="black"/>';
 }
 // In the second view the halftone is the same print, rotated back to
 // the horizontal. Only the right half is an original ticket.
 function officeCopy(prefix){
   return `<mask id="${prefix}Office" maskUnits="userSpaceOnUse" x="255" y="-5" width="350" height="210" fill="white">${passShape('office')}</mask>
     <g class="officeHalf" mask="url(#${prefix}Office)">
       <rect x="295" width="305" height="200" fill="#e7c68c"/>
       <path d="M305 18H576V182H305 M306 24H570V176H306 M349 65H552 M349 137H552" stroke="#824026" fill="none" stroke-width="1.6"/>
       <g font-family="Georgia,serif" fill="#71371c" text-anchor="middle">
         <text x="452" y="51" font-size="18" font-weight="bold" letter-spacing="1">OFFICE　·　No. 62</text>
         <text x="451" y="80" font-size="11" letter-spacing="1.5">NOT TRANSFERABLE</text>
         <text x="451" y="107" font-size="24" font-style="italic" fill="#1f3542">E. Whitmore</text>
         <text x="451" y="126" font-size="13">Return to mainland, 11:40 p.m.</text>
         <text x="450" y="158" font-size="12">October 14, 1937　·　Issued by H.A.</text>
       </g>
     </g>`;
 }
 function printedPass(prefix='inline',joined=false){
   return `<svg class="passPrint" viewBox="${joined?'-55 -32 710 264':'-40 -25 420 250'}" role="img" aria-label="${joined?'The photograph of pass 62 matches the office stub. The torn edges form a star.':'Newspaper photograph of the boat half of pass 62. Half a star is punched out of the torn edge.'}">
     <defs>
       <mask id="${prefix}Paper" maskUnits="userSpaceOnUse" x="-5" y="-5" width="350" height="210" fill="white">${passShape('boat')}</mask>
       <pattern id="${prefix}Dots" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="1" cy="1" r=".8" fill="#322d22"/></pattern>
       <linearGradient id="${prefix}Pass"><stop stop-color="#ccbfa5"/><stop offset=".5" stop-color="#f1e7ce"/><stop offset="1" stop-color="#b9a989"/></linearGradient>
     </defs>
     <rect x="-55" y="-32" width="765" height="264" fill="#40392c"/>
     <g transform="${joined?'translate(0 0)':'translate(19 4) rotate(-4 150 100)'}" mask="url(#${prefix}Paper)">
       <rect width="305" height="200" fill="url(#${prefix}Pass)"/>
       <g stroke="#484238" fill="none"><path d="M308 18H24V182H308" stroke-width="3"/><path d="M307 24H30V176H306M48 70H251M48 153H251M130 35q17 15 35 0"/></g>
       <g fill="#302d24" text-anchor="middle" font-family="Georgia,serif" font-weight="bold">
         <text x="150" y="61" font-size="16" letter-spacing="2">LANTERN ISLAND</text>
         <text x="151" y="134" font-size="72"><tspan font-size="30">No. </tspan>62</text>
       </g>
       <path d="M182 0L193 200" stroke="#695642" opacity=".25" stroke-width="3"/>
     </g>
     <rect x="-40" y="-25" width="${joined?343:420}" height="250" fill="url(#${prefix}Dots)" opacity=".56"/>
     ${joined?officeCopy(prefix):''}
   </svg>`;
 }
 // The untouched front is the original photograph. Lift the card from the drawer
 // when it enters the reader's view. The journal also transcribes both sides.
 function indexPlate(){
   const [a,b]=chapters[18].lines[8].split('. ');
   return `<div class="ruthPhoto"><img class="image22" src="game/borrowed/indexcard.png" alt="${desc[22]}">
    <div class="ruthLeaf" aria-hidden="true">
     <div class="ruthFront">Mercy, pass 62</div>
     <div class="ruthBack"><div>${a}.</div><div>${b}</div></div>
    </div></div>`;
 }
 function cardControl(host,where,back,automatic=false){
   const photo=host.querySelector('.ruthPhoto');
   const turn=document.createElement('button');
   turn.className='turnIndex';turn.type='button';where.append(turn);
   let observer,timer;
   function stop(){observer?.disconnect();clearTimeout(timer)}
   function face(show){
     stop();back=show;
     photo.classList.toggle('backUp',show);
     turn.textContent=show?'View front':'Turn card over';
     const detail=show?'Back of Ruth’s card. '+chapters[18].lines[8]:desc[22];
     photo.querySelector('img').alt=detail;
     photo.closest('[data-plate]')?.setAttribute('aria-label','Enlarge illustration. '+detail);
   }
   face(back);
   turn.onclick=()=>{photo.classList.add('turning');face(!back)};
   if(automatic){
     if(reduced.matches||!window.IntersectionObserver)face(true);
     else{
       observer=new IntersectionObserver(changes=>{
         for(const change of changes){
           clearTimeout(timer);
           if(change.intersectionRatio>=.4)timer=setTimeout(()=>face(true),1050);
         }
       },{root:host.closest('.paperScroll'),threshold:.4});
       observer.observe(photo);
     }
   }
   return stop;
 }
 function plateImage(i,prefix='inline'){
   if(i===22)return indexPlate();
   if(i===20||i===23)return printedPass(prefix,i===23);
   // The Chronicle ran only the top right of the station print. Keep the same
   // crop when enlarged. Entry 10 will show the original, including its tag.
   if(i===9)return '<div class="stationCrop" role="img" aria-label="'+desc[i]+'"></div>';
   const address=i===1?'<em class="mailTo">The Curator<br>Whitmore Museum</em>':'';
   if(i===25)return '<div class="sill"><img src="game/borrowed/october.png" alt="'+desc[i]+'">'+sketch(true)+'</div>';
   return '<img class="image'+i+'" src="game/borrowed/'+plate[i]+'.png" alt="'+desc[i]+'">'+address;
 }
 function picture(i,caption=''){
   return '<figure class="art '+(i===11?'fullStation':plate[i])+'"><button id="'+(i===9?'inspectStation':i===11||i===13||i===15||i===20||i===23||i===25?'inspectSecond':i>26?'inspect'+i:'inspect')+'" data-plate="'+i+'" aria-label="Enlarge illustration. '+desc[i]+'">'+plateImage(i)+'<span>'+icon('magnify')+'</span></button>'+caption+'</figure>';
 }
 // Draw the printed initial from a single plate, including the speck beside it.
 function signature(tail='dmund Whitmore',printed=true){
   return '<span class="signature"><svg viewBox="0 0 76 69" aria-hidden="true"><path d="M57 20C75 0 18 3 18 23Q18 35 45 29C20 26 0 43 10 54C22 67 57 62 57 45C57 32 34 35 35 46C36 56 51 51 47 45Q45 42 43 46M54 53Q66 50 74 38" stroke="currentColor" stroke-linecap="round" fill="none" stroke-width="2.8"/>'+(printed?'<circle cx="63" cy="28" r="1.9" fill="currentColor"/>':'')+'</svg><span class="initial">E</span>'+tail+'</span>';
 }
 function inspect(entry,n){
   const canStudy=(n===9&&entry===chapters[9])||n===11||n===13;
   const box=detail(entry.title,'<div class="fullPlate">'+plateImage(n,'enlarged')+'</div>');
   box.className='enlarged';
   const frame=box.querySelector('.fullPlate');
   if(n===22){
     cardControl(frame,box,dialog.querySelector('.indexcard .backUp')!=null);
     box.append($('closeDetail'));
   }
   if(!canStudy){frame.onclick=()=>box.close();return}

   // Enlarge only the image that the player has already seen. The newspaper
   // and the unabridged print share a source, but use different viewports.
   box.classList.add('study');
   const glass=document.createElement('div'),copy=frame.firstElementChild.cloneNode(true);
   glass.className='handLens';glass.setAttribute('aria-hidden','true');
   glass.append(copy);frame.append(glass);
   const tools=document.createElement('div');tools.className='lensTools';box.append(tools);
   let [x,y]=({9:[.52,.75],11:[.65,.90],13:[.719,.448]})[n];
   const clamp=(q,a,b)=>Math.max(a,Math.min(b,q));
   function place(){
     const w=frame.clientWidth,h=frame.clientHeight,d=glass.offsetWidth;
     if(!d||!w||!h)return;
     const zoom=n===13?2.85:2.25;
     glass.style.left=clamp(w*x-d/2,0,w-d)+'px';
     glass.style.top=clamp(h*y-d/2,0,h-d)+'px';
     copy.style.width=w*zoom+'px';copy.style.height=h*zoom+'px';
     copy.style.left=-clamp(x*w*zoom-d/2,0,w*zoom-d)+'px';
     copy.style.top=-clamp(y*h*zoom-d/2,0,h*zoom-d)+'px';
   }
   function toggleLens(on){
     if(on&&frame.classList.contains('showCrop')){
       frame.classList.remove('showCrop');
       $('compareCrop').setAttribute('aria-pressed','false');
     }
     glass.hidden=!on;
     frame.classList.toggle('examining',on);
     toggle.setAttribute('aria-pressed',on);
     toggle.textContent=on?'Put down lens':'Magnify';
     if(on)place();
   }
   const toggle=button(tools,'Magnify',()=>toggleLens(glass.hidden),'toggleLens');
   if(n===11){
     const compare=button(tools,'Newspaper crop',()=>{
       const on=frame.classList.toggle('showCrop');
       compare.setAttribute('aria-pressed',on);
       if(on)toggleLens(false);
     },'compareCrop');
     compare.setAttribute('aria-pressed','false');
   }
   tools.append($('closeDetail'));
   frame.tabIndex=0;frame.setAttribute('role','group');
   frame.setAttribute('aria-label','Move the magnifying glass with your pointer or arrow keys.');
   function move(e){
     const rect=frame.getBoundingClientRect();
     x=clamp((e.clientX-rect.left)/rect.width,0,1);
     y=clamp((e.clientY-rect.top)/rect.height,0,1);
     place();
   }
   frame.onpointerdown=e=>{frame.focus({preventScroll:true});toggleLens(true);move(e)};
   frame.onpointermove=e=>{if(!glass.hidden)move(e)};
   box.onkeydown=e=>{
     const arrow={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
     if(!arrow)return;
     e.preventDefault();e.stopPropagation();
     x=clamp(x+arrow[0]*.045,0,1);y=clamp(y+arrow[1]*.05,0,1);toggleLens(true);
   };
   toggleLens(n===9);
   const observer=new ResizeObserver(place);observer.observe(frame);
   box.addEventListener('close',()=>{observer.disconnect();box.onkeydown=null},{once:true});
   frame.focus({preventScroll:true});
 }
 // These leaves repeat Edmund's curl without the stray ink speck on the printed pad.
 function sketch(eyes){
   return `<svg class="snail" role="img" aria-label="${eyes?'The same snail with two wobbly pencil eyes and dark pupils. The eye on the right is bigger.':'An unfinished snail, waiting for its eyes.'}" viewBox="0 0 190 102" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="2.35">
     <path d="M42 71C25 50 35 19 61 14C89 7 110 24 109 48C108 68 86 79 67 69C48 58 52 37 68 33C85 28 95 45 84 53Q75 60 70 51 M8 86Q31 82 43 70Q61 79 100 69Q115 66 120 48C132 20 162 36 157 60C153 82 125 91 98 90Q34 93 8 86Z M127 38L118 17 M148 35L159 12 M140 54Q146 60 154 55"/>
     ${eyes?`<g class="pencilEyes" fill="#fff3d2" fill-opacity=".42" stroke-width="2.55">
       <g>
         <path d="M118 18C112 20 106 16 105 10Q104 4 109 1C114 -3 121 0 123 4Q127 13 118 18Z"/>
         <ellipse cx="117" cy="9" rx="3.8" ry="4.35" fill="currentColor" fill-opacity="1" stroke="none"/>
       </g>
       <g>
         <path d="M158 14C151 12 148 4 150 -2Q151 -8 158 -10C164 -13 173 -10 175 -3Q178 4 174 10C170 15 164 16 158 14Z"/>
         <ellipse cx="166" cy="2" rx="5.1" ry="5.7" fill="currentColor" fill-opacity="1" stroke="none"/>
       </g>
     </g>`:''}
   </svg>`;
 }
 function proofHeading(){
   return '<div class="printerType"><small>Whitmore Museum　·　1926</small><strong>The Windows of Wrenwater</strong>Twelve paintings on glass by <del>Nora Vale</del><br>Lantern by Edmund Whitmore</div>';
 }
 function benefitProgram(){
   return '<div class="program1937"><small>Whitmore Museum　·　October 14, 1937</small><strong>Whitmore’s Windows</strong><div>A benefit for Wrenwater School</div><em>Edmund Whitmore</em></div>';
 }
 // Use motion to point out the two recurring details. Neither motion
 // nor any input is required to read the evidence.
 function revealOnScroll(pane){
   const nodes=pane.querySelectorAll('.matchedPass,.october');
   if(!nodes.length||reduced.matches||!window.IntersectionObserver)return;
   const observer=new IntersectionObserver(changes=>{
     for(const {target,isIntersecting} of changes)if(isIntersecting){
       target.classList.add('inView');observer.unobserve(target);
     }
   },{root:pane,rootMargin:'0px 0px -15% 0px'});
   for(const node of nodes)observer.observe(node);
   return observer;
 }
 function typeset(i){
   const entry=chapters[i],at=[4,11,6,2,1,2,4,2,8][i];
   let html='';
   entry.lines.forEach((line,n)=>{
     if(n===at)html+=picture(i);
     if(i===17&&n===1)html+=picture(21);
     if(i===17&&n===12)html+=benefitProgram();
     if(i===18&&n===8)html+=picture(22,'<figcaption></figcaption>');
     if(i===18&&n===12)html+=picture(23,'<figcaption class="printCaption">Newspaper photograph at left · Theater office copy at right</figcaption>');
     if(i===19&&n===9)html+=picture(24);
     if(i===19&&n===10)html+=picture(25);
     if(i===20){
       const view={1:26,8:27,9:28,10:29,16:30}[n];
       if(view)html+=picture(view);
     }
     if(i===9&&n===1)html+=picture(9,'<figcaption class="printCaption" data-line="2">'+entry.lines[2]+'</figcaption>');
     if(i===9&&n===2)return; // Printed with its photograph, before the narrator’s observations.
     if(i===13&&n===9)html+=picture(16);
     if(i===14&&n===2)html+=picture(17);
     if(i===15&&n===1)html+=picture(18);
     if(i===15&&n===7)html+=picture(20);
     if(i===16&&n===1)html+=picture(19);
     if(i===10&&n===1)html+=picture(10);
     if(i===10&&n===4)html+=picture(11);
     if(i===11&&n===1)html+=picture(12);
     if(i===11&&n===3)html+=picture(13);
     if(i===12&&n===1)html+=picture(14);
     if(i===8&&n===17)html+=picture(9);
     if(i===2&&n===4)html+='<div class="proof" aria-label="The two matching printed signatures">'+signature()+signature()+'</div>';
     if(i===4&&n===10)html+='<figure class="seats" aria-label="Seating plan with 112 chairs, two marked in the front row"><small>Wrenwater benefit　·　October 14, 1937</small><div>'+('<i></i>'.repeat(112))+'</div></figure>';
     const block=entry.docs.findIndex(([a])=>a===n);
     if(block!==-1)html+='<div class="document '+['transcript','letter','captions','','news',block?'copied':'kitNote','transcript','',block?'loan':'newLabel','','destinationTag','','dispatch','dispatch call',block?'manifest':'carbon',block?'clipping':'pilot','freight','printerProof','stubText',block?'notebook sketchPage':'notebook','creditCard'][i]+'">';
     if(i===17&&n===6)html+=proofHeading();
     if(i===19&&n===3)html+=sketch(false);
     const value=i===18&&n===7?line.replace('Mercy, pass 62','<i>Mercy, pass 62</i>'):
       i===18&&n===13?line.replace('Mercy','<i>Mercy</i>'):
       i===1&&n===7?signature():i===17&&n===6?line.replace('E.W.',signature('.W.',false)):line;
     html+='<p data-line="'+n+'"'+(i===18&&n===8?' class="cardWords"':'')+'>'+value+'</p>';
     if(i===16&&n===3)html+='<div class="signed">'+signature('dmund Whitmore',false)+'</div>';
     if(entry.docs.some(([,b])=>b===n))html+='</div>';
   });
   if(i===12)html+=picture(15);
   return html;
 }
 function show(i){
   removeListener();removeListener=()=>{};
   if(i<0||i>firstUnread())i=firstUnread();
   const entry=chapters[i],newPage=i>lastRead(),canAdvance=i<earned();
   const next=canAdvance?'Next entry　›':!newPage?'Return to exhibit':i===order.length?'Close journal':i===0?'Begin restoration　›':i===4?'Finish Grand Hall':i===8||i===12||i===16?'Finish chapter':'Continue to '+exhibitName(upcoming())+'　›';
   dialog.innerHTML='<div class="paperScroll" tabindex="-1"><div class="journal"><nav class="tools"><button id="wallContents">'+icon('book')+' Contents</button><span class="counter">'+marker(i)+'</span>'+(i?'<button id="previously">Previously</button>':'')+'<button id="typeSize"></button><button id="wallExit">'+(newPage?'Read later':'Close')+'</button></nav>'+
    '<article class="sheet"><div class="heading"><small>'+roomNames[roomFor(i)]+'　 ·　 '+label(i)+'</small><h2 id="wallTitle">'+entry.title+'</h2><div class="orn">◆</div></div><div class="copy">'+typeset(i)+'</div><div class="endmark">'+(i===order.length?'<span class="fin">The End</span>':'◆')+'</div></article>'+
    '<footer><button id="wallPrev">‹　Previous</button><button class="primary" id="wallNext">'+next+'</button></footer></div></div><dialog id="wallDetail" aria-label="Journal details"></dialog>';
   const pane=dialog.querySelector('.paperScroll'),text=dialog.querySelector('.copy'),size=$('typeSize');
   const paras=[...text.querySelectorAll('[data-line],figure,.proof,.program1937,.printerType')];
   const revealObserver=revealOnScroll(pane);
   const card=text.querySelector('.indexcard');
   const stopCard=card&&cardControl(card,card.querySelector('figcaption'),false,true);
   function setSize(big){
     text.classList.toggle('big',big);size.textContent=big?'A−':'A+';
     size.title=big?'Standard type':'Large type';size.setAttribute('aria-label',size.title);
   }
   function locate(){
     const top=dialog.querySelector('.tools').getBoundingClientRect().bottom+12;
     const p=paras.find(node=>node.getBoundingClientRect().bottom>top)||paras.at(-1);
     const rect=p.getBoundingClientRect();
     return pane.scrollTop<35?null:{i,edition:2,n:paras.indexOf(p),f:Math.max(-5,Math.min(.99,(top-rect.top)/rect.height))};
   }
   function restore(mark){
     if(!mark||mark.i!==i)return;
     // Pre-revision bookmarks use the same figures but fewer paragraphs.
     let n=mark.n;
     if(!mark.edition){
       if(i===12&&n>=7)n++;
       if(i===17&&n>=2)n+=4;
       if(i===18&&n>=9)n+=2;
     }
     if(!paras[n])return;
     const r=paras[n].getBoundingClientRect();
     pane.scrollTop+=r.top+r.height*mark.f-dialog.querySelector('.tools').offsetHeight-12;
   }
   function remember(){
     if(i!==lastRead()+1)return;
     records.bookmark=locate();persist();
   }
   let timeout;
   function flush(){clearTimeout(timeout);remember()}
   setSize(journalLarge());
   pane.focus({preventScroll:true});restore(records.bookmark);
   pane.onscroll=()=>{clearTimeout(timeout);timeout=setTimeout(remember,180)};
   window.addEventListener('pagehide',flush);
   removeListener=()=>{stopCard?.();revealObserver?.disconnect();window.removeEventListener('pagehide',flush);pane.onscroll=null;flush()};
   size.onclick=()=>{
     const mark=locate();setJournalLarge(!journalLarge());setSize(journalLarge());restore(mark)
   };
   $('wallContents').onclick=()=>contents(i);
   if(i)$('previously').onclick=()=>detail(chapters[i-1].title,'<p>'+chapters[i-1].recap+'</p>');
   for(const trigger of text.querySelectorAll('[data-plate]'))trigger.onclick=()=>inspect(entry,Number(trigger.dataset.plate));
   $('wallExit').onclick=leave;
   $('wallPrev').disabled=i===0;$('wallPrev').onclick=()=>show(i-1);
   $('wallNext').onclick=()=>{
     if(newPage){
       records.readThrough=i;delete records.bookmark;persist();
     }
     if(canAdvance)return show(i+1);
     if(newPage){
       if(i===order.length)returnToHall=()=>exhibition.watch(true);
       else returnToHall=roomFor(i)!==roomFor(i+1)?()=>finishChapter(i):()=>display(upcoming());
     }
     leave();
   };
   paperSound();
 }
 function finishChapter(i){
   const room=roomFor(i),next=roomForNext(i),destination=()=>roomView(room);
   destination();mount();returnToHall=destination;dialog.className='announcement';
   const heading=roomNames[room]+' restored';
   const messages={
     hall:'The Butterfly Conservatory is open. At each exhibit, solve both rows in any order to uncover a discovery.',
     garden:'All four exhibits are restored, and four species have returned. Natural History is now open.',
     natural:'All four exhibits are restored. Maritime Hall is now open.',
     marine:'All four exhibits are restored. The Archives are now open.'
   };
   dialog.innerHTML='<article class="invitation"><small>The Borrowed Wall　 ·　 Chapter '+(names.indexOf(room)+1)+'</small><h2 id="wallTitle">'+heading+'</h2><p>'+messages[room]+'</p><footer></footer></article>';
   const f=dialog.querySelector('footer');
   button(f,'Stay here',leave,'wallDone');
   const travel={garden:'wallGarden',natural:'wallNatural',marine:'wallMarine',archive:'wallArchive'};
   const visit=next==='garden'?'Enter conservatory':next==='archive'?'Enter the Archives':'Enter '+roomNames[next];
   button(f,visit,()=>{returnToHall=()=>roomView(next);leave()},travel[next],'primary').focus();
 }
 function roomForNext(i){return i<order.length?roomFor(i+1):null}
 return {mode,order,routes,total,roomOpen,groupFor,exhibitName,wingDrawer,galleryId,pieces,done,shelfOf,project,pending,nextBoard,drawerActions,gardenEnd,
   get active(){return active()},get dialogOpen(){return !!dialog},start,resume,signs,available,prior,purpose,read,unread,pairActions,album,restorations,discover,open};
})();
