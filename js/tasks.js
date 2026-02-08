// === COMPLETE TASK DATABASE ===
const DEFAULT_TASKS = [
  // KITCHEN
  { name: "Put away 3 clean dishes from the drying rack", category: "Kitchen", energy: "low", time: 3 },
  { name: "Wipe down one countertop", category: "Kitchen", energy: "low", time: 3 },
  { name: "Throw away any expired items from the fridge door", category: "Kitchen", energy: "low", time: 5 },
  { name: "Take out the kitchen trash", category: "Kitchen", energy: "low", time: 3 },
  { name: "Clean the microwave — wet paper towel, wipe, done", category: "Kitchen", energy: "low", time: 5 },
  { name: "Wipe down the outside of the fridge", category: "Kitchen", energy: "low", time: 5 },
  { name: "Wash up to 10 dishes", category: "Kitchen", energy: "medium", time: 10 },
  { name: "Load or unload the dishwasher", category: "Kitchen", energy: "medium", time: 10 },
  { name: "Wipe down all kitchen countertops", category: "Kitchen", energy: "medium", time: 10 },
  { name: "Clean the stovetop", category: "Kitchen", energy: "medium", time: 10 },
  { name: "Clean out one shelf of the fridge", category: "Kitchen", energy: "medium", time: 15 },
  { name: "Clean the sink and faucet", category: "Kitchen", energy: "medium", time: 10 },
  { name: "Sweep the kitchen floor", category: "Kitchen", energy: "medium", time: 10 },
  { name: "Wash all remaining dishes", category: "Kitchen", energy: "high", time: 20 },
  { name: "Clean the oven", category: "Kitchen", energy: "high", time: 25 },
  { name: "Mop the kitchen floor", category: "Kitchen", energy: "high", time: 20 },
  { name: "Clean out the entire fridge", category: "Kitchen", energy: "high", time: 30 },
  { name: "Wipe down all kitchen appliances", category: "Kitchen", energy: "high", time: 20 },

  // BATHROOM
  { name: "Wipe the bathroom mirror", category: "Bathroom", energy: "low", time: 3 },
  { name: "Empty the bathroom trash", category: "Bathroom", energy: "low", time: 2 },
  { name: "Replace hand towels with fresh ones", category: "Bathroom", energy: "low", time: 3 },
  { name: "Wipe down the bathroom sink", category: "Bathroom", energy: "low", time: 5 },
  { name: "Clean the toilet bowl — brush and flush, that's it", category: "Bathroom", energy: "medium", time: 5 },
  { name: "Wipe down the entire toilet (outside, seat, base)", category: "Bathroom", energy: "medium", time: 10 },
  { name: "Clean the bathroom sink and counter properly", category: "Bathroom", energy: "medium", time: 10 },
  { name: "Mop the bathroom floor", category: "Bathroom", energy: "medium", time: 10 },
  { name: "Scrub the bathtub or shower floor", category: "Bathroom", energy: "high", time: 20 },
  { name: "Clean bathroom tiles around the shower", category: "Bathroom", energy: "high", time: 20 },
  { name: "Clean the entire bathroom top to bottom", category: "Bathroom", energy: "high", time: 30 },

  // LAUNDRY
  { name: "Fold one small pile of laundry — up to 10 items", category: "Laundry", energy: "low", time: 10 },
  { name: "Sort dirty laundry into darks and lights", category: "Laundry", energy: "low", time: 5 },
  { name: "Put one folded pile away into the right drawers", category: "Laundry", energy: "low", time: 5 },
  { name: "Put a load of laundry in the washing machine", category: "Laundry", energy: "medium", time: 10 },
  { name: "Hang up or transfer laundry to the dryer", category: "Laundry", energy: "medium", time: 10 },
  { name: "Iron 5 items", category: "Laundry", energy: "medium", time: 15 },
  { name: "Fold and put away one full load of laundry", category: "Laundry", energy: "high", time: 25 },
  { name: "Wash, dry, fold, and put away one full load", category: "Laundry", energy: "high", time: 30 },

  // LIVING AREAS
  { name: "Fluff and straighten couch cushions and blankets", category: "Living Areas", energy: "low", time: 3 },
  { name: "Wipe down the TV screen", category: "Living Areas", energy: "low", time: 3 },
  { name: "Wipe down one windowsill", category: "Living Areas", energy: "low", time: 3 },
  { name: "Dust one shelf", category: "Living Areas", energy: "low", time: 5 },
  { name: "Gather cups, plates, or trash from the living room", category: "Living Areas", energy: "low", time: 5 },
  { name: "Vacuum one room", category: "Living Areas", energy: "medium", time: 10 },
  { name: "Dust all surfaces in one room", category: "Living Areas", energy: "medium", time: 15 },
  { name: "Wipe down all windowsills in one room", category: "Living Areas", energy: "medium", time: 10 },
  { name: "Organize one area of clutter — one table, one corner", category: "Living Areas", energy: "medium", time: 15 },
  { name: "Vacuum the entire living area", category: "Living Areas", energy: "high", time: 20 },
  { name: "Clean all windows in one room", category: "Living Areas", energy: "high", time: 25 },
  { name: "Move furniture and vacuum underneath", category: "Living Areas", energy: "high", time: 25 },

  // BEDROOM
  { name: "Make the bed — just pull up the duvet, done", category: "Bedroom", energy: "low", time: 3 },
  { name: "Tidy your bedside table", category: "Bedroom", energy: "low", time: 5 },
  { name: "Put 5 clothing items back where they belong", category: "Bedroom", energy: "low", time: 5 },
  { name: "Change the pillowcases", category: "Bedroom", energy: "low", time: 5 },
  { name: "Change the full bed sheets", category: "Bedroom", energy: "medium", time: 15 },
  { name: "Organize one drawer", category: "Bedroom", energy: "medium", time: 15 },
  { name: "Vacuum the bedroom floor", category: "Bedroom", energy: "medium", time: 10 },
  { name: "Organize one section of your closet", category: "Bedroom", energy: "high", time: 25 },
  { name: "Vacuum under the bed and around furniture", category: "Bedroom", energy: "high", time: 20 },

  // GENERAL
  { name: "Take out one bag of trash or recycling", category: "General", energy: "low", time: 3 },
  { name: "Replace one empty trash bag", category: "General", energy: "low", time: 2 },
  { name: "Water one plant", category: "General", energy: "low", time: 3 },
  { name: "Wipe down 3 light switches", category: "General", energy: "low", time: 3 },
  { name: "Wipe down 3 door handles", category: "General", energy: "low", time: 3 },
  { name: "Sweep one room", category: "General", energy: "medium", time: 10 },
  { name: "Mop one room of hard floor", category: "General", energy: "medium", time: 15 },
  { name: "Vacuum the stairs", category: "General", energy: "medium", time: 15 },
  { name: "Water all plants", category: "General", energy: "medium", time: 10 },
  { name: "Take out all trash and recycling", category: "General", energy: "medium", time: 10 },
  { name: "Dust one ceiling fan", category: "General", energy: "medium", time: 10 },
  { name: "Sort and organize the current mail pile", category: "General", energy: "medium", time: 15 },
  { name: "Clean baseboards in one room", category: "General", energy: "high", time: 20 },
  { name: "Mop all hard floors", category: "General", energy: "high", time: 25 },
  { name: "Clean all pet areas — litter box, bowls, bedding", category: "General", energy: "high", time: 25 },

  // CHAOS RECOVERY
  { name: "Collect all cups and dishes from one other room", category: "Chaos Recovery", energy: "low", time: 5 },
  { name: "Throw away 5 visible pieces of trash from one surface", category: "Chaos Recovery", energy: "low", time: 3 },
  { name: "Clear food wrappers and containers from one surface", category: "Chaos Recovery", energy: "low", time: 5 },
  { name: "Gather all empty bottles from one room into one spot", category: "Chaos Recovery", energy: "low", time: 5 },
  { name: "Open and sort 5 pieces of mail — keep or toss, that's it", category: "Chaos Recovery", energy: "low", time: 5 },
  { name: "Gather all scattered medications into one spot", category: "Chaos Recovery", energy: "low", time: 5 },
  { name: "Throw away one bag of obvious trash — don't sort, just toss", category: "Chaos Recovery", energy: "low", time: 5 },
  { name: "Plug in and charge one dead device", category: "Chaos Recovery", energy: "low", time: 2 },
  { name: "Put all shoes by the front door", category: "Chaos Recovery", energy: "low", time: 5 },
  { name: "Throw away dead flowers or old food delivery packaging", category: "Chaos Recovery", energy: "low", time: 3 },
  { name: "Wipe down one sticky or grimy surface", category: "Chaos Recovery", energy: "low", time: 5 },
  { name: "Collect all dirty laundry from the flat into one pile", category: "Chaos Recovery", energy: "medium", time: 10 },
  { name: "Clear off one chair or couch that became a storage unit", category: "Chaos Recovery", energy: "medium", time: 10 },
  { name: "Sort one doom pile — trash, keep, decide later", category: "Chaos Recovery", energy: "medium", time: 15 },
  { name: "Take all accumulated trash bags outside", category: "Chaos Recovery", energy: "medium", time: 10 },
  { name: "Cut down and flatten cardboard boxes for recycling", category: "Chaos Recovery", energy: "medium", time: 10 },
  { name: "Collect all empty bottles and prepare for return/pickup", category: "Chaos Recovery", energy: "medium", time: 10 },
  { name: "Open and sort the entire mail pile", category: "Chaos Recovery", energy: "medium", time: 15 },
  { name: "Clear expired food from one fridge shelf and one pantry shelf", category: "Chaos Recovery", energy: "medium", time: 15 },
  { name: "Clear off and wipe down one entire surface — desk, table, or counter", category: "Chaos Recovery", energy: "medium", time: 15 },
  { name: "Collect dishes from all rooms, wash or load them", category: "Chaos Recovery", energy: "high", time: 25 },
  { name: "Sort and bag up 2-3 doom piles", category: "Chaos Recovery", energy: "high", time: 25 },
  { name: "Gather and take out all trash from every room", category: "Chaos Recovery", energy: "high", time: 20 },
  { name: "Order groceries delivery and put away when it arrives", category: "Chaos Recovery", energy: "high", time: 30 },
  { name: "Prepare empty bottles for beverage delivery swap", category: "Chaos Recovery", energy: "high", time: 20 },
];

