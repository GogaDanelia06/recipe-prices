import { draft } from "./recipe";

export const soup = [
  draft("soup", {
    id: "beef-kharcho", minutes: 120, servings: 4,
    name: ["საქონლის ხარჩო", "Beef kharcho"],
    about: ["ნოყიერი ქართული წვნიანი საქონლის ხორცით, ბრინჯითა და ნიგვზით.", "A hearty Georgian soup with beef, rice and walnuts."],
    ingredients: [["beef", 500], ["rice", 100], ["onion", 200], ["walnuts", 100], ["garlic", 15], ["tomato-paste", 40], ["khmeli-suneli", 5], ["coriander", 20], ["sunflower-oil", 20], ["salt", 8], ["water", 1800]],
    steps: [
      ["ხორცი 3 სანტიმეტრიან ნაჭრებად დაჭერი, წყალი დაასხი და აადუღე. ქაფი მოხადე და დაბალ ცეცხლზე 80 წუთი ხარშე, სანამ დარბილდება.", "Cut the beef into 3 cm pieces, cover with the water and bring to the boil. Skim, then simmer for 80 minutes until tender."],
      ["ხახვი ზეთში მოშუშე, ტომატის პასტა დაუმატე და 2 წუთი მოწვი.", "Soften the onion in the oil, add the tomato paste and fry for 2 minutes."],
      ["ხახვი და ბრინჯი ხორცს დაუმატე და 15 წუთი ხარშე.", "Add the onion and rice to the beef and cook for 15 minutes."],
      ["დანაყილი ნიგოზი, ნიორი, ხმელი სუნელი და მარილი ცოტა ბულიონში გახსენი და ქვაბში ჩაასხი. კიდევ 5 წუთი ადუღე.", "Mix the ground walnuts, garlic, khmeli suneli and salt with a little broth and pour into the pot. Simmer for 5 more minutes."],
      ["გადმოდგი, ქინძი მოაყარე და 10 წუთი დაასვენე.", "Take off the heat, add the coriander and rest for 10 minutes."],
    ],
  }),
  draft("soup", {
    id: "chikhirtma", minutes: 70, servings: 4,
    name: ["ჩიხირთმა", "Chikhirtma"],
    about: ["ქათმის ნაზი წვნიანი ლიმონითა და კვერცხით.", "A silky chicken soup with lemon and egg."],
    ingredients: [["chicken-legs", 800, { eatenShare: 0.65 }], ["onion", 200], ["egg", 2], ["flour", 20], ["butter", 20], ["lemon", 1], ["coriander", 15], ["salt", 8], ["pepper", 1], ["water", 1800]],
    steps: [
      ["ქათამი წყალში 45 წუთი ხარშე, სანამ ხორცი ძვალს ადვილად მოშორდება და წვენი გამჭვირვალე გახდება.", "Simmer the chicken in the water for 45 minutes, until the meat comes off the bone easily and its juices run clear."],
      ["ქათამი ამოიღე და ხორცი ძვალს მოაშორე. ბულიონი გადაწურე.", "Lift out the chicken and take the meat off the bone. Strain the broth."],
      ["ხახვი კარაქში მოშუშე, ფქვილი მოაყარე, 1 წუთი მოურიე და ბულიონი ნელ-ნელა დაასხი. 10 წუთი ადუღე.", "Soften the onion in the butter, stir in the flour for 1 minute, then slowly add the broth. Simmer for 10 minutes."],
      ["კვერცხი ლიმონის წვენთან ათქვიფე და განუწყვეტელი მორევით ერთი ჩამჩა ცხელი ბულიონი დაუმატე.", "Beat the eggs with the lemon juice and whisk in a ladle of hot broth."],
      ["ნარევი ქვაბში ჩაასხი და 2–3 წუთი დაბალ ცეცხლზე ურიე, სანამ ოდნავ შესქელდება. არ აადუღო. ხორცი, მარილი, პილპილი და ქინძი დაუმატე.", "Pour the mixture into the pot and stir over low heat for 2–3 minutes until slightly thick. Do not let it boil. Add the meat, salt, pepper and coriander."],
    ],
  }),
  draft("soup", {
    id: "lentil-soup", minutes: 35, servings: 4,
    name: ["ოსპის წვნიანი", "Lentil soup"],
    about: ["იაფი და ნოყიერი წვნიანი წითელი ოსპითა და სტაფილოთი.", "A cheap, filling soup with red lentils and carrots."],
    ingredients: [["red-lentils", 250], ["carrot", 150], ["onion", 100], ["garlic", 10], ["tomato-paste", 30], ["cumin", 4], ["olive-oil", 30], ["lemon", 1], ["salt", 7], ["water", 1500]],
    steps: [
      ["დაჭრილი ხახვი და სტაფილო ზეთში 7 წუთი მოშუშე.", "Soften the chopped onion and carrots in the oil for 7 minutes."],
      ["ნიორი, ძირა და ტომატის პასტა დაუმატე და 1 წუთი ურიე.", "Add the garlic, cumin and tomato paste and stir for 1 minute."],
      ["გარეცხილი ოსპი და წყალი დაუმატე. 20 წუთი ხარშე, სანამ ოსპი ჩაიშლება.", "Add the rinsed lentils and the water. Simmer for 20 minutes until the lentils fall apart."],
      ["მარილი და ლიმონის წვენი დაუმატე. სურვილისამებრ ბლენდერით დააქუცმაცე.", "Add the salt and lemon juice. Blend if you prefer it smooth."],
    ],
  }),
  draft("soup", {
    id: "pumpkin-soup", minutes: 40, servings: 4,
    name: ["გოგრის კრემსუპი", "Pumpkin soup"],
    about: ["ნაზი კრემსუპი გოგრითა და კარტოფილით.", "A smooth soup of pumpkin and potato."],
    ingredients: [["pumpkin", 1000], ["potato", 200], ["onion", 150], ["garlic", 10], ["sour-cream", 80], ["olive-oil", 30], ["salt", 7], ["pepper", 1], ["water", 800]],
    steps: [
      ["ხახვი ზეთში 5 წუთი მოშუშე. დაუმატე ნიორი, კუბებად დაჭრილი გოგრა და კარტოფილი.", "Soften the onion in the oil for 5 minutes. Add the garlic and the diced pumpkin and potato."],
      ["წყალი დაასხი, მარილი დაუმატე და 20–25 წუთი ხარშე, სანამ ბოსტნეული დარბილდება.", "Add the water and salt and simmer for 20–25 minutes until the vegetables are soft."],
      ["ბლენდერით ერთგვაროვან მასამდე დააქუცმაცე.", "Blend until smooth."],
      ["თეფშზე არაჟანი და პილპილი დაუმატე.", "Serve with the sour cream and pepper."],
    ],
  }),
];
