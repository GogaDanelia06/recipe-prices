import { draft } from "./recipe";

export const main = [
  draft("main", {
    id: "chicken-rice-bowl", minutes: 35, servings: 2,
    name: ["ბრინჯის ბოული ქათმით", "Chicken rice bowl"],
    about: ["ქათამი, ბრინჯი, მუხუდო და ახალი ბოსტნეული ერთ თასში.", "Chicken, rice, chickpeas and fresh vegetables in one bowl."],
    ingredients: [["rice", 150], ["chicken", 250], ["chickpeas", 200], ["cucumber", 300], ["cherry-tomato", 250], ["egg", 2], ["basil", 20], ["lemon", 0.5], ["olive-oil", 15], ["salt", 3], ["pepper", 1], ["water", 300]],
    steps: [
      ["ბრინჯი გარეცხე, წყალი დაასხი და დახურულ ქვაბში დაბალ ცეცხლზე 15 წუთი ხარშე.", "Rinse the rice, add the water and cook covered over low heat for 15 minutes."],
      ["კვერცხი 9–10 წუთი მოხარშე, გააცივე, გაფცქვენი და შუაზე გაჭერი.", "Boil the eggs for 9–10 minutes, cool, peel and halve them."],
      ["ქათამს ზეთი, მარილი და პილპილი მოუსვი. თითოეული მხარე 6–7 წუთი შეწვი, სანამ შუაში ვარდისფერი აღარ იქნება და წვენი გამჭვირვალე გახდება.", "Rub the chicken with the oil, salt and pepper. Fry for 6–7 minutes on each side until there is no pink in the middle and the juices run clear."],
      ["მუხუდო გადაწურე და გაავლე. კიტრი და პომიდორი დაჭერი.", "Drain and rinse the chickpeas. Slice the cucumber and tomatoes."],
      ["თასში ჯერ ბრინჯი ჩადე, შემდეგ დანარჩენი. რეჰანი მოაყარე და ლიმონის წვენი მოასხი.", "Fill the bowls with rice first, then everything else. Finish with basil and lemon juice."],
    ],
  }),
  draft("main", {
    id: "lobio", minutes: 110, servings: 4,
    name: ["ლობიო ნიგვზით", "Lobio with walnuts"],
    about: ["ქოთნის ლობიოს სახლის ვარიანტი ქინძითა და ნიგვზით.", "Georgian bean stew with coriander and walnuts."],
    ingredients: [["red-beans", 400], ["onion", 200], ["walnuts", 60], ["garlic", 10], ["coriander", 30], ["khmeli-suneli", 4], ["vinegar", 15], ["sunflower-oil", 30], ["salt", 8], ["water", 2000]],
    steps: [
      ["ლობიო ღამით ცივ წყალში დაალბე. მეორე დღეს წყალი გადააქციე.", "Soak the beans overnight in cold water. Drain them the next day."],
      ["ახალი წყალი დაასხი, ძლიერად 10 წუთი ადუღე, შემდეგ დაბალ ცეცხლზე 80 წუთი ხარშე, სანამ სრულიად დარბილდება.", "Cover with fresh water, boil hard for 10 minutes, then simmer for 80 minutes until completely soft."],
      ["ხახვი ზეთში მოოქროსფრებამდე მოშუშე.", "Fry the onion in the oil until golden."],
      ["ლობიოს ნაწილი კოვზით დაჭყლიტე. დაუმატე ხახვი, დანაყილი ნიგოზი, ნიორი, სუნელი, ძმარი და მარილი.", "Crush some of the beans with a spoon. Add the onion, ground walnuts, garlic, spice, vinegar and salt."],
      ["5 წუთი ადუღე და ბოლოს ქინძი მოაყარე.", "Simmer for 5 minutes and finish with the coriander."],
    ],
  }),
  draft("main", {
    id: "ostri", minutes: 110, servings: 4,
    name: ["ოსტრი", "Ostri"],
    about: ["ცხარე საქონლის ხორცი პომიდვრის სოუსში.", "Spicy beef stew in tomato sauce."],
    ingredients: [["beef", 700], ["tomato", 400], ["onion", 300], ["bell-pepper", 150], ["tomato-paste", 40], ["garlic", 15], ["coriander", 20], ["paprika", 3], ["pepper", 2], ["sunflower-oil", 30], ["salt", 8], ["water", 400]],
    steps: [
      ["ხორცი ზოლებად დაჭერი და ცხელ ზეთში მოწვი, სანამ ფერს შეიცვლის.", "Cut the beef into strips and brown it in the hot oil."],
      ["ხახვი და წიწაკა დაუმატე და 7 წუთი მოშუშე.", "Add the onion and bell pepper and cook for 7 minutes."],
      ["დაუმატე პომიდორი, ტომატის პასტა, პაპრიკა, პილპილი, მარილი და წყალი.", "Add the tomatoes, tomato paste, paprika, pepper, salt and water."],
      ["დახურე და დაბალ ცეცხლზე 75–80 წუთი თუშე, სანამ ხორცი ადვილად დაიშლება.", "Cover and simmer for 75–80 minutes until the beef falls apart easily."],
      ["ნიორი და ქინძი დაუმატე და 5 წუთში გადმოდგი.", "Add the garlic and coriander and take off the heat after 5 minutes."],
    ],
  }),
  draft("main", {
    id: "buckwheat-mushrooms", minutes: 30, servings: 2,
    name: ["წიწიბურა სოკოთი", "Buckwheat with mushrooms"],
    about: ["მარტივი და იაფი ვახშამი ხუთიოდე ინგრედიენტით.", "A simple, cheap dinner from a handful of ingredients."],
    ingredients: [["buckwheat", 160], ["mushrooms", 300], ["onion", 100], ["butter", 20], ["parsley", 10], ["salt", 3], ["pepper", 1], ["water", 350]],
    steps: [
      ["წიწიბურა გარეცხე, წყალი და მარილის ნახევარი დაუმატე და დახურულ ქვაბში 15 წუთი ხარშე.", "Rinse the buckwheat, add the water and half the salt, and cook covered for 15 minutes."],
      ["ხახვი კარაქში მოშუშე. სოკო დაუმატე და მაღალ ცეცხლზე შეწვი, სანამ წვენი აორთქლდება.", "Soften the onion in the butter. Add the mushrooms and fry over high heat until their liquid is gone."],
      ["ყველაფერი შეურიე, დანარჩენი მარილი, პილპილი და ოხრახუში დაუმატე.", "Mix everything with the remaining salt, the pepper and the parsley."],
    ],
  }),
  draft("main", {
    id: "tomato-pasta", minutes: 25, servings: 2,
    name: ["მაკარონი პომიდვრის სოუსით", "Pasta with tomato sauce"],
    about: ["კლასიკური სოუსი დაკონსერვებული პომიდვრით, ნივრითა და რეჰანით.", "A classic sauce of canned tomatoes, garlic and basil."],
    ingredients: [["pasta", 200], ["canned-tomato", 400], ["garlic", 8], ["basil", 10], ["parmesan", 30], ["olive-oil", 25], ["salt", 4], ["water", 2000]],
    steps: [
      ["ნიორი ზეთში დაბალ ცეცხლზე 1 წუთი გააცხელე, რომ არ დაიწვას.", "Warm the garlic in the oil over low heat for 1 minute without letting it brown."],
      ["პომიდორი და ცოტა მარილი დაუმატე და 15 წუთი თუშე.", "Add the tomatoes and a little of the salt and simmer for 15 minutes."],
      ["მაკარონი დანარჩენ მარილიან წყალში შეფუთვაზე მითითებული დროით მოხარშე.", "Cook the pasta in the water with the remaining salt for the time on the pack."],
      ["მაკარონი სოუსში გადაიტანე, აურიე, რეჰანი და გახეხილი პარმეზანი მოაყარე.", "Toss the pasta in the sauce and top with the basil and grated parmesan."],
    ],
  }),
  draft("main", {
    id: "baked-trout", minutes: 50, servings: 2,
    name: ["კალმახი ღუმელში კარტოფილით", "Baked trout with potatoes"],
    about: ["მთლიანი კალმახი ლიმონით და შემწვარი კარტოფილით.", "Whole trout with lemon and roast potatoes."],
    ingredients: [["trout", 700, { eatenShare: 0.55 }], ["potato", 500], ["lemon", 1], ["garlic", 5], ["parsley", 10], ["olive-oil", 30], ["salt", 5], ["pepper", 1]],
    steps: [
      ["ღუმელი 200 გრადუსზე გააცხელე. კარტოფილი ნაჭრებად დაჭერი, ზეთის ნახევარი და მარილის ნახევარი მოუსვი და 25 წუთი გამოაცხვე.", "Heat the oven to 200°C. Cut the potatoes into wedges, toss with half the oil and half the salt, and roast for 25 minutes."],
      ["გასუფთავებულ თევზს დანარჩენი ზეთი, მარილი, პილპილი და ნიორი მოუსვი. შიგნით ლიმონი და ოხრახუში ჩაუდე.", "Rub the cleaned fish with the remaining oil and salt, the pepper and garlic. Put lemon and parsley inside."],
      ["თევზი კარტოფილს დაადე და 18–20 წუთი გამოაცხვე. მზადაა, როცა ხორცი გაუმჭვირვალეა და ჩანგლით ადვილად იშლება.", "Lay the fish on the potatoes and bake for 18–20 minutes. It is ready when the flesh is opaque and flakes easily with a fork."],
    ],
  }),
  draft("main", {
    id: "burger-fries", minutes: 45, servings: 2,
    name: ["ბურგერი ფრით", "Burger with fries"],
    about: ["სახლის ბურგერი ხრაშუნა კარტოფილით.", "A homemade burger with crispy fries."],
    ingredients: [["minced-beef", 300], ["burger-bun", 2], ["potato", 500], ["lettuce", 40], ["tomato", 100], ["onion", 40], ["mayonnaise", 40], ["ketchup", 40], ["sunflower-oil", 500, { eatenShare: 0.1 }], ["salt", 6], ["pepper", 1]],
    steps: [
      ["კარტოფილი ჩხირებად დაჭერი, ცივ წყალში 10 წუთი გააჩერე და კარგად გაამშრალე.", "Cut the potatoes into sticks, leave in cold water for 10 minutes and dry them well."],
      ["ზეთი ღრმა ქვაბში გააცხელე, ნახევარზე მეტად არ შეავსო. კარტოფილი ნაწილ-ნაწილ 6–8 წუთი შეწვი და მარილი მოაყარე. ცხელი ზეთი უყურადღებოდ არ დატოვო.", "Heat the oil in a deep pan, never more than half full. Fry the potatoes in batches for 6–8 minutes and salt them. Never leave hot oil unattended."],
      ["ფარშს მარილი და პილპილი დაუმატე და ორი კატლეტი გააკეთე. თითოეული მხარე 4–5 წუთი შეწვი, სანამ შუაში ვარდისფერი აღარ იქნება.", "Season the beef and shape two patties. Fry for 4–5 minutes on each side until there is no pink in the middle."],
      ["ფუნთუშები გააცხელე. ჩადე სალათი, კატლეტი, პომიდორი, ხახვი, მაიონეზი და კეტჩუპი.", "Warm the buns. Fill with lettuce, patty, tomato, onion, mayonnaise and ketchup."],
    ],
  }),
  draft("main", {
    id: "fried-chicken", minutes: 60, servings: 4,
    name: ["ხრაშუნა შემწვარი ქათამი", "Crispy fried chicken"],
    about: ["ქათმის ბარკალი ხრაშუნა ქერქით.", "Chicken legs in a crunchy crust."],
    ingredients: [["chicken-legs", 1200, { eatenShare: 0.7 }], ["milk", 200], ["egg", 2], ["flour", 200], ["garlic", 10], ["paprika", 5], ["pepper", 3], ["salt", 15], ["sunflower-oil", 1000, { eatenShare: 0.12 }]],
    steps: [
      ["ქათამს რძე, კვერცხი, ნიორი და მარილის ნახევარი შეურიე და მაცივარში სულ მცირე 30 წუთი შეინახე.", "Mix the chicken with the milk, eggs, garlic and half the salt. Chill for at least 30 minutes."],
      ["ფქვილს პაპრიკა, პილპილი და დანარჩენი მარილი შეურიე და ქათამი შიგ კარგად ამოავლე.", "Mix the flour with the paprika, pepper and remaining salt, and coat the chicken well."],
      ["ზეთი ღრმა ქვაბში 170 გრადუსამდე გააცხელე, ნახევარზე მეტად არ შეავსო. ცხელი ზეთი უყურადღებოდ არ დატოვო.", "Heat the oil to 170°C in a deep pan, never more than half full. Never leave hot oil unattended."],
      ["ქათამი ნაწილ-ნაწილ 14–16 წუთი შეწვი. მზადაა, როცა ძვალთან ხორცი ვარდისფერი აღარაა და წვენი გამჭვირვალეა.", "Fry the chicken in batches for 14–16 minutes. It is ready when the meat at the bone is no longer pink and the juices run clear."],
    ],
  }),
];
