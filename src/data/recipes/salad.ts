import { draft } from "./recipe";

export const salad = [
  draft("salad", {
    id: "tomato-cucumber-walnut", minutes: 15, servings: 2,
    name: ["კიტრისა და პომიდვრის სალათი ნიგვზით", "Tomato and cucumber salad with walnuts"],
    about: ["ყოველდღიური ქართული სალათი ნიგვზის საკაზმით.", "The everyday Georgian salad with a walnut dressing."],
    ingredients: [["tomato", 300], ["cucumber", 300], ["walnuts", 50], ["onion", 50], ["garlic", 3], ["coriander", 10], ["basil", 10], ["vinegar", 10], ["salt", 3], ["water", 40]],
    steps: [
      ["ნიგოზი ნიორთან და მარილთან დანაყე. ძმარი და წყალი დაუმატე, სანამ სქელი საკაზმი გამოვა.", "Grind the walnuts with the garlic and salt. Add the vinegar and water to make a thick dressing."],
      ["პომიდორი, კიტრი და ხახვი დაჭერი.", "Slice the tomatoes, cucumber and onion."],
      ["ყველაფერი საკაზმთან შეურიე და მწვანილი მოაყარე.", "Toss with the dressing and scatter with the herbs."],
    ],
  }),
  draft("salad", {
    id: "greek-salad", minutes: 15, servings: 2,
    name: ["ბერძნული სალათი", "Greek salad"],
    about: ["ხრაშუნა ბოსტნეული ფეტითა და ზეთისხილით.", "Crunchy vegetables with feta and olives."],
    ingredients: [["tomato", 300], ["cucumber", 200], ["bell-pepper", 100], ["onion", 40], ["feta", 100], ["olives", 50], ["lemon", 0.5], ["olive-oil", 30], ["pepper", 1]],
    steps: [
      ["პომიდორი, კიტრი და წიწაკა მსხვილად დაჭერი, ხახვი კი თხლად.", "Cut the tomatoes, cucumber and pepper into chunks and the onion into thin slices."],
      ["ზეთისხილი დაუმატე და ზეთი და ლიმონის წვენი მოასხი.", "Add the olives, the oil and the lemon juice."],
      ["ფეტა ზემოდან დაადე და პილპილი მოაყარე. მარილი საჭირო არ არის, ყველი თავადაა მარილიანი.", "Top with the feta and pepper. No salt is needed, the cheese is salty enough."],
    ],
  }),
  draft("salad", {
    id: "tuna-bean-salad", minutes: 10, servings: 2,
    name: ["თინუსისა და ლობიოს სალათი", "Tuna and bean salad"],
    about: ["ცილით მდიდარი სალათი კონსერვებისგან, გაზქურის გარეშე.", "A protein-rich salad from cans, with no cooking."],
    ingredients: [["tuna", 140], ["white-beans", 240], ["tomato", 150], ["onion", 40], ["parsley", 15], ["lemon", 0.5], ["olive-oil", 20], ["salt", 1], ["pepper", 1]],
    steps: [
      ["თინუსი და ლობიო გადაწურე. ლობიო წყალს გაავლე.", "Drain the tuna and beans. Rinse the beans."],
      ["პომიდორი კუბებად დაჭერი, ხახვი და ოხრახუში კი წვრილად.", "Dice the tomatoes and finely chop the onion and parsley."],
      ["ყველაფერი ზეთთან, ლიმონის წვენთან, მარილთან და პილპილთან ფრთხილად შეურიე.", "Gently mix everything with the oil, lemon juice, salt and pepper."],
    ],
  }),
  draft("salad", {
    id: "chicken-caesar", minutes: 30, servings: 2,
    name: ["ცეზარი ქათმით", "Chicken Caesar"],
    about: ["ხრაშუნა სალათი ქათმით, პარმეზანითა და სახლის საკაზმით.", "Crisp lettuce with chicken, parmesan and a homemade dressing."],
    ingredients: [["chicken", 250], ["lettuce", 200], ["bread", 80], ["parmesan", 30], ["mayonnaise", 40], ["yogurt", 40], ["mustard", 5], ["garlic", 3], ["lemon", 0.5], ["olive-oil", 15], ["salt", 2], ["pepper", 1]],
    steps: [
      ["პური კუბებად დაჭერი, ზეთის ნახევარი მოასხი და 180 გრადუსზე 10 წუთი გაახრაშუნე.", "Cube the bread, toss with half the oil and toast at 180°C for 10 minutes."],
      ["ქათამს მარილი და პილპილი მოაყარე და დანარჩენ ზეთში თითოეული მხარე 6–7 წუთი შეწვი, სანამ შუაში ვარდისფერი აღარ იქნება.", "Season the chicken and fry in the remaining oil for 6–7 minutes on each side until there is no pink in the middle."],
      ["მაიონეზი, მაწონი, მდოგვი, ნიორი და ლიმონის წვენი შეურიე.", "Mix the mayonnaise, matsoni, mustard, garlic and lemon juice."],
      ["სალათი საკაზმთან შეურიე, დაჭრილი ქათამი, პური და პარმეზანი მოაყარე.", "Toss the lettuce with the dressing and top with sliced chicken, croutons and parmesan."],
    ],
  }),
  draft("salad", {
    id: "beetroot-walnut-salad", minutes: 60, servings: 4,
    name: ["ჭარხლის სალათი ნიგვზით", "Beetroot and walnut salad"],
    about: ["მოხარშული ჭარხალი ნიგვზითა და ნივრით.", "Boiled beetroot with walnuts and garlic."],
    ingredients: [["beetroot", 600], ["walnuts", 60], ["garlic", 5], ["coriander", 20], ["vinegar", 15], ["salt", 4]],
    steps: [
      ["ჭარხალი კანიანად 45–50 წუთი მოხარშე, გააცივე და გაფცქვენი.", "Boil the beetroot in its skin for 45–50 minutes, cool and peel."],
      ["მსხვილ სახეხზე გახეხე.", "Grate it coarsely."],
      ["დანაყილი ნიგოზი, ნიორი, ქინძი, ძმარი და მარილი შეურიე.", "Mix in the ground walnuts, garlic, coriander, vinegar and salt."],
    ],
  }),
  draft("salad", {
    id: "cabbage-carrot-salad", minutes: 15, servings: 4,
    name: ["კომბოსტოსა და სტაფილოს სალათი", "Cabbage and carrot salad"],
    about: ["ძალიან იაფი და ხრაშუნა სალათი.", "A very cheap, crunchy salad."],
    ingredients: [["cabbage", 500], ["carrot", 200], ["dill", 15], ["vinegar", 20], ["sunflower-oil", 30], ["salt", 5], ["sugar", 5]],
    steps: [
      ["კომბოსტო თხლად დაჭერი, მარილი მოაყარე და ხელით მოსრისე.", "Shred the cabbage finely, sprinkle with the salt and rub with your hands."],
      ["სტაფილო გახეხე და კამასთან ერთად დაუმატე.", "Grate the carrot and add it with the dill."],
      ["ძმარი, ზეთი და შაქარი შეურიე და 10 წუთი გააჩერე.", "Mix in the vinegar, oil and sugar and leave for 10 minutes."],
    ],
  }),
  draft("salad", {
    id: "olivier-salad", minutes: 50, servings: 6,
    name: ["ოლივიე", "Olivier salad"],
    about: ["საახალწლო სალათი კარტოფილით, ბარდითა და ქათმით.", "The New Year salad with potato, peas and chicken."],
    ingredients: [["potato", 500], ["carrot", 200], ["egg", 4], ["chicken", 250], ["green-peas", 240], ["cucumber", 200], ["mayonnaise", 150], ["salt", 5]],
    steps: [
      ["კარტოფილი და სტაფილო კანიანად 25 წუთი მოხარშე. კვერცხი ცალკე 10 წუთი ხარშე.", "Boil the potatoes and carrots in their skins for 25 minutes. Boil the eggs separately for 10 minutes."],
      ["ქათამი 20 წუთი მოხარშე, სანამ შუაში ვარდისფერი აღარ იქნება.", "Boil the chicken for 20 minutes until there is no pink in the middle."],
      ["ყველაფერი გააცივე და პატარა კუბებად დაჭერი.", "Cool everything and cut into small cubes."],
      ["გაწურული ბარდა, მაიონეზი და მარილი შეურიე და მაცივარში 30 წუთით შედგი.", "Mix with the drained peas, mayonnaise and salt and chill for 30 minutes."],
    ],
  }),
  draft("salad", {
    id: "tuna-corn-salad", minutes: 15, servings: 2,
    name: ["თინუსისა და სიმინდის სალათი", "Tuna and corn salad"],
    about: ["სწრაფი სალათი გაზის გარეშე.", "A quick salad with no cooking."],
    ingredients: [["tuna", 140], ["corn", 200], ["cucumber", 200], ["lettuce", 100], ["lemon", 0.5], ["olive-oil", 15], ["salt", 2]],
    steps: [
      ["თინუსი და სიმინდი გადაწურე.", "Drain the tuna and corn."],
      ["კიტრი დაჭერი და სალათის ფურცელი დახიე.", "Slice the cucumber and tear the lettuce."],
      ["ყველაფერი აურიე, ლიმონის წვენი, ზეთი და მარილი მოასხი.", "Toss everything with the lemon juice, oil and salt."],
    ],
  }),
];
