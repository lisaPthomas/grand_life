// Quantities are always derived from an original page, never from the last display.
const Portions=(()=>{
 const counts=[2,4,6,8,10,12,14,16]
 const glyphs={'⅛':1/8,'¼':1/4,'⅜':3/8,'½':1/2,'⅝':5/8,'¾':3/4,'⅞':7/8,'⅓':1/3,'⅔':2/3,'⅙':1/6,'⅚':5/6,'⅕':.2,'⅖':.4,'⅗':.6,'⅘':.8}
 const unit='['+Object.keys(glyphs).join('')+']'
 const amount=String.raw`(?:\d+\s+\d+\/\d+|\d+\/\d+|\d+\s*${unit}|${unit}|\d*\.\d+|\d+)`
 const quantities=new RegExp(String.raw`(?<![\w$#/:.\-–])(${amount})(?:([ \t]*(?:–|—|-|to)[ \t]*)(${amount}))?(?![\d/])`,'gi')
 function number(s){
  const last=s.slice(-1)
  if(glyphs[last])return Number(s.slice(0,-1))+glyphs[last]
  if(s.includes('/')){const parts=s.split(/[\s/]+/).map(Number);return parts.at(-2)/parts.at(-1)+(parts.length===3?parts[0]:0)}
  return Number(s)
 }
 function format(n){
  if(Number.isInteger(n))return String(n)
  let whole=Math.floor(n),part=n-whole
  for(const [symbol,v] of Object.entries(glyphs))if(Math.abs(v-part)<.0001)return (whole||'')+symbol
  for(const den of [16,12,10,24,32])if(Math.abs(part*den-Math.round(part*den))<.0001)return (whole?whole+' ':'')+Math.round(part*den)+'/'+den
  return String(+n.toFixed(3))
 }
 const measure=/^(?:fl\.?\s*)?(?:oz|ounces?|lb[s]?|pounds?|g|kg|ml|l|grams?|lit(?:er|re)s?|pints?|qt|quarts?|gallons?|cups?|c|tbsp[s]?|tsp[s]?|tablespoons?|teaspoons?|dashes|dash|drops?|shots?|scoops?|pinch(?:es)?|cloves?|sprigs?|slices?|sticks?|bunch(?:es)?|heads?|handfuls?)\b/i
 const fixed=/^(?:°|º|%|[″"”′]|[-– ]*(?:minutes?|mins?|seconds?|secs?|hours?|hrs?|days?|weeks?|months?|years?|am|pm|inch(?:es)?|in\.|cm|mm|feet|degrees?|°|qt pan|quart pot|times?|rounds|round(?! dumpling)|steps?|batches?|turns?|sides?|pieces each|zones?|layers?|speed|at a time|x\s*\d|×|proof)\b)/i
 const count=/^(?:(?:rosemary|thyme|basil|mint|fresh|small|chilled|large|warm|tall|short|cocktail|wine|tiki|rocks|individual|serving|highball|lowball|martini|swirled|collins|coupe|cold|warm|equal|mini|toasted|soft|ripe|boneless|thin|extra|medium|big|whole|orange|lime|lemon|pineapple|chicken|burger|slider|hot|grilled|fried|crispy|sweet|peeled|center-cut|pork|beef|lamb|garlic|ice-filled|prepared|dinner)\s+){0,3}(?:sprigs?|glasses|bowls?|mugs?|coupes?|tumblers?|plates?|ramekins?|portions?|servings?|guests?|adults?|people|drinks?|cocktails?|patties|balls?|steaks?|filets?|fillets?|chops?|cutlets?|breasts?|thighs?|racks?|ribs?|shrimp|prawns?|oysters?|scallops?|eggs?|yolks?|whites?|buns?|rolls?|burgers?|sliders?|tacos?|tortillas?|pizzas?|sandwiches|cherries|chunks?|wheels?|lemons?|limes?|oranges?|wedges?|potatoes|onions?|tomatoes|carrots?|avocados?|shallots?|peppers?|leaves|skewers?|bottles?|cans?|packages?|bags?|cartons?|boxes|jars?|pitchers?)\b/i
 const single=/\bper (?:glass|cocktail|drink|person|guest|serving|portion|plate|side|batch|sandwich|taco|bowl|burger|pizza|skewer)|\bfor (?:one|1) (?:drink|cocktail|glass)|^for one:|\beach (?:glass|plate|serving|bowl|drink|cocktail|cup|portion|taco|sandwich|burger|pizza|skewer)\b/i
 function scaleLine(line,heading,k,n,one){
  const factor=n/4
  if(n===4)return line
  const text=line.replace(quantities,(full,lo,sep,hi,pos)=>{
   const left=line.slice(0,pos),right=line.slice(pos+full.length),after=right.trimStart()
   const start=/^\s*(?:[•·–—*-]\s*)?$/.test(left)
   if(/^oz\.?\s+(?:pours?\b|(?:\w+ ){0,2}glasses\b)/i.test(after)||/\bset of \d+ \|/i.test(line))return full
   if(k===1&&start&&/^(?:large |small |medium )?\(?\d+(?:[–-]\d+)?[- ]?(?:oz|lb|ml|g)\b[.) ]*(?:cans?|bags?|jars?|boxes|box|bottles?|packages?|containers?|cartons?)\b/i.test(after))return String(Math.ceil(number(lo)*factor))
   if(!after && !left.trim())return full
   if(/^[- ]pack\b/i.test(right)&&start&&k===1)return Math.ceil(factor)+' × '+full
   if(/^(?:oz|ml|g|lb|liter|litre)\.?\s+(?:bottles?|bags?|cartons?|packets?|boxes|box|jars?|cans?|containers?)\b/i.test(after)){
    return (start||/[—:(]\s*$/.test(left)&&!/\d/.test(left))&&k===1?Math.ceil(factor)+' × '+full:full
   }
   if(/^\d+\s*(?:×|x)\s*\d/i.test(line)&&start)return String(k===1?Math.ceil(number(lo)*factor):format(number(lo)*factor))
   if(/^0\d/.test(lo)||/^(?:[:.]\d|\s*\/\/|\s*\)|[a-z]+\b)/i.test(right)&&!measure.test(after)&&!count.test(after))return full
   if(fixed.test(after)||/^[-–]?(?:inch|minute|hour|oz\b|lb\b|quart|piece|pack|day|second|year|cm|qt|pound)/i.test(after)&&after.startsWith('-'))return full
   if(/(?:step|track|vol\.?|phase|part|course|no\.|level|side|day|option|stage|batch|round|room|table|station|chapter|page|from|at|by|every|about every|oven to|preheat to)\s*$/i.test(left.trim().split(/\s+/).slice(-2).join(' '))&& !measure.test(after))return full
   if(/^(?:[.:)]\s|\s*[-–]\s*\d+\s*:|\s*°|\s*º|\s*%)/.test(right)||/^[0-9]{4}$/.test(lo)&&!measure.test(after))return full
   if(!hi&&lo==='4'&&(/(?:serves?|servings?|serving size|serves? up to|for|feeds?|party of|dinner for|recipes?|shopping(?: list)?|game plan|yields?)\s*(?:\/\/|:|·|–|-)?\s*$/i.test(left)&&!measure.test(after)||heading&&left.endsWith('(')&&right===')'))return String(n)
   if(/each\s*\w*\s*(?:with|about|approximately)?\s*$/i.test(left.trim())||one||single.test(line.split(/[,;—]/)[left.split(/[,;—]/).length-1]||'')||/^\s*(?:each|apiece|per\b)/i.test(after))return full
   if(/\b(?:each|per)\b/i.test(after.split(/[,;+]/)[0])&&!start&&!/^(?:\s*[^\d]+[—:])\s*$/.test(left))return full
   if(/\d/.test(left)&&/(?:\d\s*(?:x|×)|\()\s*$/i.test(left)&&measure.test(after))return full
   if(/^(?:in|of the|more|to|before|after|until|then|or|for|with|and|out of|on|over|at|through|ahead|hours?)\b/i.test(after)&&!measure.test(after))return full
   const ingredient=!heading&&k!==2&&(start||/(?:—|:|–|\s-\s|•|\+)\s*$/.test(left))&&after
   if(!ingredient&&!measure.test(after)&&!count.test(after))return full
   if(!start&&/(?:cut|slice|divide|split|chop|break)\b.*\binto\s*$/i.test(left)&&!count.test(after))return full
   if(heading&&!measure.test(after)&&!count.test(after))return full
   const round=k===1&&(/^(?:×|x)\s*\d/.test(after)||/^(?:(?:small|large|medium|fresh|ripe|whole|dry|big)\s+)?(?:bottles?|cans?|boxes|box|jars?|packages?|packs?|bags?|cartons?|bunch(?:es)?|heads?|lemons?|limes?|onions?|eggs?|avocados?|oranges?|sticks? of butter)\b/i.test(after))
   const mul=x=>{const value=number(x)*factor;return Number.isFinite(value)?format(round?Math.ceil(value):value):x}
   return mul(lo)+(hi?sep+mul(hi):'')
  })
  // Halving a recipe can turn plural quantities into a single unit.
  const singular=n===2?text.replace(/^(\s*(?:[•·–—*-]\s*)?1\s+(?:(?:small|medium|large|fresh|ripe|whole|dry|big)\s+)?)(lbs|cups|pints|quarts|gallons|ounces|pounds|tablespoons|teaspoons|cloves|sprigs|slices|sticks|heads|lemons|limes|onions|eggs|avocados|oranges|shallots|cans|bags|jars|bottles|packages|cartons|bunches|boxes|potatoes|tomatoes)\b/i,
   (_,prefix,word)=>prefix+word.slice(0,/^(?:bunches|boxes|potatoes|tomatoes)$/i.test(word)?-2:-1)):text
  return singular.replace(/^(\d+(?:[¼½¾⅓⅔⅛⅜⅝⅞])?|[¼½¾⅓⅔⅛⅜⅝⅞]) (cup|pint|quart|gallon|ounce|tablespoon|teaspoon|stick|slice|can|jar|bag|bottle|package|carton|lemon|lime|egg|avocado|orange|onion|shallot|clove|head|bunch|box)\b(?! juice| zest| peel| wedge| wheel| slice| white| yolk| powder| extract| syrup| liqueur| butter| of each)/i,
   (all,num,word)=>number(num)>1?num+' '+word+(/^(box|bunch)$/i.test(word)?'es':'s'):all).replace(/\bfour\b(?=\s+(?:[^.;:!?]{0,44}\b)?(?:portions|plates|glasses|mugs|guests|adults|ramekins|bowls|people|servings|cocktails|steaks|fillets|filets|patties|coupes|drinks|tumblers|cutlets|nests|schnitzels|egg whites|eggs|discs|wedges|floats|skewers|sandwiches|burgers|sliders|pieces of toast|out together|sundaes|rolls|chops|breasts|individual ones)\b)(?!\s+(?:hours|minutes|days|courses|recipes|food recipes|sides|times|dishes)\b)/gi,String(n)).replace(/\b(for|serves|feeds|serving|among|between) four(?=[,.:;]|$)/gi,'$1 '+n)
 }
 function page(options,n,k){
  const exact=options.find(p=>Number(p.size)===n&&p.lines.length)
  if(exact)return exact
  const base=options.find(p=>Number(p.size)===4)||options[0]
  if(!base?.lines.length)return base
  let one=false,method=false,byGlass=false
  const lines=base.lines.map(([h,line])=>{
   if(h||/^(?:[^0-9]{1,40}(?:syrup|mix|glaze):?$|make it|instructions|method|directions|ingredients|for (?:the |4)|batch|to serve)\b/i.test(line))one=false
   if(/^(?:for (?:1|one) (?:drink|cocktail)|per (?:cocktail|drink|glass))\s*:?$/i.test(line))one=true
   if(h||/^(?:ingredients|you.ll need|method|directions|instructions|make it)\b/i.test(line)){
    method=/^(?:method|directions|instructions|make it)\b/i.test(line)
    byGlass=false
   }
   if(method&&/each (?:glass|drink)|per (?:glass|drink)|into a (?:shaker|glass)/i.test(line))byGlass=true
   if(/^(?:per (?:glass|drink|cocktail)|for (?:one|1) (?:cocktail|drink))$/i.test(line))byGlass=true
   if(/^(?:serve|garnish|batch|ingredients|you.ll need|for the|make it|instructions|method|directions)\b/i.test(line))byGlass=false
   const target=byGlass&&/^(?:add|pour|top|stir|shake|float|finish|strain|squeeze|muddle)\b/i.test(line)
   return [h,scaleLine(line,h,k,n,one||target)]
  })
  return {...base,size:String(n),lines,scaled:true}
 }
 return {counts,page,format}
})()
