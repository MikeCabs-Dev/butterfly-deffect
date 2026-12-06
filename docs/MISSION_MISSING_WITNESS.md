# The Missing Witness: mission outline (draft for approval)

_Prototype 0.4, task 2. Written 2026-12-06. Status: **approved by the owner on 2026-12-06, with the default answers to all the questions in section 8.** Nothing below is built yet, apart from the parts marked "(already in the game)"._

This document says what happens in the mission's first chapter: who the people are, where things happen, what each choice leads to, and where the chapter stops. Prototype 0.4 builds exactly this, no more. The dialogue lines here are drafts; they'll be polished when each scene is built.

---

## 1. The chapter in one paragraph

Autumn 1888. You arrive in a Whitechapel street as a stranger. A resident tells you that a man has been asking about people who disappeared. At the East London Gazette you find the mark of **THE LEGACY** and learn the man's name: **Edmund Hale**. The clerk, **Thomas Pike**, knows where Hale is, and how you answer him decides how the evening goes:

- **If you're honest,** Pike sends you to Hale's lodging house, and Hale, cautious but relieved, tells you about the girl he's trying to protect.
- **If you lie,** Pike sends you to the Red Lion pub and quietly warns Hale. By the time you reach the lodging house, Hale has fled. You still find what you need in his room, but Hale now thinks you're working for the people he's hiding from.

Either way, the chapter ends with the same discovery: the missing witness is **Ada Finch**, a 15-year-old match girl, and she's hiding somewhere in Whitechapel. That's where the next chapter (a later prototype) begins.

---

## 2. Who's who

| Person | Role | In the game since |
|---|---|---|
| **The player** | A stranger in Whitechapel. In the full game, a Chronos agent sent to investigate an "anomaly". In this chapter that isn't said, it's just hinted that you don't quite belong. | (already in the game) |
| **Local resident** | Tells you about the man asking questions. | (already in the game) |
| **J. Whitcombe** | Editor of the Gazette. Never seen; you only read his note. He's frightened and has locked Hale's letters away. | (already in the game) |
| **Thomas Pike** | The Gazette's clerk. Loyal to Hale, suspicious of strangers. **He's why lying costs you:** he protects Hale. | (already in the game) |
| **Edmund Hale** | A former police sergeant, now working alone. He's investigating people who vanished after seeing something they shouldn't have, and believes THE LEGACY is behind it. Tired, sharp, and hard to win over. | 0.4, task 4 |
| **Mrs. Dorcas Pell** | Landlady of the lodging house. Talkative, nosy, fond of Hale. | 0.4, task 4 |
| **Sam Oakley** | Barman at the Red Lion. Knows everyone's business, and sells it for the price of a drink. | 0.4, task 5 |
| **Two drinkers** | Ambient people at the Red Lion, with one line each. | 0.4, task 5 |
| **Ada Finch** | The missing witness. Mentioned only, never seen in this chapter. A match girl who saw a meeting she shouldn't have, in a room with the circle-and-line mark. | Mentioned in 0.4 |
| **Street people (3–4)** | A costermonger (fruit seller), a constable on his rounds, **Nell, a match girl and Ada's friend**, and an old sailor. One line each. Nell has an optional clue. | 0.4, task 6 |

**Hint for later chapters:** Hale's papers mention a well-dressed man who "looked no older in '88 than he did in '71". That's a first trace of **The Observer** from the brief. It's just a line, but it links this mission to the wider story.

---

## 3. Places

All on the existing street, with no new streets:

| Place | Where | Inside |
|---|---|---|
| **East London Gazette** | East side, near the north end. | Already built: the office, the editor's note, Pike. |
| **Lodging house** | **West side, opposite the Gazette** ("across the road", as Pike says). | A hallway with Mrs. Pell, and **Hale's room upstairs**. That's a second small room you reach through a "GO UPSTAIRS" door (no real stairs). |
| **The Red Lion** | West side, further south. | One room: bar counter, a few tables, the barman and 2 drinkers. |

The three buildings get simple painted signs so they're easy to tell apart (task 6).

---

## 4. How the chapter plays

Steps 1–4 are already in the game. Each step lists the objective shown at the top of the screen.

1. **"Ask the locals what has been happening on this street."** The resident tells you about the man. *(already in the game)*
2. **"Look around the newspaper office."** You examine the brass plaque. *(already in the game)*
3. **"Find out what the symbol on the plaque means."** You read the editor's note inside: THE LEGACY, and Hale. *(already in the game)*
4. **"Find out where Mr. Hale is."** You talk to Pike and choose to be honest or to lie. *(already in the game)*

### 4a. Honest path

5. **"Look for Mr. Hale at the lodging house across the street."** *(objective already in the game)*
   - Mrs. Pell stops you in the hallway: *"Mr. Pike's boy ran over. Said a straight-talking sort might come asking. Go on up, but knock first. He keeps a poker by the door."*
