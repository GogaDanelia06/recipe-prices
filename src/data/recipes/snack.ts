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
];
