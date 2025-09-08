// Capitalize first letter of the string
function capitalize(str) {
    if (!str || typeof str !== "string") {
        return "";
    }
    return str.charAt(0).toUpperCase() + str.slice(1);

}

// Reverse the string

function reverse(str) {
    if (!str || typeof str !== "string") {
        return "";
    }
    return str.split("").reverse().join("");

}


// Check if Substring exists in string

function contains(str, substr) {
    if (!str || typeof str !== "string") {


        return false;
    }
    return str.includes(substr);
}

// Export functions so they can be used in other files

module.exports = { capitalize, reverse, contains };