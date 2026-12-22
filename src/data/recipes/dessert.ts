import { draft } from "./recipe";

export const dessert = [
  draft("dessert", {
    id: "yogurt-fruit", minutes: 10, servings: 2,
    name: ["მაწონი ხილითა და თაფლით", "Matsoni with fruit and honey"],
    about: ["მსუბუქი დესერტი, რომელსაც გამოცხობა არ სჭირდება.", "A light dessert with no baking."],
    ingredients: [["yogurt", 300], ["apple", 150], ["banana", 150], ["walnuts", 20], ["honey", 20]],
    steps: [
      ["ვაშლი და ბანანი დაჭერი.", "Slice the apple and banana."],
      ["მაწონი ორ თასში გადაანაწილე და ხილი დააწყვე.", "Divide the matsoni between two bowls and top with the fruit."],
      ["დაჭრილი ნიგოზი მოაყარე და თაფლი მოასხი.", "Scatter with chopped walnuts and drizzle with the honey."],
    ],
  }),
  draft("dessert", {
    id: "pelamushi", minutes: 30, servings: 4,
    name: ["ფელამუში", "Pelamushi"],
    about: ["ყურძნის წვენის ტრადიციული დესერტი ნიგვზით.", "A traditional grape juice pudding with walnuts."],
    ingredients: [["grape-juice", 1000], ["flour", 60], ["corn-flour", 40], ["sugar", 20], ["walnuts", 40]],
    steps: [
      ["ორივე ფქვილი ერთ ჭიქა ცივ წვენში გახსენი, რომ გუნდები არ დარჩეს.", "Mix both flours with a cup of the cold juice until there are no lumps."],
      ["დანარჩენი წვენი შაქართან ერთად ადუღებამდე გააცხელე.", "Heat the remaining juice with the sugar until almost boiling."],
      ["ფქვილის ნარევი განუწყვეტელი მორევით ჩაასხი და დაბალ ცეცხლზე 10–12 წუთი ხარშე, სანამ შესქელდება.", "Pour in the flour mixture while stirring and cook over low heat for 10–12 minutes until thick."],
      ["თასებში გადაანაწილე, გააცივე და ნიგოზი მოაყარე.", "Divide between bowls, cool and top with the walnuts."],
    ],
  }),
  draft("dessert", {
    id: "apple-pie", minutes: 90, servings: 8,
    name: ["ვაშლის ღვეზელი", "Apple pie"],
    about: ["ფხვიერი ცომი და ვაშლი დარიჩინით.", "Crumbly pastry with cinnamon apples."],
    ingredients: [["flour", 300], ["butter", 150], ["apple", 900], ["sugar", 120], ["egg", 1], ["cinnamon", 4], ["lemon", 0.5], ["salt", 2]],
    steps: [
      ["ფქვილი ცივ კარაქთან, შაქრის მესამედთან და მარილთან დაფშვენი. კვერცხი დაუმატე, ცომი შეკარი და მაცივარში 30 წუთი შეინახე.", "Rub the flour with the cold butter, a third of the sugar and the salt. Add the egg, bring together and chill for 30 minutes."],
      ["ვაშლი თხლად დაჭერი, დანარჩენი შაქარი, დარიჩინი და ლიმონის წვენი შეურიე.", "Slice the apples thinly and mix with the remaining sugar, the cinnamon and lemon juice."],
      ["ცომის ორი მესამედი ფორმაში გააბრტყელე, ვაშლი ჩადე და დანარჩენი ცომი ზემოდან დააფარე.", "Press two thirds of the pastry into a tin, add the apples and cover with the rest."],
      ["180 გრადუსზე 45 წუთი გამოაცხვე, სანამ მოოქროსფრდება.", "Bake at 180°C for 45 minutes until golden."],
    ],
  }),
  draft("dessert", {
    id: "brownies", minutes: 45, servings: 9,
    name: ["შოკოლადის ბრაუნი", "Chocolate brownies"],
    about: ["ნოტიო შოკოლადის ნამცხვარი ნიგვზით.", "Fudgy chocolate squares with walnuts."],
    ingredients: [["dark-chocolate", 200], ["butter", 150], ["sugar", 200], ["egg", 3], ["flour", 90], ["cocoa", 30], ["walnuts", 60], ["salt", 1]],
    steps: [
      ["შოკოლადი კარაქთან ერთად წყლის აბაზანაზე გაადნე და ოდნავ გააგრილე.", "Melt the chocolate with the butter over simmering water and cool slightly."],
      ["კვერცხი შაქართან ათქვიფე და შოკოლადს შეურიე.", "Beat the eggs with the sugar and stir into the chocolate."],
      ["ფქვილი, კაკაო, მარილი და დაჭრილი ნიგოზი ფრთხილად დაუმატე.", "Fold in the flour, cocoa, salt and chopped walnuts."],
      ["ფორმაში ჩაასხი და 175 გრადუსზე 25 წუთი გამოაცხვე. შუა ოდნავ რბილი უნდა დარჩეს, მაგრამ თხევადი არა. სრულად გააცივე და დაჭერი.", "Pour into a tin and bake at 175°C for 25 minutes. The middle should stay slightly soft but not liquid. Cool completely before cutting."],
    ],
  }),
];
