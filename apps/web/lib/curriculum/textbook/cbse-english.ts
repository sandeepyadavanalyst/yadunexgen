import { type Bank, short, tx } from "../build";

const T = "Thinking about the Text";

/** NCERT English Std 10 textbook questions (First Flight, Footprints without Feet). */
export const TB_CBSE_ENGLISH: Record<string, Bank> = {
  "cbse-10-english": {
    "A Letter to God": [tx(short("Who did Lencho have complete faith in? Which sentences in the story tell you this?", ["He had complete faith in God.", "\"…the eyes of God… see everything, even what is deep in one's conscience.\"", "He wrote a letter to God asking for a hundred pesos."], "basic"), T)],
    "Nelson Mandela: Long Walk to Freedom": [tx(short("What does courage mean to Mandela?", ["Not the absence of fear but the triumph over it.", "A brave man is not one who does not feel afraid but one who conquers that fear."], "basic"), T)],
    "Two Stories about Flying": [tx(short("Why was the young seagull afraid to fly?", ["He thought his wings would not support him.", "The vast sea below frightened him."], "basic"), T)],
    "From the Diary of Anne Frank": [tx(short("Why does Anne want to keep a diary?", ["She had no true friend to confide in.", "She felt paper had more patience than people."], "basic"), T)],
    "Glimpses of India": [tx(short("What are the elders in Goa nostalgic about?", ["The good old Portuguese days.", "Their famous loaves of bread and the bakers (paders)."], "basic"), T)],
    "Mijbil the Otter": [tx(short("Why was Maxwell's journey to England with Mijbil difficult?", ["Airlines did not allow pets; Mijbil had to be boxed.", "Mij tore out of the box and created chaos on the plane."], "basic"), T)],
    "Madam Rides the Bus": [tx(short("How did Valli save money for the bus ride?", ["She resisted buying sweets, toys and balloons.", "She saved every coin until she had sixty paise."], "basic"), T)],
    "The Sermon at Benares": [tx(short("What lesson did Kisa Gotami learn from the Buddha?", ["Death is common to all; no house is free of it.", "Grief must be overcome; selfish grief is useless."], "basic"), T)],
    "The Proposal": [tx(short("What did Chubukov at first suspect Lomov had come for? Was he sincere?", ["He thought Lomov had come to borrow money.", "No — he decided not to lend; later he welcomed the proposal eagerly."], "basic"), T)],
    "A Triumph of Surgery": [tx(short("Why was Mrs Pumphrey worried about Tricki?", ["Tricki had become fat, listless and refused food.", "He was overfed with sweets and got no exercise."], "basic"), T)],
    "The Thief's Story": [tx(short("Why did Hari Singh return to Anil?", ["He felt Anil would be hurt by the betrayal of trust, not the loss of money.", "He also wanted to learn to read and write and become a respectable man."], "basic"), T)],
    "The Midnight Visitor": [tx(short("How did Ausable get rid of Max?", ["He invented a story about a balcony under the window.", "Max jumped out of the window and fell to the ground."], "basic"), T)],
    "A Question of Trust": [tx(short("Who was the lady in red and how did she trick Horace Danby?", ["She was another thief pretending to be the owner.", "She made Horace open the safe and took the jewels; he was arrested."], "basic"), T)],
    "Footprints without Feet": [tx(short("How did Griffin become invisible?", ["He was a brilliant scientist who swallowed rare drugs.", "His body became transparent as glass, though solid."], "basic"), T)],
    "The Making of a Scientist": [tx(short("How did a book written by his mother help Richard Ebright?", ["'The Travels of Monarch X' got him interested in tracking monarch butterflies.", "It led him into scientific research."], "basic"), T)],
    "The Necklace": [tx(short("What was the cause of Matilda's ruin? How could she have avoided it?", ["Her pride and wish to appear rich — she lost a borrowed necklace.", "She could have told her friend the truth; it was fake."], "basic"), T)],
    "Bholi": [tx(short("Why did Bholi refuse to marry Bishamber?", ["He demanded dowry and mocked her pock-marked face.", "Education had given her confidence and self-respect."], "basic"), T)],
  },
};
