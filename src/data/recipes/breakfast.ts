import { draft } from "./recipe";

export const breakfast = [
  draft("breakfast", {
    id: "herb-omelette", minutes: 15, servings: 2,
    name: ["ომლეტი მწვანილით", "Herb omelette"],
    about: ["რბილი ომლეტი ოხრახუშითა და კამით, რომელიც 15 წუთში მზადდება.", "A soft omelette with parsley and dill, ready in 15 minutes."],
    ingredients: [["egg", 4], ["milk", 40], ["butter", 15], ["parsley", 10], ["dill", 5], ["salt", 2], ["pepper", 0.5], ["bread", 80, { optional: true }]],
    steps: [
      ["კვერცხი რძესთან, მარილსა და პილპილთან ერთად ათქვიფე. დაუმატე წვრილად დაჭრილი მწვანილი.", "Beat the eggs with the milk, salt and pepper. Stir in the finely chopped herbs."],
      ["ტაფაზე საშუალო ცეცხლზე კარაქი გაადნე და კვერცხი ჩაასხი.", "Melt the butter in a pan over medium heat and pour in the eggs."],
      ["კიდეები შუისკენ მიწიე. მზადაა, როცა თხევადი კვერცხი აღარ ჩანს.", "Pull the edges towards the middle. It is ready when no liquid egg is left."],
      ["შუაზე გადაკეცე და მაშინვე მიირთვი, სურვილისამებრ პურთან ერთად.", "Fold in half and serve at once, with bread if you like."],
    ],
  }),
  draft("breakfast", {
    id: "apple-porridge", minutes: 15, servings: 2,
    name: ["შვრიის ფაფა ვაშლით", "Oat porridge with apple"],
    about: ["თბილი ფაფა ვაშლით, დარიჩინითა და ნიგვზით.", "Warm porridge with apple, cinnamon and walnuts."],
    ingredients: [["oats", 100], ["milk", 400], ["water", 100], ["apple", 150], ["honey", 20], ["cinnamon", 1], ["walnuts", 20]],
    steps: [
      ["შვრია, რძე და წყალი ქვაბში ჩაყარე და საშუალო ცეცხლზე აადუღე.", "Put the oats, milk and water in a pan and bring to the boil over medium heat."],
      ["ცეცხლს დაუწიე და 5–7 წუთი ხარშე. დროდადრო მოურიე, რომ არ მიიწვას.", "Lower the heat and cook for 5–7 minutes, stirring now and then so it does not stick."],
      ["ვაშლი პატარა კუბებად დაჭერი. ნახევარი დარიჩინთან ერთად ფაფას შეურიე.", "Dice the apple. Stir half of it into the porridge with the cinnamon."],
      ["თეფშზე გადაიღე, დანარჩენი ვაშლი და ნიგოზი მოაყარე და თაფლი მოასხი.", "Serve topped with the remaining apple, the walnuts and the honey."],
    ],
  }),
  draft("breakfast", {
    id: "chirbuli", minutes: 25, servings: 2,
    name: ["ჩირბული", "Chirbuli"],
    about: ["აჭარული საუზმე: კვერცხი პომიდვრისა და ნიგვზის სქელ სოუსში.", "An Adjarian breakfast of eggs in a thick tomato and walnut sauce."],
    ingredients: [["egg", 4], ["tomato", 400], ["onion", 100], ["walnuts", 40], ["garlic", 5], ["coriander", 10], ["paprika", 2], ["sunflower-oil", 20], ["salt", 3]],
    steps: [
      ["წვრილად დაჭრილი ხახვი ზეთში 5 წუთი მოშუშე.", "Soften the finely chopped onion in the oil for 5 minutes."],
      ["დაუმატე გახეხილი პომიდორი, პაპრიკა და მარილი. 8–10 წუთი თუშე, სანამ შესქელდება.", "Add the grated tomatoes, paprika and salt. Simmer for 8–10 minutes until thick."],
      ["დანაყილი ნიგოზი და ნიორი შეურიე. თუ სოუსი ძალიან სქელია, ცოტა წყალი დაუმატე.", "Stir in the ground walnuts and garlic. Add a splash of water if the sauce is too thick."],
      ["სოუსში ოთხი ჩაღრმავება გააკეთე და თითოში კვერცხი ჩაახალე. დაახურე და 5 წუთი ამზადე, სანამ ცილა მთლიანად გათეთრდება.", "Make four wells in the sauce and break an egg into each. Cover and cook for 5 minutes until the whites are fully set."],
      ["დაჭრილი ქინძი მოაყარე და ცხლად მიირთვი.", "Scatter with chopped coriander and serve hot."],
    ],
  }),
  draft("breakfast", {
    id: "honey-pancakes", minutes: 30, servings: 4,
    name: ["ბლინები თაფლით", "Pancakes with honey"],
    about: ["თხელი ბლინები კარაქითა და თაფლით მთელი ოჯახისთვის.", "Thin pancakes with butter and honey for the whole family."],
    ingredients: [["flour", 250], ["milk", 500], ["egg", 2], ["butter", 40], ["sugar", 15], ["salt", 2], ["honey", 60]],
    steps: [
      ["კვერცხი შაქართან და მარილთან ათქვიფე. ნელ-ნელა დაუმატე ფქვილი და რძე, სანამ მასა ერთგვაროვანი გახდება.", "Beat the eggs with the sugar and salt. Gradually add the flour and milk until smooth."],
      ["კარაქის ნახევარი გაადნე, ცომს შეურიე და 10 წუთი დაასვენე.", "Melt half of the butter, stir it into the batter and rest for 10 minutes."],
      ["გახურებულ ტაფას დანარჩენი კარაქი ოდნავ წაუსვი და თხელი ფენა ცომი დაასხი.", "Lightly brush a hot pan with the remaining butter and pour in a thin layer of batter."],
      ["თითოეული მხარე 1–2 წუთი შეწვი, სანამ მოოქროსფრდება. თაფლთან ერთად მიირთვი.", "Cook for 1–2 minutes on each side until golden. Serve with the honey."],
    ],
  }),
  draft("breakfast", {
    id: "avocado-toast", minutes: 15, servings: 2,
    name: ["ტოსტი ავოკადოთი და კვერცხით", "Avocado and egg toast"],
    about: ["სწრაფი საუზმე ავოკადოთი და მოხარშული კვერცხით.", "A quick breakfast with avocado and boiled egg."],
    ingredients: [["bread", 160], ["avocado", 200], ["egg", 2], ["lemon", 0.5], ["salt", 2], ["pepper", 1]],
    steps: [
      ["კვერცხი 8–9 წუთი მოხარშე, გააცივე და დაჭერი.", "Boil the eggs for 8–9 minutes, cool and slice them."],
      ["პური მშრალ ტაფაზე ორივე მხრიდან გააწითლე.", "Toast the bread on both sides in a dry pan."],
      ["ავოკადო ჩანგლით დაჭყლიტე და ლიმონის წვენი, მარილი და პილპილი შეურიე.", "Mash the avocado with a fork and mix in the lemon juice, salt and pepper."],
      ["პურს ავოკადო წაუსვი და კვერცხი დააწყვე.", "Spread the avocado on the toast and top with the egg."],
    ],
  }),
  draft("breakfast", {
    id: "cottage-cheese-fritters", minutes: 30, servings: 3,
    name: ["ხაჭოს ბლინები", "Cottage cheese fritters"],
    about: ["რბილი ხაჭოს ბლინები არაჟნით.", "Soft cottage cheese fritters with sour cream."],
    ingredients: [["cottage-cheese", 400], ["egg", 1], ["flour", 80], ["sugar", 30], ["sour-cream", 100], ["sunflower-oil", 30], ["salt", 1]],
    steps: [
      ["ხაჭო კარგად გაწურე, რომ ბლინი არ დაიშალოს.", "Drain the cottage cheese well so the fritters hold together."],
      ["ხაჭოს კვერცხი, ფქვილი, შაქარი და მარილი შეურიე.", "Mix the cottage cheese with the egg, flour, sugar and salt."],
      ["სველი ხელით პატარა ბრტყელი ბურთულები გააკეთე.", "With wet hands, shape into small flat cakes."],
      ["საშუალო ცეცხლზე თითოეული მხარე 3–4 წუთი შეწვი და არაჟანთან ერთად მიირთვი.", "Fry over medium heat for 3–4 minutes on each side and serve with the sour cream."],
    ],
  }),
  draft("breakfast", {
    id: "banana-oat-pancakes", minutes: 20, servings: 2,
    name: ["ბანანისა და შვრიის ბლინები", "Banana oat pancakes"],
    about: ["ბლინები ფქვილისა და დამატებული შაქრის გარეშე.", "Pancakes with no flour or added sugar."],
    ingredients: [["banana", 240], ["egg", 2], ["oats", 80], ["milk", 60], ["cinnamon", 1], ["sunflower-oil", 10]],
    steps: [
      ["ბანანი დაჭყლიტე, კვერცხი და რძე დაუმატე და ათქვიფე.", "Mash the bananas, add the eggs and milk, and whisk."],
      ["შვრია და დარიჩინი შეურიე და 5 წუთი გააჩერე.", "Stir in the oats and cinnamon and leave for 5 minutes."],
      ["პატარა ბლინები დაბალ ცეცხლზე თითოეული მხრიდან 2–3 წუთი შეწვი.", "Fry small pancakes over low heat for 2–3 minutes on each side."],
    ],
  }),
  draft("breakfast", {
    id: "bacon-eggs", minutes: 15, servings: 2,
    name: ["კვერცხი ბეკონით", "Bacon and eggs"],
    about: ["ნოყიერი საუზმე ბეკონით, პომიდვრითა და პურით.", "A filling breakfast with bacon, tomato and bread."],
    ingredients: [["egg", 4], ["bacon", 120], ["tomato", 200], ["bread", 120], ["pepper", 1]],
    steps: [
      ["ბეკონი ცივ ტაფაზე დააწყვე და საშუალო ცეცხლზე გააწითლე. გადმოიღე.", "Lay the bacon in a cold pan and fry over medium heat until crisp. Take it out."],
      ["იმავე ცხიმში დაჭრილი პომიდორი 2 წუთი მოწვი.", "Fry the sliced tomatoes in the same fat for 2 minutes."],
      ["კვერცხი ჩაახალე და შეწვი, სანამ ცილა მთლიანად გამაგრდება.", "Crack in the eggs and fry until the whites are fully set."],
      ["ბეკონთან და პურთან ერთად მიირთვი.", "Serve with the bacon and bread."],
    ],
  }),
];
