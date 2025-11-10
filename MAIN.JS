 EXERCICE1:
 public class Vowels {

  }
    public static int getCount(String str) {
        int count = 0;
        String vowels = "aeiou";
        
        for (char c : str.toCharArray()) {
            if (vowels.indexOf(c) != -1) {
                count++;
            }
        }
        
        return count;
    }

    exercice2:
    function evenOrOdd(number) {
    return (number & 1) ? "Odd" : "Even";
}
// Test cases
console.log(evenOrOdd(2));     // "Even"
console.log(evenOrOdd(1));     // "Odd"
console.log(evenOrOdd(0));     // "Even"
console.log(evenOrOdd(7));     // "Odd"
console.log(evenOrOdd(-1));    // "Odd"
console.log(evenOrOdd(-2));    // "Even"

exercice3 :
function getMiddle(s) {
    const length = s.length;
    const middle = Math.floor(length / 2);
    
    if (length % 2 === 0) {
        return s.substring(middle - 1, middle + 1);
    } else {
        return s.charAt(middle);
    }
}
// Test cases
console.log(getMiddle("test"));      // "es"
console.log(getMiddle("testing"));   // "t"
console.log(getMiddle("middle"));    // "dd"
console.log(getMiddle("A"));         // "A"
console.log(getMiddle("of"));        // "of"
console.log(getMiddle("hello"));     // "l"

