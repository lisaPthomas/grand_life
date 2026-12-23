// Store order is independent of rule priority (e.g. chicken stock before chicken).
const Groceries=(()=>{
 const sections=['Produce','Meat & seafood','Bakery','Dairy & eggs','Frozen','Pantry','Spices & seasonings','Oils, sauces & condiments','Drinks','Other']
 const rules=[
  [8,/^(beer|wine)\s*·|\b(beer|wine|lager|champagne|sake|rum|bourbon|whiskey|vodka|tequila|brandy|vermouth|cider|sparkling water|soda water|coffee|cola|lemonade)\b(?! vinegar| sauce| yeast)/],
  [4,/\bfrozen\b/],
  [5,/\b(cans?|canned|stock|broth|bouillon|coconut milk|coconut cream|cream of|tomato (paste|purée|puree|sauce)|crushed tomatoes|sun.dried tomatoes|peanut butter|almond butter|apple ?sauce|tinned|anchov\w+|panko|bread ?crumbs?|croutons?|crackers?|chips?|soup|dried (beans|fruit|mushrooms)|raisins?|flour(?! tortillas)|cornstarch|corn starch|baking (powder|soda)|sugar)\b/],
  [7,/\b(oils?|vinegars?|sauces?|mustard|dijon|mayonnaise|mayo|ketchup|dressing|salsa|tahini|paste|harissa|sriracha|miso|gochujang|pesto|pickles?|pickled|relish|capers?|olives?|horseradish|chutney|jam|jelly|aioli|worcestershire|mirin|tamari|bbq|kecap manis|ponzu|chili crisp)\b/],
  [4,/\b(fries|tater tots|hash browns?|puff pastry|phyllo|rösti|crushed ice)\b/],
  [8,/\b(cognac|madeira|sherry|mezcal|grand marnier|cointreau|mandarin juice)\b/],
  [7,/\b(cornichons?|giardiniera|preserves|redhot|ranch(?! doritos)|liquid smoke|kimchi|pepperoncini|doenjang|ssamjang|sambal|shio koji|hoisin|doubanjiang|magnifisauce|marinara|gravy|glaze|spread|dip|pico de gallo|guacamole)\b/],
  [6,/\b(old bay|rub|star anise|gochugaru|ras el hanout|furikake|aonori)\b/],
  [1,/\b(wild boar|jambon|mortadella|picanha|foie gras|yellowtail|marlin|quail|langostinos?|ribeyes|catfish|caviar|tobiko|oxtail|ducks|octopus|wings|spam|crabmeat|soppressata|hot dogs?|carne asada|steelhead|meatloaf|grouper|tri-tip)\b/],
  [2,/\b(pizza dough|cornbread|tostadas?|pretzel|marble rye|biscuits?|crêpes|blinis|waffle)\b/],
  [3,/\b(emmental|comté|taleggio|bleu|queijo|crema|roquefort|labneh|velveeta|raclette|swiss)\b/],
  [0,/\b(frisée|broccolini|lettuces|figs|plantains?|iceberg|mandarins|tomatillos|serrano|scotch bonnet|papaya|okra|rhubarb|haricots verts|yuzu|shiso|myoga|endives?|daikon|poblano|cantaloupe|perilla|passionfruit|habanero|jicama|lychees|cremini|artichokes|gai lan|little gem|vegetables|collard|fruit|peach|rose petals)\b/],
  [5,/\b(spaetzle|taco shells|chicharrones|pepitas|tagliatelle|farofa|farinha|wonton|coconut|saltines|dates|nori|dashi|tenkasu|macadamias|linguini|gemelli|cavatappi|orecchiette|tamarind|prunes|doritos|funyuns|cheez-its|cheetos|popcorn|chex mix|seaweed|chestnuts|agave|maraschino|bamboo shoots|lo mein|hearts of palm|hominy|bulgur|grits)\b/],
  [6,/\b(salt|pepper(?! (strips|slices|halves))|peppercorns?|seasoning|powder|spices?|paprika|flakes|cumin|cinnamon|nutmeg|turmeric|cayenne|cardamom|saffron|allspice|chili powder|bay leaves|bay leaf|dried herbs|sumac|garam masala|za.atar|sesame seeds?)\b/],
  [3,/\b(eggs?|yolks?|butter|cream|milk|cheeses?|cheddar|parmesan|parmesano|parmigiano|pecorino|mozzarella|burrata|feta|brie|gouda|yog[h]?urt|buttermilk|ricotta|gruy[eè]re|mascarpone|monterey jack|queso|cotija|ghee|cr[eè]me fra[iî]che|half.and.half|provolone|halloumi|fontina|paneer)\b/],
  [2,/\b(bread|loaf|loaves|rolls?|buns?|tortillas?|pita|baguettes?|brioche|sourdough|ciabatta|flatbreads?|naan|bagels?|muffins?|croissants?|wraps?|focaccia)\b/],
  [1,/\b(chicken|beef|veal|steaks?|pork|lamb|sausages?|bacon|pancetta|turkey|venison|duck|ham|salami|chorizo|prosciutto|pepperoni|meatballs?|schnitzel|ribs?|brisket|sirloin|ribeye|filet|tenderloin|roast|ground meat|fish|seafood|shrimp|prawns?|scallops?|salmon|cod|halibut|crab|tuna|tilapia|lobster|clams?|mussels?|squid|snapper|trout|bass|mahi|sardines?|oysters?|calamari)\b/],
  [6,/\b(dried|ground|granulated garlic|oregano|herbes de provence)\b/],
  [0,/\b(garlic|cloves?|onions?|shallots?|leeks?|chives?|scallions?|tomato(es)?|peppers?|chiles?|chilies|jalape[nñ]os?|ginger|celery|carrots?|cucumbers?|avocados?|potato(es)?|yukon|russets?|lemons?|limes?|orange[s]?|zest|grapefruit|pineapple|mango(es)?|apples?|pears?|peaches|plums?|berries|strawberries|blueberries|grapes?|bananas?|melon|watermelon|mint|cilantro|parsley|basil|dill|thyme|sage|rosemary|tarragon|herbs?|lemongrass|fennel|spinach|kale|greens?|arugula|lettuce|romaine|salad|cabbage|slaw|sprouts?|broccoli|cauliflower|mushrooms?|shiitake|zucchini|squash|eggplants?|asparagus|beets?|radish(es)?|green beans|snow peas|snap peas|bok choy|chard|corn on the cob|ears of corn|fresh corn|tofu|edamame|escarole|radicchio|watercress)\b/],
  [5,/\b(rice|beans?|lentils?|chickpeas?|quinoa|barley|farro|oats?|corn|peas|polenta|pasta|orzo|noodles?|macaroni|spaghetti|rigatoni|linguine|fettuccine|penne|rotini|fusilli|ravioli|gnocchi|tortellini|ramen|udon|soba|vermicelli|couscous|honey|syrup|almonds?|peanuts?|cashews?|pistachios?|pecans?|walnuts?|nuts?|seeds?|chocolate|cocoa|vanilla|yeast|gelatin|cornmeal|cornflour|water)\b/]
 ]
 function section(line){
  const name=line.toLowerCase().replace(/, (?:chopped|sliced|diced|minced|plus|for|cut|peeled|divided).*$/,'')
  if(/butter lettuce|oyster mushrooms?|hot pepper/.test(name))return 0
  if(/ground bison/.test(name))return 1
  if(/milk buns?/.test(name))return 2
  if(/comté|pepper jack/.test(name))return 3
  if(/vinegar|cider glaze|in adobo/.test(name))return 7
  if(/tajín/.test(name))return 6
  if(/^(beer|wine)\s*·/.test(name))return 8
  if(/\b(bell|sweet|red|green|poblano|yellow|serrano|anaheim) pepper\b(?! flakes| powder| sauce)/.test(name))return 0
  if(/\b(fresh oregano|fresh chili|fresh basil|garlic cloves?)\b/.test(name))return 0
  if(/\b(salt and pepper|salt & pepper)\b/.test(name))return 6
  return rules.find(([,pattern])=>pattern.test(name))?.[0]??9
 }
 function sortName(line){
  return line.toLowerCase().replace(/^[^a-z]+/,'').replace(/^(?:(?:cups?|tsp|tbsp|teaspoons?|tablespoons?|lbs?|oz|pounds?|ounces?|g|ml|small|medium|large|fresh|finely|chopped|diced|grated|shredded|minced|sliced|of|cloves?)\s+)+/,'')
 }
 return {sections,section,sortName}
})()