const CATEGORIES = ["Kitchen", "Bathroom", "Laundry", "Living Areas", "Bedroom", "General", "Chaos Recovery"];

const COMPLETION_MESSAGES = [
  "You just did that. Voluntarily. Who even ARE you right now?",
  "Done. Your home is 0.3% less chaotic. That's statistically significant.",
  "Look at you, being a functional adult. Stunning.",
  "Task complete. Serotonin still not found, but your space is cleaner.",
  "You did a thing. THE thing. That's more than most manage before noon.",
  "Holy shit, you actually did it. I'm not crying, you're crying.",
  "That task had it coming. Absolute takedown.",
  "Done. The entropy of the universe just slowed down slightly.",
  "You did that with ADHD. That's like running a marathon in flip-flops. Respect.",
  "Finished! Your brain said no and you did it anyway. Legendary.",
  "Another one bites the dust. Your house fears you now.",
  "Task annihilated. Dopamine may not show up, but clean surfaces will.",
  "Small? Sure. But entropy just lost a round. And you won.",
  "That wasn't nothing. That was something. And something > nothing. Always.",
  "Your past self left this mess. Your present self just handled it. Growth.",
  "One thing done. The rest can wait. Or not. You decide.",
  "Somewhere, a neurotypical just made a to-do list. You skipped that and went straight to doing. Superior move.",
  "Done. You're basically a domestic deity at this point.",
  "Executive function who? You just bypassed the whole system.",
  "Chaos: 9,412. You: 1. But that 1 was TODAY and it counts.",
];

