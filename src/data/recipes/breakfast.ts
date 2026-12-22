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
];
