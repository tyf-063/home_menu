(function () {
  var menu = window.MENU;
  var root = document.getElementById("menu");
  if (!menu || !root) return;

  document.getElementById("title").textContent = menu.title;
  document.title = menu.title;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  menu.sections.forEach(function (section) {
    var s = el("section", "section " + (section.style || "light"));
    s.appendChild(el("h2", "section-name", section.name));
    var list = el("ul", "drinks");

    section.drinks.forEach(function (drink) {
      var li = el("li", "drink");
      var hasDetail = (drink.ingredients && drink.ingredients.length) || drink.note;

      if (hasDetail) {
        var d = el("details");
        var sum = el("summary", "drink-name", drink.name);
        d.appendChild(sum);
        var body = el("div", "detail");
        if (drink.note) body.appendChild(el("p", "note", drink.note));
        if (drink.ingredients && drink.ingredients.length) {
          var ul = el("ul", "ingredients");
          drink.ingredients.forEach(function (i) { ul.appendChild(el("li", null, i)); });
          body.appendChild(ul);
        }
        d.appendChild(body);
        li.appendChild(d);
      } else {
        li.appendChild(el("span", "drink-name", drink.name));
      }
      list.appendChild(li);
    });

    s.appendChild(list);
    root.appendChild(s);
  });
})();
