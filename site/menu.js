// The whole menu lives here. Edit this file to change what guests see.
//
// To add a drink, copy a line inside "drinks" and change the name.
// Optional per drink:
//   ingredients: ["2 oz gin", "1 oz dry vermouth"]   (shown when you tap the drink)
//   note: "Stirred, not shaken."                      (a short line under the name)
window.MENU = {
  title: "House drinks",
  sections: [
    {
      name: "Classics",
      style: "light",
      drinks: [
        { name: "Martini" },
        { name: "Old Fashioned" },
        { name: "Daiquiri" },
        { name: "Margarita" },
        { name: "Negroni" },
        { name: "Boulevardier" },
        { name: "Espresso Martini" }
      ]
    },
    {
      name: "Frahnk's Favorites",
      style: "bold",
      drinks: [
        { name: "Poblano Martini" },
        { name: "King Kong" },
        { name: "Sunflower" },
        { name: "Bow & Arrow" },
        { name: "El Diablo" }
      ]
    }
  ]
};