const REROLL_QUIPS = [
  "Fair enough. Let's try again.",
  "Not feeling it? Same. Next.",
  "Your dice, your rules.",
  "PDA says no? PDA gets respected.",
  "Bold skip. I like it.",
  "That task can wait. It's not going anywhere.",
  "Next! This isn't a commitment ceremony.",
  "The task has been politely declined.",
  "Noted. Moving on. No feelings hurt.",
  "Your brain, your call. Always.",
];

const SUMMARY_MESSAGES = {
  1: {
    headline: "You did one thing.",
    message: "That's literally the name of the app. Mission accomplished. Contract fulfilled. Go rest.",
    closer: "One > zero. Always. Math doesn't lie."
  },
  2: {
    headline: "Two whole things.",
    message: "That's double what the app asked for. Overachiever energy, honestly.",
    closer: "Your space is better than it was. That's what matters."
  },
  3: {
    headline: "Three things done.",
    message: "Executive function tried to stop you and you just... didn't listen. Incredible behavior.",
    closer: "Three things your brain said were impossible. Look at them now."
  },
  4: {
    headline: "Four tasks conquered.",
    message: "At this point you're basically a household vigilante. The mess didn't stand a chance.",
    closer: "You showed up for yourself today. That's not small."
  },
  5: {
    headline: "FIVE things?!",
    message: "Nobody asked you to be an overachiever but here we are. Your home is actively grateful.",
    closer: "Seriously. Stop. Go sit down. You've earned it ten times over."
  },
  many: {
    headline: "things done today.",
    message: "What are you, a cleaning cryptid? This is unhinged productivity and I am HERE for it.",
    closer: "Okay legend, go rest now. You've terrified the dust bunnies enough for one day."
  }
};
