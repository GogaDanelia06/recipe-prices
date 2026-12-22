import { draft } from "./recipe";

export const snack = [
  draft("snack", {
    id: "imeretian-khachapuri", minutes: 110, servings: 4,
    name: ["იმერული ხაჭაპური", "Imeretian khachapuri"],
    about: ["მრგვალი ხაჭაპური ყველის უხვი შიგთავსით.", "Round bread with a generous cheese filling."],
    ingredients: [["flour", 350], ["imeretian-cheese", 450], ["milk", 100], ["water", 120], ["yeast", 5], ["egg", 1], ["butter", 20], ["sunflower-oil", 20], ["sugar", 5], ["salt", 4]],
    steps: [
      ["თბილ რძესა და წყალში საფუარი და შაქარი გახსენი. ფქვილი, ზეთი და მარილი დაუმატე და რბილი ცომი მოზილე.", "Dissolve the yeast and sugar in the warm milk and water. Add the flour, oil and salt and knead a soft dough."],
      ["დააფარე და თბილ ადგილას 1 საათი გააჩერე, სანამ გაორმაგდება.", "Cover and leave somewhere warm for 1 hour until doubled."],
      ["ყველი გახეხე და კვერცხს შეურიე.", "Grate the cheese and mix with the egg."],
      ["ცომი ორად გაყავი, გააბრტყელე, შუაში ყველი ჩადე, კიდეები მოკეცე და ისევ გააბრტყელე.", "Divide the dough in two, flatten, put the cheese in the middle, gather the edges and flatten again."],
      ["მშრალ ტაფაზე, თავდახურული, თითოეული მხარე 6–7 წუთი აცხვე. ცხელს კარაქი წაუსვი.", "Cook in a dry covered pan for 6–7 minutes on each side. Brush with butter while hot."],
    ],
  }),
  draft("snack", {
    id: "badrijani", minutes: 40, servings: 4,
    name: ["ბადრიჯანი ნიგვზით", "Badrijani with walnuts"],
    about: ["შემწვარი ბადრიჯნის რულეტები ნიგვზის შიგთავსით.", "Fried aubergine rolls filled with walnut paste."],
    ingredients: [["eggplant", 600], ["walnuts", 150], ["garlic", 10], ["coriander", 15], ["khmeli-suneli", 3], ["vinegar", 15], ["sunflower-oil", 60], ["salt", 5], ["water", 100]],
    steps: [
      ["ბადრიჯანი სიგრძეზე თხლად დაჭერი, მარილის ნახევარი მოაყარე, 15 წუთი გააჩერე და გაამშრალე.", "Slice the aubergines lengthways, sprinkle with half the salt, leave for 15 minutes and pat dry."],
      ["ზეთში თითოეული მხარე 3 წუთი შეწვი და ქაღალდზე გადაიღე.", "Fry in the oil for 3 minutes on each side and drain on paper."],
      ["დანაყილ ნიგოზს ნიორი, სუნელი, ძმარი, ქინძი, დანარჩენი მარილი და წყალი შეურიე.", "Mix the ground walnuts with the garlic, spice, vinegar, coriander, remaining salt and water."],
      ["ბადრიჯანს ნიგვზის მასა წაუსვი და დაახვიე.", "Spread the walnut paste on the aubergine and roll up."],
    ],
  }),
  draft("snack", {
    id: "spinach-pkhali", minutes: 30, servings: 4,
    name: ["ისპანახის ფხალი", "Spinach pkhali"],
    about: ["ცივი წასახემსებელი ისპანახითა და ნიგვზით.", "A cold starter of spinach and walnuts."],
    ingredients: [["spinach", 500], ["walnuts", 100], ["onion", 50], ["garlic", 8], ["coriander", 20], ["khmeli-suneli", 3], ["vinegar", 10], ["salt", 4], ["water", 1000]],
    steps: [
      ["ისპანახი მდუღარე წყალში 2 წუთი მოხარშე, გააცივე და კარგად გაწურე.", "Boil the spinach in the water for 2 minutes, cool and squeeze out well."],
      ["ნიგოზი, ნიორი, ქინძი და სუნელი ერთად დანაყე.", "Grind the walnuts, garlic, coriander and spice together."],
      ["ისპანახი და ხახვი წვრილად დაჭერი, ნიგვზის მასას, ძმარსა და მარილს შეურიე.", "Finely chop the spinach and onion and mix with the walnut paste, vinegar and salt."],
      ["ბურთულები გააკეთე და მაცივარში 1 საათი გააჩერე, თუ დრო გაქვს.", "Shape into balls and chill for 1 hour if you have time."],
    ],
  }),
  draft("snack", {
    id: "hummus", minutes: 10, servings: 4,
    name: ["ჰუმუსი", "Hummus"],
    about: ["მუხუდოს კრემი თახინითა და ლიმონით.", "Chickpea dip with tahini and lemon."],
    ingredients: [["chickpeas", 400], ["tahini", 60], ["lemon", 1], ["garlic", 5], ["cumin", 2], ["olive-oil", 30], ["salt", 2], ["water", 40], ["bread", 200, { optional: true }]],
    steps: [
      ["მუხუდო გადაწურე და წყალს გაავლე.", "Drain and rinse the chickpeas."],
      ["თახინი, ლიმონის წვენი, ნიორი, ძირა, მარილი და ცივი წყალი ბლენდერში ათქვიფე.", "Blend the tahini, lemon juice, garlic, cumin, salt and cold water."],
      ["მუხუდო დაუმატე და 3–4 წუთი აათქვიფე, სანამ ნაზი გახდება. ზეთი მოასხი და სურვილისამებრ პურთან მიირთვი.", "Add the chickpeas and blend for 3–4 minutes until smooth. Drizzle with the oil and serve with bread if you like."],
    ],
  }),
  draft("snack", {
    id: "hot-dog", minutes: 15, servings: 2,
    name: ["ჰოთ-დოგი", "Hot dog"],
    about: ["სწრაფი ჰოთ-დოგი შემწვარი ხახვით.", "A quick hot dog with fried onions."],
    ingredients: [["hot-dog-bun", 2], ["sausage", 200], ["onion", 60], ["ketchup", 30], ["mayonnaise", 30], ["mustard", 15], ["sunflower-oil", 10]],
    steps: [
      ["თხლად დაჭრილი ხახვი ზეთში ხრაშუნამდე შეწვი.", "Fry the thinly sliced onion in the oil until crisp."],
      ["სოსისი 5 წუთი მოხარშე ან შეწვი, სანამ შუამდე გაცხელდება.", "Boil or fry the sausages for 5 minutes until hot all the way through."],
      ["ფუნთუშა გააცხელე, სოსისი ჩადე, ხახვი და სოუსები დაუმატე.", "Warm the buns, add the sausages, onions and sauces."],
    ],
  }),
  draft("snack", {
    id: "homemade-fries", minutes: 35, servings: 2,
    name: ["კარტოფილი ფრი", "Homemade fries"],
    about: ["ორჯერ შემწვარი კარტოფილი: გარედან ხრაშუნა, შიგნით რბილი.", "Twice-fried potatoes, crisp outside and soft inside."],
    ingredients: [["potato", 600], ["sunflower-oil", 750, { eatenShare: 0.08 }], ["salt", 5], ["ketchup", 40], ["mayonnaise", 40]],
    steps: [
      ["კარტოფილი ჩხირებად დაჭერი, ცივ წყალში 10 წუთი გააჩერე და კარგად გაამშრალე.", "Cut the potatoes into sticks, leave in cold water for 10 minutes and dry them well."],
      ["ზეთი ღრმა ქვაბში 150 გრადუსამდე გააცხელე, ნახევარზე მეტად არ შეავსო. კარტოფილი 5 წუთი შეწვი და ამოიღე. ცხელი ზეთი უყურადღებოდ არ დატოვო.", "Heat the oil to 150°C in a deep pan, never more than half full. Fry the potatoes for 5 minutes and lift out. Never leave hot oil unattended."],
      ["ზეთი 180 გრადუსამდე გააცხელე და კიდევ 2–3 წუთი შეწვი, სანამ მოოქროსფრდება.", "Heat the oil to 180°C and fry for another 2–3 minutes until golden."],
      ["მარილი მოაყარე და კეტჩუპთან და მაიონეზთან ერთად მიირთვი.", "Salt and serve with the ketchup and mayonnaise."],
    ],
  }),
  draft("snack", {
    id: "mchadi-sulguni", minutes: 30, servings: 4,
    name: ["მჭადი სულგუნით", "Mchadi with sulguni"],
    about: ["სიმინდის მჭადი ყველთან ერთად.", "Georgian corn bread with cheese."],
    ingredients: [["corn-flour", 400], ["sulguni", 200], ["sunflower-oil", 40], ["salt", 5], ["water", 400]],
    steps: [
      ["ფქვილს მარილი შეურიე, თბილი წყალი ნელ-ნელა დაუმატე და რბილი ცომი მოზილე.", "Mix the flour with the salt, slowly add warm water and knead into a soft dough."],
      ["სველი ხელით ბრტყელი მჭადები გააკეთე.", "With wet hands, shape into flat cakes."],
      ["ზეთში საშუალო ცეცხლზე თითოეული მხარე 6–7 წუთი აცხვე, სანამ მოოქროსფრდება.", "Fry in the oil over medium heat for 6–7 minutes on each side until golden."],
      ["ცხელი მჭადი დაჭრილ სულგუნთან ერთად მიირთვი.", "Serve hot with the sliced sulguni."],
    ],
  }),
  draft("snack", {
    id: "lobiani", minutes: 150, servings: 6,
    name: ["ლობიანი", "Lobiani"],
    about: ["ლობიოს შიგთავსიანი ქართული ღვეზელი.", "Georgian bread filled with beans."],
    ingredients: [["flour", 500], ["red-beans", 300], ["yeast", 7], ["butter", 60], ["onion", 150], ["sunflower-oil", 30], ["salt", 10], ["pepper", 2], ["water", 1800]],
    steps: [
      ["ლობიო ღამით დაალბე. მეორე დღეს ახალ წყალში ძლიერად 10 წუთი ადუღე, შემდეგ დარბილებამდე, დაახლოებით 80 წუთი, ხარშე.", "Soak the beans overnight. The next day, boil hard in fresh water for 10 minutes, then simmer until soft, about 80 minutes."],
      ["ლობიოს მოლოდინში ფქვილი, საფუარი, ნახევარი მარილი და 300 მლ თბილი წყალი მოზილე და თბილ ადგილას 1 საათი გააჩერე.", "While the beans cook, knead the flour, yeast, half the salt and 300 ml of warm water and leave somewhere warm for 1 hour."],
      ["ლობიო გადაწურე, დაჭყლიტე და ზეთში მოშუშული ხახვი, პილპილი და დანარჩენი მარილი შეურიე.", "Drain and mash the beans and mix with the onion fried in the oil, the pepper and the rest of the salt."],
      ["ცომი სამად გაყავი, შიგთავსი ჩადე, კიდეები შეკარი და გააბრტყელე.", "Divide the dough into three, fill, seal the edges and flatten."],
      ["220 გრადუსზე 15–18 წუთი გამოაცხვე და კარაქი წაუსვი.", "Bake at 220°C for 15–18 minutes and brush with the butter."],
    ],
  }),
  draft("snack", {
    id: "honey-soy-wings", minutes: 55, servings: 4,
    name: ["ქათმის ფრთები თაფლითა და სოიოთი", "Honey soy chicken wings"],
    about: ["ტკბილ-მარილიანი ფრთები ღუმელიდან.", "Sweet and salty wings from the oven."],
    ingredients: [["chicken-wings", 1000], ["honey", 60], ["soy-sauce", 60], ["garlic", 10], ["paprika", 3], ["sunflower-oil", 15]],
    steps: [
      ["თაფლი, სოიოს სოუსი, ნიორი, პაპრიკა და ზეთი აურიე.", "Mix the honey, soy sauce, garlic, paprika and oil."],
      ["სოუსის ნახევარი ფრთებს მოუსვი და ლანგარზე ერთ ფენად დააწყვე.", "Rub half the sauce over the wings and lay them on a tray in one layer."],
      ["200 გრადუსზე 35 წუთი აცხვე, დანარჩენი სოუსი მოუსვი და კიდევ 8–10 წუთი აცხვე. ძვალთან ვარდისფერი აღარ უნდა იყოს.", "Bake at 200°C for 35 minutes, brush with the rest of the sauce and bake for another 8–10 minutes. There should be no pink at the bone."],
    ],
  }),
  draft("snack", {
    id: "cheese-lavash", minutes: 15, servings: 2,
    name: ["ყველიანი ლავაში", "Cheese lavash"],
    about: ["ტაფაზე შემწვარი ლავაში გამდნარი ყველით.", "Pan-fried flatbread with melted cheese."],
    ingredients: [["lavash", 200], ["sulguni", 200], ["tomato", 150], ["spring-onion", 30], ["butter", 15]],
    steps: [
      ["ყველი გახეხე, პომიდორი და მწვანე ხახვი წვრილად დაჭერი.", "Grate the cheese and finely chop the tomato and spring onions."],
      ["ლავაშზე ყველი, პომიდორი და ხახვი გადაანაწილე და გაახვიე.", "Spread the cheese, tomato and onion over the lavash and fold it up."],
      ["კარაქში თითოეული მხარე 3 წუთი შეწვი, სანამ ყველი გადნება.", "Fry in the butter for 3 minutes on each side until the cheese melts."],
    ],
  }),
  draft("snack", {
    id: "homemade-pizza", minutes: 100, servings: 4,
    name: ["სახლის პიცა", "Homemade pizza"],
    about: ["საფუვრიანი ცომი, პომიდორი და მოცარელა.", "Yeast dough, tomato and mozzarella."],
    ingredients: [["flour", 400], ["yeast", 7], ["canned-tomato", 300], ["mozzarella", 250], ["mushrooms", 150], ["basil", 10], ["olive-oil", 30], ["salt", 8], ["sugar", 5], ["water", 250]],
    steps: [
      ["ფქვილი, საფუარი, შაქარი, ნახევარი მარილი, ნახევარი ზეთი და თბილი წყალი მოზილე. თბილ ადგილას 1 საათი გააჩერე.", "Knead the flour, yeast, sugar, half the salt, half the oil and the warm water. Leave somewhere warm for 1 hour."],
      ["პომიდორი დანარჩენ მარილთან და ზეთთან ერთად 10 წუთი ადუღე, სანამ შესქელდება.", "Simmer the tomatoes with the rest of the salt and oil for 10 minutes until thick."],
      ["ცომი ორ თხელ წრედ გააბრტყელე, სოუსი წაუსვი, მოცარელა და სოკო დააწყვე.", "Roll the dough into two thin rounds, spread with the sauce and top with the mozzarella and mushrooms."],
      ["240 გრადუსზე 10–12 წუთი გამოაცხვე და რეჰანი მოაყარე.", "Bake at 240°C for 10–12 minutes and scatter with the basil."],
    ],
  }),
];
