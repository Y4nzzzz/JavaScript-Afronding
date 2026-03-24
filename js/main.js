// Main initialization file - loads all modules and initializes the application

document.addEventListener("DOMContentLoaded", function() {
  GemengdeKleur.initAll();
  new KleurentestGrid('kleurentest-grid', 4, 6);

  // Initialize main components
  const kleurkiezer = new Kleurkiezer();
  const ingredientFormulier = new IngredientFormulier(kleurkiezer);
  const potBeheerder = new PotBeheerder();
  const halNavigator = new HalNavigator();
  const machineBeheerder1 = new MachineBeheerder(1, startMengproces);
  const machineBeheerder2 = new MachineBeheerder(2, startMengproces);
});