6. **"Talk to Mr. Hale."** In his room, Hale is wary but listens.
   - *"Pike trusts you, so I'll give you five minutes."*
   - He explains that people who see a certain meeting room disappear, and that the last of them is Ada Finch, a match girl. She saw men around a table under the circle-and-line mark, ran, and hasn't been seen since. He thinks she's alive and hiding.
   - **Small extra choice: tell Hale what you found?**
     - **Share the editor's note:** he learns Whitcombe is scared and has his letters. He trusts you more and gives you a clue to where Ada might hide: *"She talked of a place the river men use."* This is a lead for the next chapter.
     - **Keep it to yourself:** he gives you less, but you keep your cards close. This is just a different tone, with no penalty.
7. **End of the chapter:** Hale asks you to meet him tomorrow evening. Objective: **"Find Ada Finch before THE LEGACY does."**

### 4b. Lie path

5. **"Look for Mr. Hale at the Red Lion public house."** *(objective already in the game)*
   - The barman, Sam Oakley: *"Hale? Gone. Pike's boy came running an hour ago. Said some 'reporter from The Star' was sniffing about. Hale drank up and left without a word."*
   - **Clue:** *Pike warned Hale about you. Hale left the Red Lion in a hurry.*
   - Oakley adds, for a drink (no money system, just a line): *"He lodges with Mrs. Pell, across from the Gazette. If he's still there."*
6. **"Look for Mr. Hale at the lodging house."** Mrs. Pell is cold.
   - *"He's gone. Paid till Sunday, packed in ten minutes and out the back. Said a 'reporter' might come. I suppose that's you."*
   - She lets you look at the empty room, or you can tell her the truth now (see "Can you recover?" below).
7. **"Search Hale's room."** Hale has left in a hurry. You examine a torn letter in the grate:
   - It names **Ada Finch**, "the girl who saw them at their table", and says she's hiding.
   - It mentions the man "no older in '88 than in '71" (the Observer hint).
   - **Clue:** the same key fact as the honest path (Ada Finch is the missing witness and is in hiding), but without Hale's lead about the river.
8. **End of the chapter:** objective **"Find Ada Finch before THE LEGACY does."** The journal records that Hale now believes you're one of *them*.

### Can you recover from the lie?

**Partly.** On the lie path, if you tell Mrs. Pell the truth (a choice in her conversation), she softens and lets slip that Hale *"always goes to the river when he's frightened"*. That gives you the river lead after all. Hale himself is still gone and still distrusts you. The lie costs you an ally, not the story.

### Optional: Nell, the match girl (both paths)

Nell is in the street. If you talk to her **after you've heard Ada's name**, she says Ada hasn't been home in four nights, and that Ada once said "the men with the ring paid her foreman". That's an optional clue, a small reward for coming back and talking to people again. If you talk to her before, she just complains about the factory.

---

## 5. Clues and objectives

| # | Clue (journal wording, draft) | Path |
|---|---|---|
| 1 | A stranger asking about the disappeared was seen near the newspaper office. | both (already) |
| 2 | A circle crossed by a small line, on the Gazette's brass plaque. | both (already) |
| 3 | The mark is the sign of THE LEGACY. A man called Hale is looking into them. | both (already) |
| 4 | Pike: Hale lodges at the lodging house. **or** Pike didn't believe you and sent you to the Red Lion. | depends (already) |
| 5 | Pike warned Hale about you, and Hale fled the Red Lion. | lie |
| 6 | The missing witness is **Ada Finch**, a match girl who saw THE LEGACY at a meeting. She's hiding. | both (from Hale, or from his letter) |
| 7 | Ada may be hiding "where the river men go". | honest + shared the note, **or** lie + told Mrs. Pell the truth |
| 8 | Ada hasn't been home in four nights. "The men with the ring" paid her foreman. | optional (Nell) |

**Decisions in the journal:** the Pike choice (already), sharing or keeping the note with Hale, and telling Mrs. Pell the truth.

**What's saved:** everything above, through the existing save system. One extra saved fact, **Hale: ally or wary**, is the first entry for the brief's "living timeline", for later chapters to use.

---

## 6. Where the chapter stops

After the final objective ("Find Ada Finch before THE LEGACY does"), a short closing card appears: **"END OF CHAPTER ONE: THE STORY CONTINUES."** You can keep walking around and talking to people. Finding Ada is the next chapter, in a later prototype.

---

## 7. A note on real history

- **The real murders:** autumn 1888 is the time of the real Whitechapel murders. This chapter **does not use them, the real victims or the real suspects.** At most, people are uneasy and a constable is on his rounds. That's for respect, and because the brief says fiction must not be presented as fact.
- **Real background:** the match girls' strike at the Bryant & May factory (July 1888) is real. Ada and Nell are **fictional** girls from that world.
- **Fictional:** THE LEGACY, Hale, Pike, Whitcombe, Mrs. Pell, Oakley and the Gazette are all fictional.

---

## 8. Questions for you (answer any; the defaults are used otherwise)

1. **Is the lie path "worse but recoverable" (as above), or should it be "just different"?** Default: as written.
2. **Hale as a former police sergeant:** OK, or would you prefer him to be something else (a doctor, a journalist, a private detective)? Default: ex-sergeant.
3. **Ada Finch, a 15-year-old match girl:** OK? Default: yes.
4. **The Observer hint in Hale's papers:** keep it, or save it for later? Default: keep it (one line).
5. **The small second choice with Hale** (share the note or not): keep it, or keep 0.4 to one choice only? Default: keep it.
