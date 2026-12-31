// Preserve bookmarks and external links to the former single-page site.
(() => {
  const routes = {
    services: "services.html", products: "products.html",
    approach: "approach.html", engineering: "engineering.html",
    about: "about.html", contact: "contact.html",
    project: "products.html#project", "ai-help-desk": "products.html#ai-help-desk",
    tadge: "products.html#tadge", permissions: "engineering.html#permissions"
  };
  function redirect() {
    const key = location.hash.slice(1);
    if (Object.hasOwn(routes, key)) {
      location.replace(new URL(routes[key], location.href.replace(/#.*$/, "")));
    }
  }
  redirect();
  addEventListener("hashchange", redirect);
})();
