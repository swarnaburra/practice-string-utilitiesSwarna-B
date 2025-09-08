//Import the stringUtils.js module into app.js.
const {capitalize, reverse, contains} = require("./stringUtils");

//Testing Capitalize
console.log(capitalize("repository"));
console.log(capitalize(""));
console.log(capitalize(undefined));
console.log(capitalize("learning to work with modules"));
console.log(capitalize(343));

//Testing Reverse
console.log(reverse("mainbranch"));
console.log(reverse("launchcode"));
console.log(reverse(""));
console.log(reverse(undefined));
console.log(reverse(1244));

//Testing Contains
console.log(contains("java script", "script"));
console.log(contains("java script", ","));
console.log(contains("", "script"));
console.log(contains(undefined, "script"));
