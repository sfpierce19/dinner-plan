/**
 * Dinner Plan – recipe reader
 * Give it a recipe page link and it sends back that recipe's ingredient list.
 * Most recipe sites include a machine-readable recipe (schema.org "Recipe") on the page;
 * this reads that. It never returns anything else from the page.
 *
 * Deploy: Deploy → New deployment → Web app → Execute as: Me → Who has access: Anyone.
 * Paste the Web app URL into Dinner Plan → Settings → Google → "Recipe reader link".
 */
function doGet(e) {
  var url = (e && e.parameter && e.parameter.url) || "";
  var out = { ok: false, ingredients: [] };
  try {
    if (!/^https?:\/\//i.test(url)) throw new Error("Not a web link");
    var cache = CacheService.getScriptCache();
    var hit = cache.get(url.slice(0, 240));
    if (hit) return json_(JSON.parse(hit));

    var res = UrlFetchApp.fetch(url, {
      muteHttpExceptions: true,
      followRedirects: true,
      headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" }
    });
    if (res.getResponseCode() >= 400) throw new Error("Page returned " + res.getResponseCode());
    var html = res.getContentText();

    var blocks = html.match(/<script[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi) || [];
    for (var i = 0; i < blocks.length && !out.ok; i++) {
      var text = blocks[i].replace(/^<script[^>]*>/i, "").replace(/<\/script>$/i, "").trim();
      var data;
      try { data = JSON.parse(text); } catch (err) { continue; }
      var recipe = findRecipe_(data);
      if (recipe && recipe.recipeIngredient && recipe.recipeIngredient.length) {
        out = {
          ok: true,
          title: String(recipe.name || ""),
          ingredients: recipe.recipeIngredient.map(function (x) { return decode_(String(x)); })
        };
      }
    }
    if (!out.ok) out.error = "No ingredient list found on this page";
    else cache.put(url.slice(0, 240), JSON.stringify(out), 21600); // 6 hours
  } catch (err) {
    out.error = String(err.message || err);
  }
  return json_(out);
}

/* Recipes can sit inside arrays or an "@graph" list, and "@type" can be a list too */
function findRecipe_(node) {
  if (!node || typeof node !== "object") return null;
  if (Array.isArray(node)) {
    for (var i = 0; i < node.length; i++) { var r = findRecipe_(node[i]); if (r) return r; }
    return null;
  }
  var t = node["@type"];
  if (t === "Recipe" || (Array.isArray(t) && t.indexOf("Recipe") > -1)) return node;
  if (node["@graph"]) return findRecipe_(node["@graph"]);
  if (node.mainEntity) return findRecipe_(node.mainEntity);
  return null;
}

function decode_(s) {
  return s.replace(/&amp;/g, "&").replace(/&#39;|&#039;/g, "'").replace(/&quot;/g, '"')
          .replace(/&frac12;/g, "½").replace(/&frac14;/g, "¼").replace(/&frac34;/g, "¾")
          .replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
