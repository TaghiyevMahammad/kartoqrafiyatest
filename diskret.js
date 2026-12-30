window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
"id": "diskret",
"name": "Diskret riyaziyyat",
"short": "Diskret riyaziyyat",
"desc": "00992 · Yekun imtahan (EN)",
"pdf": "pdf/diskret-riyaziyyat.pdf",
"questions": [
{
"q": "What is the truth value of the conjunction of two propositions if one is true and the other is false?",
"a": [
"False",
"Both true and false",
"Cannot be determined",
"True",
"Undefined"
]
},
{
"q": "What is the truth value of the disjunction of two propositions if one is true and the other is false?",
"a": [
"True",
"False",
"Undefined",
"Both true and false",
"Cannot be determined"
]
},
{
"q": "If p = 0, q = 1, and r = 1, determine the truth value of (p ∧ q) ∨ r.",
"a": [
"1",
"5",
"4",
"3",
"2"
]
},
{
"q": "If p = 1 and q = 0, what are the truth values of p ∧ q and p ∨ q, respectively?",
"a": [
"0 and 1",
"1 and 0",
"Cannot be determined",
"0 and 0",
"1 and 1"
]
},
{
"q": "When is the disjunction p ∨ q false?",
"a": [
"When both p and q are false",
"When both propositions are true",
"When only p is true",
"When only q is true",
"When at least one proposition is false"
]
},
{
"q": "When is the conjunction p ∧ q true?",
"a": [
"When both p and q are true",
"When at least one proposition is true",
"When p is false and q is true",
"When exactly one proposition is true",
"When both propositions are false"
]
},
{
"q": "Suppose the set (M = { 2, 3, 4, 5, 6,7}) and the predicate (P(x)) is “(x) is even”. What is (E_P) in the set (M)?",
"a": [
"{2, 4, 6}",
"{1, 4, 7}",
"{5, 4, 6}",
"{1, 3, 6}",
"{1, 4, 6}"
]
},
{
"q": "Suppose the set (M = {1, 2, 3, 4, 5, 8}) and the predicate (P(x)) is “(x) is even”. What is (E_P) in the set (M)?",
"a": [
"{2, 4, 8}",
"{2, 4, 5}",
"{1, 4, 8}",
"{2, 3, 8}",
"{1,2, 4, 8}"
]
},
{
"q": "Suppose the set (M = {1, 2, 3, 4, 5, 6}) and the predicate (P(x)) is “(x) is even”. What is (E_P) in the set (M)?",
"a": [
"{2, 4, 6}",
"{2, 3, 6}",
"{1, 4, 6}",
"{1, 3, 6}",
"{2, 4, 5}"
]
},
{
"q": "Suppose the set (M = {2, 4, 5, 7, 8, 11, 13}) and the predicate (P(x)) is “(x) is prime”. What is (E_P) in the set (M)?",
"a": [
"{2, 5, 7, 11, 13}",
"{5, 4, 11, 13}",
"{5, 7, 8, 13}",
"{4,8}",
"{2, 8, 11, 13}"
]
},
{
"q": "In Zhegalkin (mod 2) representation: multiplication of variables corresponds to logical AND, and addition (mod 2) corresponds to which logical operation?",
"a": [
"Exclusive-OR (XOR)",
"neither",
"Logical OR",
"Logical NAND",
"Logical implication"
]
},
{
"q": "[[img:img/diskret/0001.png|412]]",
"a": [
"[[img:img/diskret/0004.png|100]]",
"[[img:img/diskret/0002.png|60]]",
"{1,2,6}",
"[[img:img/diskret/0003.png|115]]",
"[[img:img/diskret/0005.png|100]]"
]
},
{
"q": "Which of the following best describes a Zhegalkin polynomial representation of a Boolean function?",
"a": [
"A sum (mod 2) of square-free monomials (i.e. products of distinct variables)",
"A conjunction of maxterms (CNF)",
"A standard arithmetic polynomial over real numbers",
"neither",
"A disjunction of minterms (DNF)"
]
},
{
"q": "Suppose a Boolean function of three variables is false for exactly 7 input combinations. The PCNF will have how many disjunctive clauses (maxterms)?",
"a": [
"7",
"4",
"2",
"1",
"5"
]
},
{
"q": "Suppose a Boolean function of three variables is false for exactly 6input combinations. The PCNF will have how many disjunctive clauses (maxterms)?",
"a": [
"6",
"1",
"2",
"5",
"4"
]
},
{
"q": "Suppose a Boolean function of three variables is false for exactly 1input combination. The PCNF will have how many disjunctive clauses (maxterms)?",
"a": [
"1",
"5",
"2",
"4",
"3"
]
},
{
"q": "Suppose a Boolean function of three variables is false for exactly 5input combinations. The PCNF will have how many disjunctive clauses (maxterms)?",
"a": [
"5",
"4",
"1",
"2",
"3"
]
},
{
"q": "Suppose a Boolean function of three variables is false for exactly 4 input combinations. The PCNF will have how many disjunctive clauses (maxterms)?",
"a": [
"4",
"1",
"5",
"3",
"2"
]
},
{
"q": "Suppose a Boolean function of three variables is false for exactly two input combinations. The PCNF will have how many disjunctive clauses (maxterms)?",
"a": [
"Two",
"five",
"One",
"three",
"four"
]
},
{
"q": "When converting a general Boolean formula to PCNF via its truth table, what do you do first?",
"a": [
"Identify all rows where the formula outputs 0",
"Identify all rows where it outputs 1",
"Simplify the formula algebraically",
"Neither",
"Convert to PDNF first"
]
},
{
"q": "In constructing PCNF from a truth table, you select all rows where the function’s output is 0 and for each you write a disjunction (OR) of literals — variable if its value is 0, negation if 1. Then you",
"a": [
"Conjoin (AND) all these disjunctions",
"neither",
"Negate the whole expression",
"Disjoin (OR) them",
"Use only one clause"
]
},
{
"q": "In constructing PDNF from a truth table, you select all rows where the function's output is 1 and for each you write a conjunction (AND) of literals. What do you then do with those conjunctions?",
"a": [
"Disjoin (OR) them together",
"Neither",
"Conjoin (AND) them together",
"Negate them all",
"Use only one of them"
]
},
{
"q": "What normal form expresses a Boolean formula as a conjunction of disjunctions (maxterms) involving every variable or its negation?",
"a": [
"PCNF (Principal Conjunctive Normal Form)",
"CNF (general)",
"Neither",
"PDNF",
"DNF (general)"
]
},
{
"q": "What is the canonical form in which a Boolean function is expressed as a disjunction of conjunctions of all variables or their negations?",
"a": [
"PDNF (Principal Disjunctive Normal Form)",
"PCNF",
"Neither",
"DNF (general)",
"CNF (general)"
]
},
{
"q": "To build PDNF from a truth table of a Boolean function, you use:",
"a": [
"All rows where the function output is 1",
"Neither",
"All rows where the function output is 0",
"Only rows where exactly one variable is 1",
"Only rows where all variables are 1"
]
},
{
"q": "PCNF is constructed from which rows of the truth table?",
"a": [
"Rows where the function equals 0",
"Only the first row",
"Neither",
"All rows",
"Rows where the function equals 1"
]
},
{
"q": "PDNF is constructed from which rows of the truth table?",
"a": [
"Rows where the function equals 1",
"All rows",
"Neither",
"Rows where both inputs are 1",
"Rows where the function equals 0"
]
},
{
"q": "What does PCNF (Principal Conjunctive Normal Form) consist of?",
"a": [
"A conjunction of maxterms",
"Neither",
"A disjunction of maxterms",
"A disjunction of minterms",
"A single minterm"
]
},
{
"q": "What does PDNF (Principal Disjunctive Normal Form) consist of?",
"a": [
"A disjunction of minterms",
"Neither",
"A conjunction of minterms",
"A disjunction of maxterm",
"A conjunction of literals with no OR"
]
},
{
"q": "A Boolean function of three variables (x, y, z) has the truth-table output (01111111).Which input assignments are included when constructing the PCNF?",
"a": [
"x=0, y=0, z=0",
"x=1, y=1, z=0",
"x=0, y=1, z=0",
"none",
"x=1, y=0, z=0"
]
},
{
"q": "A Boolean function of three variables (x, y, z) has the truth-table output (1 0 0 0 0 0 0 0).Which input assignments are included when constructing the PDNF?",
"a": [
"x=0, y=0, z=0",
"x=0, y=1, z=0",
"x=0, y=1, z=1",
"x=1, y=1, z=0",
"x=1, y=0, z=0"
]
},
{
"q": "A Boolean function of two variables x,yx, yx,y has the truth-table output (0 111) Which input assignments are included when constructing the PCNF?",
"a": [
"x=0, y=0",
"x=1, y=0",
"Neither",
"x=1, y=1",
"x=0, y=1"
]
},
{
"q": "A Boolean function of two variables x,yx, yx,y has the truth-table output (1 0 0 1) Which input assignments are included when constructing the PDNF?",
"a": [
"x=0,y=0 and x=1, y=1",
"none",
"x=0, y=0 and x=0, y=1",
"x=0,y=0 and x=1, y=0",
"x=0,y=1 and x=1, y=0"
]
},
{
"q": "A Boolean function of two variables x,yx, yx,y has the truth-table output (1 0 0 0) Which input assignments are included when constructing the PDNF?",
"a": [
"x=0, y=0",
"Neither",
"x=1 y=0",
"x=1, y=1",
"x=0, y=1"
]
},
{
"q": "Find the derivative of the function f(x,y)= 1",
"a": [
"0",
"1",
"4",
"3",
"2"
]
},
{
"q": "Find the derivative of the function f(x,y)=c, where c is a constant.",
"a": [
"0",
"4c",
"1",
"2c",
"3c"
]
},
{
"q": "Compute the result of the Boolean AND of 1 and 1.",
"a": [
"1",
"4",
"3",
"2",
"0"
]
},
{
"q": "Determine the truth value of 0 AND 0.",
"a": [
"0",
"1",
"2",
"3",
"4"
]
},
{
"q": "What is the Boolean conjunction of 1 and 1?",
"a": [
"1",
"0",
"4",
"3",
"2"
]
},
{
"q": "Determine the logical AND of 1 and 0.",
"a": [
"0",
"4",
"1",
"2",
"5"
]
},
{
"q": "Find the conjunction of 0 and 0",
"a": [
"0",
"1",
"2",
"3",
"4"
]
},
{
"q": "Evaluate the result of the OR operation on 1 and 1.",
"a": [
"1",
"0",
"4",
"3",
"2"
]
},
{
"q": "Evaluate the result of the OR operation on 0 and 1.",
"a": [
"1",
"2",
"4",
"0",
"3"
]
},
{
"q": "Evaluate the logical disjunction for the values 1, 1 and 1.",
"a": [
"1",
"2",
"0",
"4",
"3"
]
},
{
"q": "Evaluate the logical disjunction for the values 0, 1 and 0.",
"a": [
"1",
"3",
"4",
"2",
"0"
]
},
{
"q": "Evaluate the logical disjunction for the values 0, 1 and 1.",
"a": [
"1",
"0",
"3",
"4",
"2"
]
},
{
"q": "Evaluate the logical disjunction for the values 0 and 1.",
"a": [
"1",
"0",
"3",
"2",
"4"
]
},
{
"q": "Determine the logical OR of 1 and 0.",
"a": [
"1",
"0",
"3",
"4",
"2"
]
},
{
"q": "Compute the disjunction of 0 and 0.",
"a": [
"0",
"1",
"4",
"2",
"3"
]
},
{
"q": "Determine the logical OR of 1 and 1.",
"a": [
"1",
"2",
"4",
"3",
"0"
]
},
{
"q": "Find the negation of 0",
"a": [
"1",
"0",
"3",
"-1",
"2"
]
},
{
"q": "Find the negation of 1",
"a": [
"0",
"-1",
"3",
"2",
"1"
]
},
{
"q": "Find the disjunction of 1 and 1",
"a": [
"1",
"3",
"0",
"2",
"-1"
]
},
{
"q": "Find the disjunction of 0 and 0",
"a": [
"0",
"2",
"3",
"-1",
"1"
]
},
{
"q": "Find the disjunction of 0 and 1",
"a": [
"1",
"2",
"0",
"3",
"-`"
]
},
{
"q": "A is called a false statement if it is true, and  a true statement if it is false.",
"a": [
"negation",
"equivalence",
"conjunction",
"implication",
"disjunction"
]
},
{
"q": "Which logical operation corresponds to the negation of the conjunction of two considerations?",
"a": [
"Scheffer stroke",
"implication",
"disjunction",
"Pierce arrow",
"equivalence"
]
},
{
"q": "Find 0^0^1",
"a": [
"0",
"4",
"3",
"2",
"1"
]
},
{
"q": "Find 1^1",
"a": [
"1",
"3",
"0",
"2",
"4"
]
},
{
"q": "Find 0^1",
"a": [
"0",
"2",
"1",
"3",
"4"
]
},
{
"q": "Find 0^0",
"a": [
"0",
"1",
"3",
"-1",
"2"
]
},
{
"q": "[[img:img/diskret/0006.png|435]]",
"a": [
"[[img:img/diskret/0010.png|82]]",
"[[img:img/diskret/0007.png|82]]",
"(0001)",
"[[img:img/diskret/0008.png|84]]",
"[[img:img/diskret/0009.png|81]]"
]
},
{
"q": "[[img:img/diskret/0011.png|420]]",
"a": [
"none of them",
"bijection",
"surjection",
"inverse function",
"injection"
]
},
{
"q": "[[img:img/diskret/0012.png|435]]",
"a": [
"none of them",
"inverse function",
"injection",
"bijection",
"surjection"
]
},
{
"q": "[[img:img/diskret/0013.png|394]]",
"a": [
"none of them",
"inverse function",
"injection",
"bijection",
"surjection"
]
},
{
"q": "Find the power of the Cartesian product X*Y for sets X={1,2,3,4} and Y={a,b}",
"a": [
"8",
"4",
"7",
"6",
"5"
]
},
{
"q": "Find the union of {1,2,3} and {2}",
"a": [
"{1,2,3}",
"{3}",
"{1,3}",
"{1}",
"{1,2}"
]
},
{
"q": "What is the result of the difference A - B if A = {1, 2, 3} and B = {2, 3, 4}?",
"a": [
"{1}",
"{1, 4}",
"{4}",
"{2, 3}",
"empty set"
]
},
{
"q": "Which of the following sets contains all the possible subsets of {a, b}?",
"a": [
"{empty set, {a}, {b}, {a, b}}",
"{a, b, ab}",
"{{a, b}, {ab}}",
"{{a}, {b}, {ab}}",
"{a, b}"
]
},
{
"q": "What is the union of the sets {1, 2} and {3, 4}?",
"a": [
"{1, 2, 3, 4}",
"{1, 3}",
"{2, 4}",
"{1, 2}",
"empty set"
]
},
{
"q": "What is the result of the symmetric difference of {1, 2, 3} and {2, 3, 4}?",
"a": [
"{1, 4}",
"{1, 2, 3, 4}",
"{2, 4}",
"empty set",
"{2, 3}"
]
},
{
"q": "Which of the following sets is equal to the set of all subsets of the set {1, 2}?",
"a": [
"{empty set, {1}, {2}, {1, 2}}",
"{{1}, {2}, {3}}",
"{1, 2, 3}",
"{{1}, {2}}",
"{1, 2}"
]
},
{
"q": "If A = {1, 2, 3} and B = {3, 4, 5}, what is the union of A and B?",
"a": [
"1, 2, 3, 4, 5",
"1, 2, 4",
"2, 4",
"3, 4",
"1, 3, 5"
]
},
{
"q": "Which of the following is the set of all subsets of A = {1, 2}?",
"a": [
"{empty set, 1, 2, {1, 2}}",
"{1, 2}",
"{1, 2, {1, 2}}",
"{empty set, 1, 2}",
"{1, 2, 3}"
]
},
{
"q": "Let A = {2, 4, 6, 8} and B = {1, 3, 5, 7}. What is A ∩ B?",
"a": [
"empty set",
"1, 2, 4",
"7, 8",
"3, 5",
"2, 4"
]
},
{
"q": "If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, what is the union of A and B?",
"a": [
"1, 2, 3, 4, 5, 6",
"3, 4",
"1, 2",
"3, 4, 5",
"5, 6"
]
},
{
"q": "Which of the following sets is the power set of A = {x, y}?",
"a": [
"{empty set, x, y, {x, y}}",
"{empty set, {x}, {y}}",
"{x, y}",
"{x, y, x, y}",
"{x, y, xy}"
]
},
{
"q": "Let A = {1, 2, 3} and B = {4, 5, 6}. What is A ∩ B?",
"a": [
"empty set",
"3, 4",
"4, 5",
"1, 2, 3",
"1, 2"
]
},
{
"q": "Which of the following represents the set of all subsets of the set A = {x, y, z}?",
"a": [
"empty set, x, y, z, {x, y}, {x, z}, {y, z}, {x, y, z}",
"x, y, z, {x, y}",
"{x, y, z}",
"x, y, z",
"x, y, z, {x, y, z}"
]
},
{
"q": "Let A = {1, 3, 5} and B = {2, 3, 6}. What is A ∩ B?",
"a": [
"3",
"2, 6",
"1, 3, 5",
"empty set",
"1, 5"
]
},
{
"q": "5! is equal to",
"a": [
"120",
"6",
"4",
"3",
"55"
]
},
{
"q": "6! is equal to",
"a": [
"720",
"3",
"32",
"34",
"2"
]
},
{
"q": "How many ways can 9 books be placed? Let the 4 identical books be side by side.",
"a": [
"6!",
"24",
"4!",
"9!",
"5!"
]
},
{
"q": "How many ways can 9 books be placed? Let the 5 identical books be side by side.",
"a": [
"5!",
"4",
"[[img:img/diskret/0014.png|22]]",
"24",
"9!"
]
},
{
"q": "How many ways can10 books be placed? Let the 4 identical books be side by side.",
"a": [
"7!",
"[[img:img/diskret/0015.png|22]]",
"10!",
"4!",
"24"
]
},
{
"q": "How many ways can 11 books be placed? Let the 4 identical books be side by side.",
"a": [
"8!",
"11!",
"24",
"4!",
"[[img:img/diskret/0016.png|30]]"
]
},
{
"q": "How many ways can 12 books be placed? Let the 4 identical books be side by side.",
"a": [
"9!",
"24",
"4!",
"12!",
"[[img:img/diskret/0017.png|21]]"
]
},
{
"q": "How many ways can 13 books be placed? Let the 4 identical books be side by side.",
"a": [
"10!",
"24",
"9!",
"[[img:img/diskret/0018.png|29]]",
"4!"
]
},
{
"q": "How many ways can 10 books be placed? Let the 5 identical books be side by side.",
"a": [
"6!",
"24",
"5!",
"10!",
"[[img:img/diskret/0019.png|22]]"
]
},
{
"q": "How many ways can10 books be placed? Let the 6 identical books be side by side.",
"a": [
"5!",
"24",
"[[img:img/diskret/0020.png|23]]",
"6!",
"10!"
]
},
{
"q": "How many ways can10 books be placed? Let the 3 identical books be side by side.",
"a": [
"8!",
"24",
"[[img:img/diskret/0021.png|21]]",
"3!",
"10!"
]
},
{
"q": "How many ways can 12 books be placed? Let the 5 identical books be side by side.",
"a": [
"8!",
"24",
"[[img:img/diskret/0022.png|24]]",
"5!",
"12!",
"[[img:img/diskret/0023.png|24]]"
]
},
{
"q": "How many ways can 12 books be placed? Let the 6 identical  books be side by side.",
"a": [
"7!",
"12!",
"24",
"6!",
"[[img:img/diskret/0024.png|24]]"
]
},
{
"q": "n articles are arranged in such a way that 2 particular articles never come together. The number of such arrangements is",
"a": [
"(n-2)(n-1)!",
"0",
"1",
"n",
"-1"
]
},
{
"q": "How many ways can you arrange the digits of the number 112244?",
"a": [
"90",
"68",
"65",
"45",
"23"
]
},
{
"q": "How many different ways can you arrange the digits of the number 1016?",
"a": [
"12",
"212",
"213",
"214",
"211"
]
},
{
"q": "How many different ways can you arrange the digits of the number 1012?",
"a": [
"12",
"8",
"7",
"5",
"9"
]
},
{
"q": "How many different ways can you arrange the digits of the number 1014?",
"a": [
"12",
"99",
"95",
"97",
"98"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2029?",
"a": [
"12",
"65",
"46",
"87",
"34"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2026?",
"a": [
"12",
"1,404,00",
"1,404",
"1,404,",
"1,404,0"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2023?",
"a": [
"12",
"30,031",
"30,034",
"30,032",
"30,033"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2824?",
"a": [
"12",
"57364",
"235364",
"23456",
"432534"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2324?",
"a": [
"12",
"87",
"76",
"43",
"65"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01010001)",
"(11111001)",
"(11110001)",
"(11010001)",
"(10010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01110101)",
"(11111001)",
"(11110001)",
"(11010001)",
"(10010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01100101)",
"(11110001)",
"(11111001)",
"(11010001)",
"(10010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01000101)",
"(11111001)",
"(10010001)",
"(11110001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00001101)",
"(11010001)",
"(10010001)",
"(11110001)",
"(11111001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00011001)",
"(11111001)",
"(10010001)",
"(11010001)",
"(11110001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00110001)",
"(11010001)",
"(11111001)",
"(10010001)",
"(11110001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01000001)",
"(11111001)",
"(11110001)",
"(11010001)",
"(10010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00100001)",
"(11111001)",
"(11110001)",
"(11010001)",
"(10010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00010001)",
"(10010001)",
"(11111001)",
"(11110001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00000101)",
"(11111001)",
"(11110001)",
"(10010001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01010101)",
"(11111001)",
"(10010001)",
"(11110001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01111111)",
"(11111001)",
"(11110001)",
"(11010001)",
"(10010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01111101)",
"(11111001)",
"(11010001)",
"(11110001)",
"(10010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01111001)",
"(11111001)",
"(11110001)",
"(11010001)",
"(10010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01110001)",
"(11110001)",
"(11111001)",
"(10010001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01100001)",
"(11110001)",
"(11111001)",
"(10010001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01000001)",
"(10010001)",
"(11111001)",
"(11110001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01000011)",
"(10010001)",
"(11110001)",
"(11111001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01000111)",
"(10010001)",
"(11111001)",
"(11110001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01001111)",
"(11111001)",
"(11110001)",
"(11010001)",
"(10010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01011111)",
"(11111001)",
"(11110001)",
"(10010001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(01111111)",
"(11111001)",
"(10010001)",
"(11010001)",
"(11110001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00010001)",
"(11111011)",
"(11111001)",
"(11110001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00111111)",
"(11111001)",
"(10010001)",
"(11010001)",
"(11110001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00011111)",
"(10010001)",
"(11110001)",
"(11111001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00001111)",
"(10010001)",
"(11111001)",
"(11110001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00000111)",
"(11110001)",
"(11111001)",
"(10010001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00000011)",
"(11111001)",
"(11110001)",
"(10010001)",
"(11010001)"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00000001)",
"(11111001)",
"(10010001)",
"(11010001)",
"(11110001)"
]
},
{
"q": "Consider f(x,y,z) = (11100001). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is not in either T0 or T1",
"There is no correct answer.",
"f is in T0 but f is not in T1",
"f is in both T0 and T1"
]
},
{
"q": "Consider f(x,y,z) = (11110001). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is not in either T0 or T1",
"f is in T0 but f is not in T1",
"f is in both T0 and T1",
"There is no correct answer."
]
},
{
"q": "Consider f(x,y,z) = (11100011). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is in both T0 and T1",
"There is no correct answer.",
"f is not in either T0 or T1",
"f is in T0 but f is not in T1"
]
},
{
"q": "Consider f(x,y,z) = (11000111). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is not in either T0 or T1",
"f is in both T0 and T1"
]
},
{
"q": "Consider f(x,y,z) = (10001111). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is in both T0 and T1",
"f is not in either T0 or T1",
"There is no correct answer.",
"f is in T0 but f is not in T1"
]
},
{
"q": "Consider f(x,y,z) = (10011111). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"There is no correct answer.",
"f is in T0 but f is not in T1",
"f is in both T0 and T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider f(x,y,z) = (11001111). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"There is no correct answer.",
"f is in both T0 and T1",
"f is not in either T0 or T1",
"f is in T0 but f is not in T1"
]
},
{
"q": "Consider f(x,y,z) = (11100111). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is in both T0 and T1",
"f is in T0 but f is not in T1",
"f is not in either T0 or T1",
"There is no correct answer."
]
},
{
"q": "Consider f(x,y,z) = (11110011). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is in both T0 and T1",
"There is no correct answer.",
"f is in T0 but f is not in T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider f(x,y,z) = (11111001). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is not in either T0 or T1",
"f is in both T0 and T1"
]
},
{
"q": "Consider f(x,y,z) = (11111101). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is not in either T0 or T1",
"f is in T0 but f is not in T1",
"f is in both T0 and T1",
"There is no correct answer."
]
},
{
"q": "Consider f(x,y,z) = (11111011). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"There is no correct answer.",
"f is in T0 but f is not in T1",
"f is in both T0 and T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider f(x,y,z) = (11110111). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is in T0 but f is not in T1",
"f is in both T0 and T1",
"f is not in either T0 or T1",
"There is no correct answer."
]
},
{
"q": "Consider f(x,y,z) = (11101111). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is in both T0 and T1",
"There is no correct answer.",
"f is not in either T0 or T1",
"f is in T0 but f is not in T1"
]
},
{
"q": "Consider f(x,y,z) = (11011111). Which of the following is correct?",
"a": [
"f is not in either T0 or T1",
"f is in T0 but f is not in T1",
"f is in both T0 and T1",
"f is not in T0  but f is in T1",
"There is no correct answer."
]
},
{
"q": "Consider f(x,y,z) = (10111111). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"There is no correct answer.",
"f is not in either T0 or T1",
"f is in T0 but f is not in T1",
"f is in both T0 and T1"
]
},
{
"q": "4.Consider f(x,y,z) = (11111111). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is not in either T0 or T1",
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is in both T0 and T1"
]
},
{
"q": "Consider f(x,y,z) = (11011111). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is in T0 but f is not in T1",
"f is not in either T0 or T1",
"f is in both T0 and T1",
"There is no correct answer."
]
},
{
"q": "Consider f(x,y,z) = (11010111). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is in both T0 and T1",
"There is no correct answer.",
"f is not in either T0 or T1",
"f is in T0 but f is not in T1"
]
},
{
"q": "Consider f(x,y,z) = (11010101). Which of the following is correct?",
"a": [
"f is not in T0  but f is in T1",
"f is in both T0 and T1",
"f is not in either T0 or T1",
"There is no correct answer.",
"f is in T0 but f is not in T1"
]
},
{
"q": "Consider (f(x,y,z) = (01010100)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is not in either T0 or T1",
"f is not in T0  but f is in T1",
"f is in both T0 and T1"
]
},
{
"q": "Consider (f(x,y,z) = (00101110)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"f is in both T0 and T1",
"There is no correct answer.",
"f is not in either T0 or T1",
"f is not in T0  but f is in T1"
]
},
{
"q": "Consider (f(x,y,z) = (01010010)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"f is not in T0  but f is in T1",
"f is not in either T0 or T1",
"f is in both T0 and T1",
"There is no correct answer."
]
},
{
"q": "Consider (f(x,y,z) = (00001110)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"f is not in T0  but f is in T1",
"There is no correct answer.",
"f is not in either T0 or T1",
"f is in both T0 and T1"
]
},
{
"q": "Consider (f(x,y,z) = (00100110)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is not in T0  but f is in T1",
"f is in both T0 and T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider (f(x,y,z) = (01001010)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"f is not in either T0 or T1",
"There is no correct answer.",
"f is in both T0 and T1",
"f is not in T0  but f is in T1"
]
},
{
"q": "Consider (f(x,y,z) = (00010010)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"f is not in T0  but f is in T1",
"There is no correct answer.",
"f is in both T0 and T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider (f(x,y,z) = (00110100)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is not in either T0 or T1",
"f is in both T0 and T1",
"f is not in T0  but f is in T1"
]
},
{
"q": "Consider (f(x,y,z) = (01000110)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"f is not in either T0 or T1",
"f is not in T0  but f is in T1",
"There is no correct answer.",
"f is in both T0 and T1"
]
},
{
"q": "Consider (f(x,y,z) = (00011010)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"f is not in either T0 or T1",
"There is no correct answer.",
"f is not in T0  but f is in T1",
"f is in both T0 and T1"
]
},
{
"q": "Consider (f(x,y,z) = (00101010)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is in both T0 and T1",
"f is not in T0  but f is in T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider (f(x,y,z) = (01001100)). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"f is not in either T0 or T1",
"There is no correct answer.",
"f is in both T0 and T1",
"f is not in T0  but f is in T1"
]
},
{
"q": "Consider f(x,y,z) = (00010110). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"f is in both T0 and T1",
"There is no correct answer.",
"f is not in T0  but f is in T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider f(x,y,z) = (00110010). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is not in T0  but f is in T1",
"f is in both T0 and T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider f(x,y,z) = (01010110). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"f is not in either T0 or T1",
"There is no correct answer.",
"f is not in T0  but f is in T1",
"f is in both T0 and T1"
]
},
{
"q": "Consider f(x,y,z) = (00111010). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is not in T0  but f is in T1",
"f is in both T0 and T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider ((x,y,z) = (00011100).Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is in both T0 and T1",
"f is not in T0  but f is in T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider f(x,y,z) = (01001010).Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"f is in both T0 and T1",
"There is no correct answer.",
"f is not in T0  but f is in T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider f(x,y,z) = (00101100). Which of the following is correct?",
"a": [
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is in both T0 and T1",
"f is not in T0  but f is in T1",
"f is not in either T0 or T1"
]
},
{
"q": "Consider the Boolean function f(x,y,z) = (01011100). Which of the following statements is correct?",
"a": [
"f is in T0 but f is not in T1",
"There is no correct answer.",
"f is not in T0  but f is in T1",
"f is not in either T0 or T1",
"f is in both T0 and T1"
]
},
{
"q": "Suppose that M = {5, 6, 9, 12, 20, 25, 30} and the predicate P(x) is the predicate \"x is divisible by 3\". Then what is E in the set M?",
"a": [
"E = {6, 9, 12, 30}",
"E = {9, 12, 20}",
"E = {5, 20, 25}",
"E = M",
"E ="
]
},
{
"q": "Suppose that M = {1, 3, 4, 8, 15, 16, 21} and the predicate P(x) is the predicate \"x is a multiple of 4\". Then what is E in the set M?",
"a": [
"E = {4, 8, 16}",
"E =",
"E = {1, 3, 15, 21}",
"E = M",
"E = {8, 16, 21}"
]
},
{
"q": "Suppose that M = {2, 4, 5, 9, 11, 12, 18} and the predicate P(x) is the predicate \"x > 10\". Then what is E in the set M?",
"a": [
"E = {11, 12, 18}",
"E = {2, 4, 5}",
"E = {9, 11}",
"E =",
"E = M"
]
},
{
"q": "Suppose that M = {1, 2, 3, 6, 7, 10, 34, 14} and the predicate P(x) is the predicate \"x is an even number\". Then what is E in the set M?",
"a": [
"E = {2, 6, 10, 34, 14}",
"E = {1, 2, 6, 7}",
"E = M",
"E =",
"E = {1, 3, 7}"
]
},
{
"q": "[[img:img/diskret/0025.png|436]]",
"a": [
"[[img:img/diskret/0029.png|79]]",
"[[img:img/diskret/0026.png|90]]",
"[[img:img/diskret/0027.png|62]]",
"[[img:img/diskret/0028.png|114]]",
"[[img:img/diskret/0030.png|99]]"
]
},
{
"q": "[[img:img/diskret/0031.png|435]]",
"a": [
"[[img:img/diskret/0033.png|120]]",
"[[img:img/diskret/0032.png|137]]",
"{12,14}",
"[[img:img/diskret/0034.png|120]]",
"[[img:img/diskret/0035.png|71]]"
]
},
{
"q": "If A = {x | x is an even number between 1 and 10} and B = {x | x is a number divisible by 3 between 1 and 10}, what is A ∩ B?",
"a": [
"6",
"2, 4, 6, 8, 10",
"2, 4",
"4, 8",
"3, 6, 9"
]
},
{
"q": "Which of the following sets is the complement of A = {1, 2, 3} in the universal set U = {1, 2, 3, 4, 5}?",
"a": [
"4, 5",
"1, 2, 3",
"2, 4",
"1, 2",
"3"
]
},
{
"q": "If A = {1, 2, 3} and B = {2, 3, 4}, what is A ∪ B\\A?",
"a": [
"4",
"1",
"2, 3",
"1, 2",
"2, 3, 4"
]
},
{
"q": "If A = {1, 2, 3} and B = {3, 4, 5}, what is the symmetric difference A Δ B?",
"a": [
"1, 2, 4, 5",
"1, 2",
"3, 4",
"1, 2, 3, 4",
"3"
]
},
{
"q": "If A = {1, 2, 3} and B = {3, 4, 5}, what is A\\B?",
"a": [
"1, 2",
"3",
"3, 5",
"1, 2, 4, 5",
"4, 5"
]
},
{
"q": "If A = {a, b, c, d} and B = {c, d, e, f}, what is A ∩ B?",
"a": [
"c, d",
"c, e",
"a, b, c, d",
"e, f",
"a, b"
]
},
{
"q": "Let A = {x | x is a natural number less than 10} and B = {x | x is an even number less than 10}. What is A ∩ B?",
"a": [
"2, 4, 6, 8",
"2, 4, 6",
"1, 2, 3, 4, 5, 6, 7, 8, 9",
"3, 5, 7, 9",
"2, 3, 5"
]
},
{
"q": "Let A = {1, 2, 3} and B = {2, 3, 4}. Which of the following is true?",
"a": [
"A ∩ B = 2,3",
"A ∩ B = 2,3,4",
"A  B",
"A = empty set",
"A = B"
]
},
{
"q": "If A = {a, b, c} and B = {a, c, d}, what is A ∩ B?",
"a": [
"a, c",
"c, d",
"b, d",
"a, b, c",
"a, b"
]
},
{
"q": "Which of the following sets is a subset of A = {1, 2, 3, 4}?",
"a": [
"1, 2",
"6, 7",
"3, 5",
"5",
"2, 4, 5"
]
},
{
"q": "Let A = {1, 2, 3} and B = {3, 4, 5}. What is the difference A\\B?",
"a": [
"1, 2",
"3",
"3, 4",
"1, 2, 4, 5",
"4, 5"
]
},
{
"q": "If A = {x | x is a prime number less than 10} and B = {2, 3, 5, 7}, what is the union of sets A and B?",
"a": [
"2, 3, 5, 7",
"2, 3, 5, 7, 11",
"3, 5, 7",
"2, 5",
"2, 3, 5, 7, 10"
]
},
{
"q": "Let A = {2, 4, 6} and B = {4, 5, 6}. What is the intersection of sets A and B?",
"a": [
"4, 6",
"4, 5",
"2, 4, 6",
"5",
"1, 2"
]
},
{
"q": "Let A = {1, 2, 3} and B = {3, 4, 5}. What is the union of sets A and B?",
"a": [
"1, 2, 3, 4, 5",
"2, 3",
"5",
"3, 4",
"1, 2"
]
},
{
"q": "What does the symbol \"∩\" represent in set theory?",
"a": [
"Intersection",
"Complement",
"Subset",
"Union",
"Difference"
]
},
{
"q": "Which set operation finds the elements in either of two sets but not both?",
"a": [
"Symmetric difference",
"Complement",
"Union",
"Intersection",
"Difference"
]
},
{
"q": "Which of the following describes a set with no elements",
"a": [
"The empty set",
"The universal set",
"An infinite set",
"A singleton set",
"A finite set"
]
},
{
"q": "Which of the following sets is infinite?",
"a": [
"The set of natural numbers",
"The set of prime numbers less than 20",
"The set of months in a year",
"The set of days of the week",
"The set of even numbers less than 10"
]
},
{
"q": "What is the Cartesian product of two sets A = {1, 2} and B = {x, y}?",
"a": [
"{(1, x), (1, y), (2, x), (2, y)}",
"{(1, y)}",
"{(1, y), (2, x)}",
"{(1, x)}",
"{(1, 2), (x, y)}"
]
},
{
"q": "If A = {1, 2, 3} and B = {3, 4, 5}, what is A ∩ B?",
"a": [
"{3}",
"{1, 2}",
"{4, 5}",
"{1, 2, 3, 4, 5}"
]
},
{
"q": "Which of the following operations finds all elements in either of two sets?",
"a": [
"Union",
"Cartesian product",
"Intersection",
"Difference",
"Complement"
]
},
{
"q": "Which of the following represents a proper subset?",
"a": [
"A subset of a set that is not equal to the set",
"A set that is identical to the universal set",
"A set with no elements",
"A set that contains only one element of another set",
"A subset that contains all elements of the set"
]
},
{
"q": "Which of the following is a correct description of a universal set?",
"a": [
"A set that contains all elements under consideration",
"A set with only odd numbers",
"A set that contains only even numbers",
"A set with only one element",
"A set with no elements"
]
},
{
"q": "Which of the following is true about the union of two disjoint sets?",
"a": [
"Their union contains all elements from both sets",
"Their union contains elements not present in either set",
"Their union is empty",
"Their union contains only elements from one of the sets",
"Their union is equal to the empty set"
]
},
{
"q": "If A is a subset of B, which statement is true?",
"a": [
"Every element of A is also an element of B",
"A and B are equal",
"Every element of B is also an element of A",
"A and B are disjoint",
"A contains no elements"
]
},
{
"q": "What is the power set of a set?",
"a": [
"The set of all subsets of the original set",
"The set of elements not in the set",
"The set of elements that appear an even number of times",
"The set of all elements in the set",
"The set of all unique elements"
]
},
{
"q": "What does the complement of a set A represent?",
"a": [
"All elements not in A",
"The union of A and B",
"The difference between A and B",
"All elements in A",
"All elements in both A and B"
]
},
{
"q": "Which of the following sets is always a subset of any set?",
"a": [
"The empty set",
"The set of integers",
"The set of natural numbers",
"The set of real numbers",
"The universal set"
]
},
{
"q": "What does the intersection of two sets represent?",
"a": [
"Elements common to both sets",
"Elements not in both sets",
"Elements that are in only one set",
"Elements in either set",
"Elements that are in neither set"
]
},
{
"q": "Which of the following is a basic operation in set theory?",
"a": [
"Union",
"Multiplication",
"Subtraction",
"Division",
"Addition"
]
},
{
"q": "What does the union of two sets represent?",
"a": [
"The elements that are in either one of the sets or in both.",
"The elements that are only in Set A.",
"The elements that are only in Set B.",
"The elements that are in Set A but not in Set B.",
"The common elements of both sets."
]
},
{
"q": "Which statement is true about the intersection of two sets?",
"a": [
"The intersection contains elements that are in both sets.",
"The intersection contains elements that are only in one of the sets.",
"The intersection contains all elements in either set.",
"The intersection contains all elements from both sets, except the common ones.",
"The intersection is always the same as the union."
]
},
{
"q": "Which of the following best describes the difference between the union and the intersection of two sets?",
"a": [
"The union contains all elements from both sets, while the intersection contains only the elements common to both sets.",
"The union contains all elements from the second set, and the intersection contains elements from neither set.",
"The union contains elements only from the first set, and the intersection contains elements only from the second set.",
"The union and intersection are the same.",
"The union contains only unique elements, and the intersection contains elements repeated twice."
]
},
{
"q": "Which of the following best describes the intersection of Set A and Set B?",
"a": [
"The elements that are in both Set A and Set B.",
"The elements that are in Set A or in Set B, but not both.",
"The elements that are in Set A or in Set B, but not necessarily both.",
"The elements that are in Set A and not in Set B.",
"The elements that are only in Set A."
]
},
{
"q": "Which of the following statements describes the union of two sets, Set A and Set B?",
"a": [
"The elements that are in Set A, or in Set B, or in both.",
"The elements that are in both Set A and Set B.",
"The elements that are in neither Set A nor Set B.",
"The elements that are in Set A, but not in Set B.",
"The elements that are in Set A, or in Set B, but not both."
]
},
{
"q": "If Set A contains the numbers {1, 2, 3} and Set B contains the numbers {3, 4, 5}, what is the union of Set A and Set B?",
"a": [
"{1, 2, 3, 4, 5}",
"{1, 2, 3}",
"{1, 2}",
"{1, 2, 4, 5}",
"{3, 4, 5} Let: 1: \"The phone is charged.\""
]
},
{
"q": "2: \"I can use the phone.\" Choose the correct answer for the statement: \"If the phone is charged, then I can use the phone.\"",
"a": [
"1 implies 2",
"2",
"1",
"1 and 2",
"2 implies 1 Let: 1: \"I get good grades.\""
]
},
{
"q": "2: \"I study hard.\" Choose the correct answer for the statement: \"If I get good grades, then I study hard.\"",
"a": [
"1 implies 2",
"1",
"2 implies 1",
"1 and 2",
"2 Let: 1: \"It is night.\""
]
},
{
"q": "2: \"The lights are on.\" Choose the correct answer for the statement: \"If it is night, then the lights are on.\"",
"a": [
"1 implies 2",
"2",
"1",
"1 and 2",
"2 implies 1 Let: 1: \"She is a student.\""
]
},
{
"q": "2: \"She has a student ID.\" Choose the correct answer for the statement: \"If she is a student, then she has a student ID.\"",
"a": [
"1 implies 2 Let: 1: \"The alarm rings.\"",
"2 implies 1",
"2",
"1",
"1 and 2"
]
},
{
"q": "2: \"I wake up.\" Choose the correct answer for the statement: \"If the alarm rings, then I wake up.\"",
"a": [
"1 implies 2",
"2 implies 1",
"1",
"2",
"1 and 2 Let: 1: \"She eats breakfast.\""
]
},
{
"q": "2: \"She is not hungry.\" Choose the correct answer for the statement: \"If she eats breakfast, then she is not hungry.\"",
"a": [
"1 implies 2",
"2",
"2 implies 1",
"1 and 2",
"1 Let: 1: \"It is sunny.\""
]
},
{
"q": "2: \"I will go for a walk.\" Choose the correct answer for the statement: \"If it is sunny, then I will go for a walk.\"",
"a": [
"1 implies 2",
"2",
"1 and 2",
"2 implies 1",
"1 Let: 1: \"I eat vegetables.\""
]
},
{
"q": "2: \"I am healthy.\" Choose the correct answer for the statement: \"If I eat vegetables, then I am healthy.\"",
"a": [
"1 implies 2",
"2",
"1",
"2 implies 1",
"1 and 2 Let: 1: \"I study for the test.\""
]
},
{
"q": "2: \"I pass the test.\" Choose the correct answer for the statement: \"If I study for the test, then I pass the test.\"",
"a": [
"1 implies 2",
"2",
"2 implies 1",
"1 and 2",
"1 Let: 1: \"It is raining.\""
]
},
{
"q": "2: \"The ground is wet.\" Choose the correct answer for the statement: \"If it is raining, then the ground is wet.\"",
"a": [
"1 implies 2",
"1",
"2 implies 1",
"1 and 2",
"1 or 2 Let: 1: \"I have coffee.\""
]
},
{
"q": "2: \"I have tea.\" Choose the correct answer for the statement: \"I have either coffee or tea.\"",
"a": [
"1 or 2 Let: 1: \"The restaurant is open.\"",
"2",
"1",
"neither 1 nor 2",
"1 and 2"
]
},
{
"q": "2: \"The restaurant is closed.\" Choose the correct answer for the statement: \"The restaurant is either open or closed.\"",
"a": [
"1 or 2",
"neither 1 nor 2",
"1 and 2",
"2",
"1 Let: 1: \"It is daytime.\""
]
},
{
"q": "2: \"It is cloudy.\" Choose the correct answer for the statement: \"It is either daytime or cloudy.\"",
"a": [
"1 or 2",
"2",
"1 and 2",
"neither 1 nor 2",
"1 Let: 1: \"I have finished my project.\""
]
},
{
"q": "2: \"I have completed my tasks.\" Choose the correct answer for the statement: \"I have either finished my project or completed my tasks.\"",
"a": [
"1 or 2",
"2",
"1 and 2",
"neither 1 nor 2",
"1 Let: 1: \"The weather is sunny.\""
]
},
{
"q": "2: \"The weather is warm.\" Choose the correct answer for the statement: \"The weather is either sunny or warm.\"",
"a": [
"1 or 2",
"2",
"1",
"neither 1 nor 2",
"1 and 2 Let: 1: \"I am reading a book.\""
]
},
{
"q": "2: \"I am watching a movie.\" Choose the correct answer for the statement: \"I am either reading a book or watching a movie.\"",
"a": [
"1 or 2",
"2",
"1",
"neither 1 nor 2",
"1 and 2 Let: 1: \"I am going to the gym.\""
]
},
{
"q": "2: \"I am going for a run.\" Choose the correct answer for the statement: \"I am either going to the gym or going for a run.\"",
"a": [
"1 or 2",
"1",
"1 and 2",
"neither 1 nor 2",
"2 Let: 1: \"The movie is interesting.\""
]
},
{
"q": "2: \"The movie is funny.\" Choose the correct answer for the statement: \"The movie is either interesting or funny.\"",
"a": [
"1 or 2 Let: 1: \"She is at home.\"",
"2",
"1",
"neither 1 nor 2",
"1 and 2"
]
},
{
"q": "2: \"She is at work.\" Choose the correct answer for the statement: \"She is either at home or at work.\"",
"a": [
"1 or 2 Let: 1: \"It is raining.\"",
"1",
"2",
"neither 1 nor 2",
"1 and 2"
]
},
{
"q": "2: \"It is snowing.\" Choose the correct answer for the statement: \"It is either raining or snowing.\"",
"a": [
"1 or 2 Let: 1: \"She is reading a book.\"",
"2",
"1",
"neither 1 nor 2",
"1 and 2"
]
},
{
"q": "2: \"She is drinking coffee.\" Choose the correct answer for the statement: \"She is both reading a book and drinking coffee.\"",
"a": [
"1 and 2",
"2",
"1",
"1 or 2",
"neither 1 nor 2 Let: 1: \"The car is clean.\""
]
},
{
"q": "2: \"The car is parked.\" Choose the correct answer for the statement: \"The car is both clean and parked.\"",
"a": [
"1 and 2",
"1 or 2",
"neither 1 nor 2",
"1",
"2 Let: 1: \"I finished my homework.\""
]
},
{
"q": "2: \"I watched TV.\" Choose the correct answer for the statement: \"I finished my homework and I watched TV.\"",
"a": [
"1 and 2",
"2",
"1",
"neither 1 nor 2",
"1 or 2 Let: 1: \"The movie is exciting.\""
]
},
{
"q": "2: \"The movie is long.\" Choose the correct answer for the statement: \"The movie is both exciting and long.\"",
"a": [
"1 and 2",
"1",
"2",
"1 or 2",
"neither 1 nor 2 Let: 1: \"He is a good singer.\""
]
},
{
"q": "2: \"He is a great dancer.\" Choose the correct answer for the statement: \"He is both a good singer and a great dancer.\"",
"a": [
"1 and 2",
"1 or 2",
"2",
"1",
"neither 1 nor 2 Let: 1: \"The cake is baked.\""
]
},
{
"q": "2: \"The cake is decorated.\" Choose the correct answer for the statement: \"The cake is both baked and decorated.\"",
"a": [
"1 and 2",
"1",
"1 or 2",
"neither 1 nor 2",
"2 Let: 1: \"I am studying.\""
]
},
{
"q": "2: \"I am focused.\" Choose the correct answer for the statement: \"I am studying and I am focused.\"",
"a": [
"1 and 2 Let: 1: \"The sun is shining.\"",
"2",
"1",
"neither 1 nor 2",
"1 or 2"
]
},
{
"q": "2: \"It is warm.\" Choose the correct answer for the statement: \"The sun is shining and it is warm.\"",
"a": [
"1 and 2 Let: 1: \"She is happy.\"",
"2",
"1",
"not 1 and 2",
"1 or 2"
]
},
{
"q": "2: \"She is smiling.\" Choose the correct answer for the statement: \"She is both happy and smiling.\"",
"a": [
"1 and 2",
"neither 1 nor 2",
"1 or 2",
"1",
"2 Let: 1: \"It is raining.\""
]
},
{
"q": "2: \"It is cold.\" Choose the correct answer for the statement: \"It is both raining and cold.\"",
"a": [
"1 and 2.",
"2",
"not 1 or 2",
"1 or 2",
"1"
]
},
{
"q": "In a class of 80 students, 40 like tennis, 45 like basketball, and 30 like both. How many students like tennis or basketball?",
"a": [
"55",
"59",
"57",
"56",
"58"
]
},
{
"q": "In a group of 200 people, 120 like football, 150 like basketball, and 100 like both. How many people like neither football nor basketball?",
"a": [
"30",
"35",
"32",
"33",
"34"
]
},
{
"q": "In a group of 90 students, 50 like pizza, 60 like pasta, and 40 like both. How many students like pasta or pizza but not both?",
"a": [
"30",
"38",
"39",
"34",
"37"
]
},
{
"q": "In a survey of 100 people, 45 like coffee, 60 like tea, and 30 like both. How many people like coffee but not tea?",
"a": [
"15",
"12",
"11",
"23",
"14"
]
},
{
"q": "In a class of 40 students, 20 like math, 15 like science, and 10 like both. How many students like math or science but not both?",
"a": [
"15",
"87",
"32",
"43",
"21"
]
},
{
"q": "In a group of 150 people, 90 like soccer, 80 like basketball, and 60 like both. How many people like soccer but not basketball?",
"a": [
"30",
"54",
"23",
"26",
"34"
]
},
{
"q": "In a class of 60 students, 30 are in the drama club, 40 are in the music club, and 20 are in both. How many students are in the drama club or the music club?",
"a": [
"50",
"17",
"43",
"32",
"21"
]
},
{
"q": "In a group of 50 students, 30 are enrolled in math, 35 are enrolled in science, and 20 are enrolled in both. How many students are enrolled in math or science?",
"a": [
"45",
"54",
"32",
"21",
"34"
]
},
{
"q": "In a town of 200 people, 120 like reading books, 150 like watching movies, and 100 like both. How many people like neither reading books nor watching movies?",
"a": [
"30",
"56",
"45",
"23",
"43"
]
},
{
"q": "In a group of 150 students, 80 like soccer, 90 like basketball, and 70 like both. How many students like either soccer or basketball but not both?",
"a": [
"30",
"34",
"35",
"36",
"32"
]
},
{
"q": "In a survey of 120 people, 80 like chocolate, 90 like vanilla, and 60 like both. How many people like neither chocolate nor vanilla?",
"a": [
"10",
"12",
"34",
"56",
"21"
]
},
{
"q": "In a company of 100 employees, 70 use email, 60 use phone, and 50 use both. How many employees use either email or phone?",
"a": [
"80",
"75",
"42",
"79",
"34"
]
},
{
"q": "In a team of 40 people, 28 play soccer, 20 play tennis, and 12 play both. How many people play soccer but not tennis?",
"a": [
"16",
"45",
"76",
"98",
"23"
]
},
{
"q": "In a class of 25 students, 10 students like swimming, 15 like hiking, and 5 like both activities. How many students like either swimming or hiking?",
"a": [
"20",
"24",
"45",
"76",
"32"
]
},
{
"q": "In a library, 80 people borrow fiction books, 60 borrow non-fiction books, and 50 borrow both. How many people borrow only fiction books?",
"a": [
"30",
"21",
"54",
"76",
"23"
]
},
{
"q": "In a town of 200 people, 120 like apples, 130 like bananas, and 100 like both. How many people like neither apples nor bananas?",
"a": [
"50",
"65",
"23",
"76",
"43"
]
},
{
"q": "In a class of 100 students, 60 like history, 50 like geography, and 40 like both. How many students like geography or history but not both?",
"a": [
"30",
"32",
"34",
"65",
"76"
]
},
{
"q": "In a group of 60 people, 40 like running, 35 like cycling, and 25 like both activities. How many people like running but not cycling?",
"a": [
"15",
"23",
"34",
"64",
"12"
]
},
{
"q": "In a class of 50 students, 30 like math, 40 like science, and 20 like both subjects. How many students like neither math nor science?",
"a": [
"0",
"2",
"3",
"4",
"1"
]
},
{
"q": "In a survey of 100 people, 60 like tea, 55 like coffee, and 40 like both tea and coffee. How many people like tea or coffee?",
"a": [
"75",
"45",
"65",
"67",
"34"
]
},
{
"q": "In a group of 50 people, 30 like pizza, 35 like burgers, and 15 like both. How many people like only pizza?",
"a": [
"15",
"12",
"45",
"67",
"23"
]
},
{
"q": "In a class of 40 students, 25 students like football, 20 students like basketball, and 10 students like both.How many students like either football or basketball?",
"a": [
"35",
"65",
"43",
"87",
"34"
]
},
{
"q": "How many ways can you select a committee of 4 people from a group of 8, if two people refuse to serve together?",
"a": [
"55",
"78",
"32",
"65",
"43"
]
},
{
"q": "How many ways can 3 identical red balls, 4 identical blue balls, and 2 identical green balls be arranged in a row?",
"a": [
"1260",
"2122",
"3563",
"2345",
"4563"
]
},
{
"q": "How many ways can you arrange the letters of the word \"MISSISSIPPI\"?",
"a": [
"34650",
"67965",
"2355",
"1233",
"4574"
]
},
{
"q": "How many ways can you choose 3 women and 2 men from a group of 8 women and 6 men?",
"a": [
"840",
"233",
"566",
"423",
"547"
]
},
{
"q": "How many different ways can you divide 10 distinct objects into 3 groups, with each group having at least 1 object?",
"a": [
"9330",
"8967",
"7657",
"4235",
"4366"
]
},
{
"q": "How many ways can you arrange 6 people in a circle?",
"a": [
"120",
"451",
"23",
"234",
"456"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2024?",
"a": [
"12",
"32",
"70",
"34",
"76"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2124?",
"a": [
"12",
"76",
"65",
"54",
"23"
]
},
{
"q": "In how many ways can you assign 5 different tasks to 3 employees, where some employees may not receive any tasks?",
"a": [
"243",
"435",
"657",
"123",
"213"
]
},
{
"q": "How many ways can you choose 4 cards from a standard deck of 52 cards?",
"a": [
"270725",
"456",
"23534",
"457537",
"3467"
]
},
{
"q": "How many ways can you choose a president and a vice president from a group of 10 people?",
"a": [
"90",
"78",
"45",
"65",
"87"
]
},
{
"q": "How many ways can 5 people be seated in a row of 5 chairs?",
"a": [
"120",
"345",
"566",
"128",
"324"
]
},
{
"q": "In how many ways can you arrange the letters in the word \"ELEVATION\"?",
"a": [
"181440",
"124354",
"43534",
"45734",
"457"
]
},
{
"q": "How many ways can you form a committee of 3 men and 2 women from a group of 6 men and 5 women?",
"a": [
"200",
"329",
"876",
"456",
"324"
]
},
{
"q": "How many ways can you arrange 4 books on a shelf if two of the books are identical?",
"a": [
"12",
"87",
"65",
"45",
"23"
]
},
{
"q": "How many ways can a student select 3 courses from a set of 8 courses?",
"a": [
"56",
"67",
"98",
"23",
"54"
]
},
{
"q": "In how many ways can 4 people be selected from a group of 7, if two of the people must be excluded from selection?",
"a": [
"5",
"4",
"2",
"1",
"3"
]
},
{
"q": "How many ways can you arrange 3 red balls, 4 blue balls, and 5 green balls in a row?",
"a": [
"27720",
"5775",
"23564",
"54645",
"2345"
]
},
{
"q": "How many ways can you arrange the letters of the word \"BANANA\"?",
"a": [
"60",
"65",
"23",
"43",
"76"
]
},
{
"q": "How many different ways can a committee of 3 men and 2 women be formed from a group of 5 men and 6 women?",
"a": [
"150",
"467",
"234",
"124",
"456"
]
},
{
"q": "How many ways can you arrange the digits of the number 112233?",
"a": [
"90",
"98",
"76",
"34",
"43"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2524?",
"a": [
"12",
"44",
"11",
"22",
"334"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2624?",
"a": [
"12",
"455",
"456",
"123",
"657"
]
},
{
"q": "How many ways can 3 men and 3 women be seated in a row if all the men must sit together?",
"a": [
"144",
"435",
"345",
"123",
"563"
]
},
{
"q": "How many distinct ways can 5 books be arranged on a shelf if there are 2 identical copies of one book?",
"a": [
"60",
"76",
"98",
"43",
"54"
]
},
{
"q": "How many ways can you select 3 students from a class of 10 students?",
"a": [
"120",
"143",
"457",
"128",
"345"
]
},
{
"q": "A jar contains 4 green marbles, 5 red marbles, and 11 white marbles. If one marble is chosen at random, what is the probability that it will NOT be green?",
"a": [
"4/5",
"3",
"4",
"5",
"2"
]
},
{
"q": "A jar contains 4 green marbles, 5 red marbles, and 11 white marbles. If one marble is chosen at random, what is the probability that it will be green?",
"a": [
"1/5",
"2",
"3",
"4",
"1"
]
},
{
"q": "A phone number has 10 digits (0, 1, 2, ..., 9).  How different phone numbers are there?",
"a": [
"1x10^10",
"325",
"457",
"123",
"435"
]
},
{
"q": "A phone number has 10 digits (0, 1, 2, ..., 9).  How many phone numbers consist of 10 digits where none of the digits repeat?",
"a": [
"3,628,800",
"3,628,8",
"3,628",
"45",
"3,628,80"
]
},
{
"q": "There are 10 different cereals at the grocery store.  5 of the 10 cereals are made by General Mills.  What is the probability of randomly choosing 3 boxes and having none of the three boxes be General Mills?",
"a": [
"1/12",
"2",
"3",
"4",
"1"
]
},
{
"q": "There are 10 different cereals at the grocery store.  5 of the 10 cereals are made by General Mills.  What is the probability of randomly choosing 3 boxes and having all three be General MIlls brand?",
"a": [
"1/12",
"2",
"3",
"4",
"1"
]
},
{
"q": "There are 10 different cereals at the grocery store.  How many different ways can you choose 3 boxes of cereal (you cannot pick two of the same type)?",
"a": [
"120",
"345",
"123",
"124",
"324"
]
},
{
"q": "At the school cafeteria, 4 boys and 3 girls are forming a lunch line. If the boys must stand in the first two and last two places in line, how many different lines can be formed?",
"a": [
"144",
"211",
"213",
"324",
"453"
]
},
{
"q": "John needs to pick up his clothes for the day. He can choose from 6 different shirts, 4 different pairs of pants, and 8 different socks. If an outfit consists of 1 shirt, 1 pair of pants, and 2 socks, how many different outfits could he choose?",
"a": [
"672",
"453",
"234",
"534",
"675"
]
},
{
"q": "A certain bank issues 4-digit identification codes to its customers using numbers 0, 1, 2, ..., 9. How many different codes are possible?",
"a": [
"10,000",
"1",
"0",
"10,00",
"10"
]
},
{
"q": "A menu offers 4 choices for the first course, 5 choices for the second course, and 2 courses for dessert. How many different meals, consisting of a first course, a second course, and a dessert, can one choose from this menu?",
"a": [
"40",
"21",
"87",
"56",
"34"
]
},
{
"q": "A restaurant’s fixed-price special dinner consists of an appetizer, an entrée, and dessert. If the restaurant offers 5 different types of appetizers, 5 different types of entrees, and 4 different types of desserts, how many different ways to order a fixed-price special dinner?",
"a": [
"100",
"475",
"221",
"235",
"234"
]
},
{
"q": "A certain bank issues 3-letter identification codes to its customers. If each letter can be used only once per code, how many different codes are possible?",
"a": [
"15,600",
"15,605",
"15,603",
"15,602",
"15,601"
]
},
{
"q": "Kareem has 4 sweaters, 6 shirts, and 3 pairs of slacks. How many distinct outfits, each consisting of a sweater, a shirt, and a pair of slacks, can Kareem select?",
"a": [
"72",
"54",
"56",
"76",
"43"
]
},
{
"q": "How many 4-person committees can be formed from a club of 12 members?",
"a": [
"495",
"546",
"321",
"654",
"325"
]
},
{
"q": "Of the 40 dogs at the animal shelter, 12 are purebred. If 1 of the 40 dogs is selected at random, what is the probability that it is purebred?",
"a": [
"30",
"43",
"53",
"45",
"32"
]
},
{
"q": "10 people wait in line for a movie.  How many different ways can the line be arranged?",
"a": [
"3,628,800",
"3,628,8",
"3,628",
"3,62",
"3,628,80"
]
},
{
"q": "Pizza Hut offers 15 different toppings.  Assuming no topping can be repeated on a single pizza, how many different 3 topping pizzas be created?",
"a": [
"455",
"453",
"452",
"451",
"454"
]
},
{
"q": "There are 30 students in a statistics class.  How many ways can the teacher pick out a group of 5 students?",
"a": [
"142,506",
"142,508",
"142,509",
"142,505",
"142,507"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2021?",
"a": [
"12",
"150,152",
"150,153",
"150,154",
"150,151"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2025?",
"a": [
"12",
"204,4",
"204,",
"204,497",
"204,49 There are 20 people who work in an office together. Four of these people are selected to attend four different conferences. The first"
]
},
{
"q": "person selected will go to a conference in New York, the second will go to Chicago, the third to San Franciso, and the fourth to Miami. How many such selections are possible?",
"a": [
"116280",
"116282",
"116283",
"116284",
"116281"
]
},
{
"q": "There are 20 people who work in an office together. Four of these people are selected to go to the same conference together. How many such selections are possible?",
"a": [
"4845",
"4844",
"4846",
"4847",
"4843"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2027?",
"a": [
"12",
"253",
"252",
"256",
"254"
]
},
{
"q": "How many different ways can you arrange the digits of the number 2028?",
"a": [
"12",
"4",
"3",
"2",
"5"
]
},
{
"q": "The number of ways in which 8 sweats of different sizes can be distributed among 8 persons of different ages so that the largest sweat always goes to be younger assuming that each one of then gets a sweat is",
"a": [
"5040",
"5042",
"5043",
"5044",
"5041"
]
},
{
"q": "There are 10 trains plying between Calcutta and Delhi. The number of ways in which a person can go from Calcutta to Delhi and return by a different train is",
"a": [
"90",
"92",
"94",
"91",
"93"
]
},
{
"q": "How many different ways can you arrange the digits of the number 1015?",
"a": [
"12",
"127",
"128",
"129",
"126"
]
},
{
"q": "Mr. X and Mr. Y enter into a railway compartment having six vacant seats. The number of ways in which they can occupy the seats is",
"a": [
"30",
"32",
"33",
"34",
"31"
]
},
{
"q": "How many different ways can you arrange the digits of the number 3304?",
"a": [
"12",
"3025",
"3026",
"3027",
"3023"
]
},
{
"q": "How many different ways can you arrange the digits of the number 3302?",
"a": [
"12",
"2018",
"2019",
"2015",
"2017"
]
},
{
"q": "The number of ways in which the letters of the word DOGMATIC can be arranged is",
"a": [
"40320",
"40323",
"40324",
"40325",
"40322"
]
},
{
"q": "How many different ways can you arrange the digits of the number 3307?",
"a": [
"12",
"87",
"65",
"34",
"89"
]
},
{
"q": "The number of ways in which 7 boys sit in a round -table so that two particular boys may sit together is",
"a": [
"240",
"545",
"675",
"324",
"455"
]
},
{
"q": "The number of ways in which 7 girls form a ring is",
"a": [
"720",
"765",
"453",
"345",
"675"
]
},
{
"q": "How many ways can you arrange the digits of the number 112200?",
"a": [
"90",
"345",
"532",
"989",
"657"
]
},
{
"q": "The number of ways the letters of the word \"Triangle\" to be arranged so that the word 'angle' will be always present is",
"a": [
"24",
"65",
"31",
"76",
"54"
]
},
{
"q": "4 digit numbers to be formed out of the figures 0, 1, 2, 3, 4 (no digit is repeated) then number of such numbers is",
"a": [
"96",
"98",
"54",
"76",
"43"
]
},
{
"q": "The sum of all 4 digit number containing the digits 2, 4, 6, 8, without repetitions is",
"a": [
"133320",
"235364",
"243567",
"21465",
"32456"
]
},
{
"q": "If 12 school teams are participating in a quiz contest, then the number of ways the first, second and third positions may be won is",
"a": [
"1320",
"4325",
"1456",
"1345",
"3567"
]
},
{
"q": "10 examination papers are arranged in such a way that the best and worst papers never come together. The number of arrangements is",
"a": [
"8[9]!",
"345",
"674",
"653",
"324"
]
},
{
"q": "The number of arrangements of the letters in the word FAILURE, so that vowels are always! coming together is",
"a": [
"576",
"768",
"452",
"986",
"325"
]
},
{
"q": "The number of ways the letters of the word COMPUTER can be rearranged is",
"a": [
"40320",
"7654",
"3463",
"234534",
"234536"
]
},
{
"q": "How many ways can you arrange the digits of the number 112255?",
"a": [
"90",
"N1=9,n2=4",
"N1=9,n2=7",
"N1=9,n2=6",
"N1=9,n2=5"
]
},
{
"q": "If 5Pr= 60, then the value of r is",
"a": [
"3",
"7",
"6",
"5",
"4"
]
},
{
"q": "How many ways can you arrange the digits of the number 112277?",
"a": [
"90",
"23",
"89",
"55",
"56"
]
},
{
"q": "If nP4 = 12 x nP2, then is equal to",
"a": [
"6",
"3",
"2",
"4",
"5"
]
},
{
"q": "In  nPr =n (n-1) (n-2) ........................ (n-r-1), the number of factor is",
"a": [
"R",
"0",
"N+r",
"N-r",
"N"
]
},
{
"q": "In nPr ,n is always",
"a": [
"A positive integer",
"A negative integer",
"None of these",
"A fraction",
"An integer"
]
},
{
"q": "0! is a symbol equal to",
"a": [
"1",
"5",
"3",
"2",
"4"
]
},
{
"q": "7! is equal to",
"a": [
"5040",
"4366",
"1234",
"4563",
"2345"
]
},
{
"q": "How many 6-character passwords can be formed if the first character is a digit and the remaining 5 characters are letters that can be repeated?",
"a": [
"10x26x26x26x26x26",
"2349",
"3455",
"2345",
"4567"
]
},
{
"q": "From 15 entries in an art contest, a camp counselor chooses first, second, and third place winners. How many choices can be made?",
"a": [
"2730",
"2789",
"3456",
"3245",
"4675"
]
},
{
"q": "A briefcase lock has 3 rotating cylinders, each containing 10 digits. How many numerical codes are possible?",
"a": [
"1000",
"4356",
"4567",
"2345",
"`1233"
]
},
{
"q": "Evaluate P(5,3)",
"a": [
"60",
"65",
"78",
"56",
"34"
]
},
{
"q": "How many different license plates are possible if the first two places are numbers and the last two are letters, with repeating numbers or letters?",
"a": [
"67600",
"2345",
"5476",
"4567",
"2354"
]
},
{
"q": "How many ways can I arrange the letters of the word FLORIDA?",
"a": [
"5040",
"2345",
"2354",
"3456",
"4563"
]
},
{
"q": "How many ways can we arrange 7 people sitting on 3 chairs?",
"a": [
"210",
"213",
"324",
"345",
"123"
]
},
{
"q": "I can choose a red, blue, or green T-shirt, with a skirt or pants, a black, white, or green hijab, with or without a jacket. How many different choices do I have?",
"a": [
"3 x 2 x 3 x 2",
"564",
"243",
"352",
"123"
]
},
{
"q": "How many ways can I arrange 5 books?",
"a": [
"120",
"566",
"233",
"544",
"234"
]
},
{
"q": "How many ways can you arrange the digits of the number 112299?",
"a": [
"90",
"6",
"4",
"7",
"5"
]
},
{
"q": "There are 33 students in the group. It is necessary to choose 3 group representatives.In how many ways can this be done?",
"a": [
"[[img:img/diskret/0039.png|28]]",
"[[img:img/diskret/0036.png|30]]",
"[[img:img/diskret/0037.png|33]]",
"[[img:img/diskret/0038.png|30]]",
"[[img:img/diskret/0040.png|29]]"
]
},
{
"q": "There are 33 students in the group. It is necessary to choose 2 group representatives.In how many ways can this be done?",
"a": [
"[[img:img/diskret/0042.png|28]]",
"[[img:img/diskret/0041.png|31]]",
"[[img:img/diskret/0043.png|28]]",
"[[img:img/diskret/0044.png|31]]",
"[[img:img/diskret/0045.png|28]]"
]
},
{
"q": "There are 32 students in the group. It is necessary to choose 2 group representatives.In how many ways can this be done?",
"a": [
"[[img:img/diskret/0046.png|27]]",
"[[img:img/diskret/0047.png|31]]",
"[[img:img/diskret/0048.png|29]]",
"[[img:img/diskret/0049.png|28]]",
"[[img:img/diskret/0050.png|31]]"
]
},
{
"q": "There are 31 students in the group. It is necessary to choose 2 group representatives. In how many ways can this be done?",
"a": [
"[[img:img/diskret/0051.png|28]]",
"[[img:img/diskret/0052.png|33]]",
"[[img:img/diskret/0053.png|28]]",
"[[img:img/diskret/0054.png|31]]",
"[[img:img/diskret/0055.png|29]]"
]
},
{
"q": "There are 30 students in the group. It is necessary to choose 6 group representatives.In how many ways can this be done?",
"a": [
"[[img:img/diskret/0057.png|28]]",
"[[img:img/diskret/0056.png|29]]",
"[[img:img/diskret/0058.png|29]]",
"[[img:img/diskret/0059.png|31]]",
"[[img:img/diskret/0060.png|32]]"
]
},
{
"q": "There are 34 students in the group. It is necessary to choose 5 group representatives.In how many ways can this be done?",
"a": [
"[[img:img/diskret/0063.png|27]]",
"[[img:img/diskret/0061.png|30]]",
"[[img:img/diskret/0062.png|32]]",
"[[img:img/diskret/0064.png|32]]",
"[[img:img/diskret/0065.png|30]]"
]
},
{
"q": "There are 30 students in the group. It is necessary to choose 5 group representatives.In how many ways can this be done?",
"a": [
"[[img:img/diskret/0067.png|31]]",
"[[img:img/diskret/0066.png|30]]",
"[[img:img/diskret/0068.png|30]]",
"[[img:img/diskret/0069.png|32]]",
"[[img:img/diskret/0070.png|28]]"
]
},
{
"q": "There are 31 students in the group. It is necessary to choose 4 group representatives.In how many ways can this be done?",
"a": [
"[[img:img/diskret/0072.png|31]]",
"[[img:img/diskret/0071.png|29]]",
"[[img:img/diskret/0073.png|28]]",
"[[img:img/diskret/0074.png|32]]",
"[[img:img/diskret/0075.png|30]]"
]
},
{
"q": "There are 30 students in the group. It is necessary to choose 4 group representatives.In how many ways can this be done?",
"a": [
"[[img:img/diskret/0076.png|28]]",
"[[img:img/diskret/0077.png|30]]",
"[[img:img/diskret/0078.png|28]]",
"[[img:img/diskret/0079.png|31]]",
"[[img:img/diskret/0080.png|29]]"
]
},
{
"q": "There are 30 students in the group. It is necessary to choose 3 group representatives.In how many ways can this be done?",
"a": [
"[[img:img/diskret/0082.png|28]]",
"[[img:img/diskret/0081.png|32]]",
"[[img:img/diskret/0083.png|31]]",
"[[img:img/diskret/0084.png|32]]",
"[[img:img/diskret/0085.png|32]]"
]
},
{
"q": "[[img:img/diskret/0086.png|433]]",
"a": [
"[[img:img/diskret/0088.png|75]]",
"[[img:img/diskret/0087.png|99]]",
"[[img:img/diskret/0089.png|59]]",
"[[img:img/diskret/0090.png|112]]",
"[[img:img/diskret/0091.png|99]]"
]
},
{
"q": "[[img:img/diskret/0092.png|437]]",
"a": [
"[[img:img/diskret/0094.png|79]]",
"[[img:img/diskret/0093.png|99]]",
"[[img:img/diskret/0095.png|59]]",
"[[img:img/diskret/0096.png|110]]",
"[[img:img/diskret/0097.png|99]]"
]
},
{
"q": "[[img:img/diskret/0098.png|440]]",
"a": [
"[[img:img/diskret/0101.png|79]]",
"[[img:img/diskret/0099.png|99]]",
"[[img:img/diskret/0100.png|99]]",
"[[img:img/diskret/0102.png|62]]",
"[[img:img/diskret/0103.png|114]]"
]
},
{
"q": "[[img:img/diskret/0104.png|427]]",
"a": [
"[[img:img/diskret/0105.png|79]]",
"[[img:img/diskret/0106.png|99]]",
"[[img:img/diskret/0107.png|99]]",
"[[img:img/diskret/0108.png|114]]",
"[[img:img/diskret/0109.png|60]]"
]
},
{
"q": "[[img:img/diskret/0110.png|434]]",
"a": [
"[[img:img/diskret/0111.png|78]]",
"[[img:img/diskret/0112.png|98]]",
"[[img:img/diskret/0113.png|99]]",
"[[img:img/diskret/0114.png|114]]",
"[[img:img/diskret/0115.png|62]]"
]
},
{
"q": "[[img:img/diskret/0116.png|438]]",
"a": [
"[[img:img/diskret/0121.png|79]]",
"[[img:img/diskret/0117.png|99]]",
"[[img:img/diskret/0118.png|99]]",
"[[img:img/diskret/0119.png|113]]",
"[[img:img/diskret/0120.png|62]]"
]
},
{
"q": "[[img:img/diskret/0122.png|431]]",
"a": [
"[[img:img/diskret/0124.png|79]]",
"[[img:img/diskret/0123.png|99]]",
"[[img:img/diskret/0125.png|62]]",
"[[img:img/diskret/0126.png|114]]",
"[[img:img/diskret/0127.png|99]]"
]
},
{
"q": "[[img:img/diskret/0128.png|415]]",
"a": [
"[[img:img/diskret/0130.png|79]]",
"[[img:img/diskret/0129.png|99]]",
"[[img:img/diskret/0131.png|62]]",
"[[img:img/diskret/0132.png|114]]",
"[[img:img/diskret/0133.png|99]]"
]
},
{
"q": "[[img:img/diskret/0134.png|428]]",
"a": [
"[[img:img/diskret/0139.png|79]]",
"[[img:img/diskret/0135.png|62]]",
"[[img:img/diskret/0136.png|99]]",
"[[img:img/diskret/0137.png|99]]",
"[[img:img/diskret/0138.png|113]]"
]
},
{
"q": "[[img:img/diskret/0140.png|437]]",
"a": [
"[[img:img/diskret/0143.png|79]]",
"[[img:img/diskret/0141.png|99]]",
"[[img:img/diskret/0142.png|98]]",
"[[img:img/diskret/0144.png|60]]",
"[[img:img/diskret/0145.png|114]]"
]
},
{
"q": "[[img:img/diskret/0146.png|436]]",
"a": [
"[[img:img/diskret/0149.png|76]]",
"[[img:img/diskret/0147.png|98]]",
"[[img:img/diskret/0148.png|95]]",
"[[img:img/diskret/0150.png|62]]",
"[[img:img/diskret/0151.png|114]]"
]
},
{
"q": "[[img:img/diskret/0152.png|434]]",
"a": [
"[[img:img/diskret/0154.png|79]]",
"[[img:img/diskret/0153.png|97]]",
"[[img:img/diskret/0155.png|62]]",
"[[img:img/diskret/0156.png|113]]",
"[[img:img/diskret/0157.png|98]]"
]
},
{
"q": "[[img:img/diskret/0158.png|440]]",
"a": [
"[[img:img/diskret/0160.png|78]]",
"[[img:img/diskret/0159.png|99]]",
"[[img:img/diskret/0161.png|62]]",
"[[img:img/diskret/0162.png|114]]",
"[[img:img/diskret/0163.png|99]]"
]
},
{
"q": "[[img:img/diskret/0164.png|425]]",
"a": [
"[[img:img/diskret/0165.png|78]]",
"[[img:img/diskret/0166.png|97]]",
"[[img:img/diskret/0167.png|95]]",
"[[img:img/diskret/0168.png|114]]",
"[[img:img/diskret/0169.png|62]]"
]
},
{
"q": "[[img:img/diskret/0170.png|441]]",
"a": [
"[[img:img/diskret/0171.png|124]]",
"[[img:img/diskret/0172.png|92]]",
"[[img:img/diskret/0173.png|96]]",
"[[img:img/diskret/0174.png|126]]",
"[[img:img/diskret/0175.png|126]]"
]
},
{
"q": "[[img:img/diskret/0176.png|434]]",
"a": [
"[[img:img/diskret/0177.png|126]]",
"[[img:img/diskret/0178.png|96]]",
"[[img:img/diskret/0179.png|126]]",
"[[img:img/diskret/0180.png|126]]",
"[[img:img/diskret/0181.png|91]]"
]
},
{
"q": "[[img:img/diskret/0182.png|424]]",
"a": [
"[[img:img/diskret/0185.png|126]]",
"[[img:img/diskret/0183.png|96]]",
"[[img:img/diskret/0184.png|89]]",
"[[img:img/diskret/0186.png|126]]",
"[[img:img/diskret/0187.png|126]]"
]
},
{
"q": "[[img:img/diskret/0188.png|431]]",
"a": [
"[[img:img/diskret/0190.png|126]]",
"[[img:img/diskret/0189.png|96]]",
"[[img:img/diskret/0191.png|126]]",
"[[img:img/diskret/0192.png|126]]",
"[[img:img/diskret/0193.png|91]]"
]
},
{
"q": "[[img:img/diskret/0194.png|430]]",
"a": [
"[[img:img/diskret/0195.png|126]]",
"[[img:img/diskret/0196.png|92]]",
"[[img:img/diskret/0197.png|96]]",
"[[img:img/diskret/0198.png|126]]",
"[[img:img/diskret/0199.png|126]]"
]
},
{
"q": "[[img:img/diskret/0200.png|438]]",
"a": [
"[[img:img/diskret/0203.png|126]]",
"[[img:img/diskret/0201.png|96]]",
"[[img:img/diskret/0202.png|92]]",
"[[img:img/diskret/0204.png|126]]",
"[[img:img/diskret/0205.png|126]]"
]
},
{
"q": "[[img:img/diskret/0206.png|437]]",
"a": [
"[[img:img/diskret/0209.png|125]]",
"[[img:img/diskret/0207.png|96]]",
"[[img:img/diskret/0208.png|91]]",
"[[img:img/diskret/0210.png|126]]",
"[[img:img/diskret/0211.png|126]]"
]
},
{
"q": "[[img:img/diskret/0212.png|431]]",
"a": [
"[[img:img/diskret/0217.png|126]]",
"[[img:img/diskret/0213.png|92]]",
"[[img:img/diskret/0214.png|95]]",
"[[img:img/diskret/0215.png|126]]",
"[[img:img/diskret/0216.png|126]]"
]
},
{
"q": "[[img:img/diskret/0218.png|438]]",
"a": [
"[[img:img/diskret/0223.png|126]]",
"[[img:img/diskret/0219.png|126]]",
"[[img:img/diskret/0220.png|91]]",
"[[img:img/diskret/0221.png|96]]",
"[[img:img/diskret/0222.png|126]]"
]
},
{
"q": "[[img:img/diskret/0224.png|431]]",
"a": [
"[[img:img/diskret/0229.png|126]]",
"[[img:img/diskret/0225.png|126]]",
"[[img:img/diskret/0226.png|96]]",
"[[img:img/diskret/0227.png|91]]",
"[[img:img/diskret/0228.png|124]]"
]
},
{
"q": "[[img:img/diskret/0230.png|424]]",
"a": [
"[[img:img/diskret/0234.png|120]]",
"[[img:img/diskret/0231.png|74]]",
"[[img:img/diskret/0232.png|71]]",
"[[img:img/diskret/0233.png|137]]",
"[[img:img/diskret/0235.png|118]]"
]
},
{
"q": "[[img:img/diskret/0236.png|430]]",
"a": [
"[[img:img/diskret/0239.png|120]]",
"[[img:img/diskret/0237.png|71]]",
"[[img:img/diskret/0238.png|137]]",
"[[img:img/diskret/0240.png|120]]",
"[[img:img/diskret/0241.png|80]]"
]
},
{
"q": "[[img:img/diskret/0242.png|431]]",
"a": [
"[[img:img/diskret/0243.png|120]]",
"[[img:img/diskret/0244.png|71]]",
"[[img:img/diskret/0245.png|75]]",
"[[img:img/diskret/0246.png|120]]",
"[[img:img/diskret/0247.png|137]]"
]
},
{
"q": "[[img:img/diskret/0248.png|434]]",
"a": [
"[[img:img/diskret/0252.png|120]]",
"[[img:img/diskret/0249.png|119]]",
"[[img:img/diskret/0250.png|71]]",
"[[img:img/diskret/0251.png|75]]",
"[[img:img/diskret/0253.png|137]]"
]
},
{
"q": "[[img:img/diskret/0254.png|438]]",
"a": [
"[[img:img/diskret/0258.png|120]]",
"[[img:img/diskret/0255.png|71]]",
"[[img:img/diskret/0256.png|120]]",
"[[img:img/diskret/0257.png|137]]",
"[[img:img/diskret/0259.png|75]]"
]
},
{
"q": "[[img:img/diskret/0260.png|429]]",
"a": [
"[[img:img/diskret/0262.png|120]]",
"[[img:img/diskret/0261.png|75]]",
"[[img:img/diskret/0263.png|137]]",
"[[img:img/diskret/0264.png|120]]",
"[[img:img/diskret/0265.png|71]]"
]
},
{
"q": "[[img:img/diskret/0266.png|428]]",
"a": [
"[[img:img/diskret/0267.png|120]]",
"[[img:img/diskret/0268.png|137]]",
"[[img:img/diskret/0269.png|72]]",
"[[img:img/diskret/0270.png|80]]",
"[[img:img/diskret/0271.png|120]]"
]
},
{
"q": "[[img:img/diskret/0272.png|437]]",
"a": [
"[[img:img/diskret/0273.png|120]]",
"[[img:img/diskret/0274.png|72]]",
"[[img:img/diskret/0275.png|75]]",
"[[img:img/diskret/0276.png|120]]",
"[[img:img/diskret/0277.png|137]]"
]
},
{
"q": "[[img:img/diskret/0278.png|435]]",
"a": [
"[[img:img/diskret/0279.png|120]]",
"[[img:img/diskret/0280.png|71]]",
"[[img:img/diskret/0281.png|75]]",
"[[img:img/diskret/0282.png|120]]",
"[[img:img/diskret/0283.png|136]]"
]
},
{
"q": "[[img:img/diskret/0284.png|424]]",
"a": [
"[[img:img/diskret/0286.png|140]]",
"[[img:img/diskret/0285.png|160]]",
"[[img:img/diskret/0287.png|83]]",
"[[img:img/diskret/0288.png|87]]",
"[[img:img/diskret/0289.png|140]]"
]
},
{
"q": "[[img:img/diskret/0290.png|432]]",
"a": [
"[[img:img/diskret/0292.png|140]]",
"[[img:img/diskret/0291.png|160]]",
"[[img:img/diskret/0293.png|83]]",
"[[img:img/diskret/0294.png|87]]",
"[[img:img/diskret/0295.png|140]]"
]
},
{
"q": "[[img:img/diskret/0296.png|418]]",
"a": [
"[[img:img/diskret/0298.png|140]]",
"[[img:img/diskret/0297.png|87]]",
"[[img:img/diskret/0299.png|160]]",
"[[img:img/diskret/0300.png|140]]",
"[[img:img/diskret/0301.png|83]]"
]
},
{
"q": "[[img:img/diskret/0302.png|417]]",
"a": [
"[[img:img/diskret/0304.png|140]]",
"[[img:img/diskret/0303.png|82]]",
"[[img:img/diskret/0305.png|160]]",
"[[img:img/diskret/0306.png|140]]",
"[[img:img/diskret/0307.png|87]]"
]
},
{
"q": "[[img:img/diskret/0308.png|437]]",
"a": [
"[[img:img/diskret/0310.png|140]]",
"[[img:img/diskret/0309.png|87]]",
"[[img:img/diskret/0311.png|160]]",
"[[img:img/diskret/0312.png|140]]",
"[[img:img/diskret/0313.png|83]]"
]
},
{
"q": "[[img:img/diskret/0314.png|431]]",
"a": [
"[[img:img/diskret/0317.png|140]]",
"[[img:img/diskret/0315.png|83]]",
"[[img:img/diskret/0316.png|87]]",
"[[img:img/diskret/0318.png|140]]",
"[[img:img/diskret/0319.png|160]]"
]
},
{
"q": "[[img:img/diskret/0320.png|425]]",
"a": [
"[[img:img/diskret/0321.png|140]]",
"[[img:img/diskret/0322.png|140]]",
"[[img:img/diskret/0323.png|87]]",
"[[img:img/diskret/0324.png|83]]",
"[[img:img/diskret/0325.png|160]]"
]
},
{
"q": "[[img:img/diskret/0326.png|427]]",
"a": [
"[[img:img/diskret/0331.png|140]]",
"[[img:img/diskret/0327.png|83]]",
"[[img:img/diskret/0328.png|87]]",
"[[img:img/diskret/0329.png|140]]",
"[[img:img/diskret/0330.png|160]]"
]
},
{
"q": "[[img:img/diskret/0332.png|419]]",
"a": [
"[[img:img/diskret/0333.png|140]]",
"[[img:img/diskret/0334.png|83]]",
"[[img:img/diskret/0335.png|87]]",
"[[img:img/diskret/0336.png|140]]",
"[[img:img/diskret/0337.png|160]]"
]
},
{
"q": "[[img:img/diskret/0338.png|429]]",
"a": [
"[[img:img/diskret/0340.png|140]]",
"[[img:img/diskret/0339.png|87]]",
"[[img:img/diskret/0341.png|160]]",
"[[img:img/diskret/0342.png|140]]",
"[[img:img/diskret/0343.png|83]]"
]
},
{
"q": "[[img:img/diskret/0344.png|432]]",
"a": [
"[[img:img/diskret/0345.png|83]]",
"[[img:img/diskret/0346.png|120]]",
"[[img:img/diskret/0347.png|120]]",
"[[img:img/diskret/0348.png|120]]",
"[[img:img/diskret/0349.png|99]]"
]
},
{
"q": "[[img:img/diskret/0350.png|420]]",
"a": [
"[[img:img/diskret/0352.png|83]]",
"[[img:img/diskret/0351.png|119]]",
"[[img:img/diskret/0353.png|100]]",
"[[img:img/diskret/0354.png|120]]",
"[[img:img/diskret/0355.png|120]]"
]
},
{
"q": "[[img:img/diskret/0356.png|433]]",
"a": [
"[[img:img/diskret/0357.png|81]]",
"[[img:img/diskret/0358.png|120]]",
"[[img:img/diskret/0359.png|120]]",
"[[img:img/diskret/0360.png|120]]",
"[[img:img/diskret/0361.png|100]]"
]
},
{
"q": "[[img:img/diskret/0362.png|413]]",
"a": [
"[[img:img/diskret/0367.png|83]]",
"[[img:img/diskret/0363.png|100]]",
"[[img:img/diskret/0364.png|120]]",
"[[img:img/diskret/0365.png|120]]",
"[[img:img/diskret/0366.png|120]]"
]
},
{
"q": "[[img:img/diskret/0368.png|423]]",
"a": [
"[[img:img/diskret/0369.png|83]]",
"[[img:img/diskret/0370.png|120]]",
"[[img:img/diskret/0371.png|120]]",
"[[img:img/diskret/0372.png|120]]",
"[[img:img/diskret/0373.png|100]]"
]
},
{
"q": "[[img:img/diskret/0374.png|432]]",
"a": [
"[[img:img/diskret/0376.png|71]]",
"[[img:img/diskret/0375.png|95]]",
"[[img:img/diskret/0377.png|107]]",
"[[img:img/diskret/0378.png|78]]",
"[[img:img/diskret/0379.png|124]]"
]
},
{
"q": "[[img:img/diskret/0380.png|426]]",
"a": [
"[[img:img/diskret/0382.png|71]]",
"[[img:img/diskret/0381.png|124]]",
"[[img:img/diskret/0383.png|107]]",
"[[img:img/diskret/0384.png|78]]",
"[[img:img/diskret/0385.png|95]]"
]
},
{
"q": "[[img:img/diskret/0386.png|423]]",
"a": [
"[[img:img/diskret/0389.png|71]]",
"[[img:img/diskret/0387.png|124]]",
"[[img:img/diskret/0388.png|95]]",
"[[img:img/diskret/0390.png|107]]",
"[[img:img/diskret/0391.png|78]]"
]
},
{
"q": "[[img:img/diskret/0392.png|437]]",
"a": [
"[[img:img/diskret/0393.png|71]]",
"[[img:img/diskret/0394.png|78]]",
"[[img:img/diskret/0395.png|107]]",
"[[img:img/diskret/0396.png|124]]",
"[[img:img/diskret/0397.png|95]]"
]
},
{
"q": "[[img:img/diskret/0398.png|431]]",
"a": [
"[[img:img/diskret/0399.png|71]]",
"[[img:img/diskret/0400.png|95]]",
"[[img:img/diskret/0401.png|124]]",
"[[img:img/diskret/0402.png|78]]",
"[[img:img/diskret/0403.png|107]]"
]
},
{
"q": "[[img:img/diskret/0404.png|433]]",
"a": [
"[[img:img/diskret/0407.png|92]]",
"[[img:img/diskret/0405.png|116]]",
"[[img:img/diskret/0406.png|115]]",
"[[img:img/diskret/0408.png|73]]",
"[[img:img/diskret/0409.png|132]]"
]
},
{
"q": "[[img:img/diskret/0410.png|422]]",
"a": [
"[[img:img/diskret/0411.png|80]]",
"[[img:img/diskret/0412.png|107]]",
"[[img:img/diskret/0413.png|78]]",
"[[img:img/diskret/0414.png|124]]",
"[[img:img/diskret/0415.png|95]]"
]
},
{
"q": "[[img:img/diskret/0416.png|413]]",
"a": [
"[[img:img/diskret/0417.png|83]]",
"[[img:img/diskret/0418.png|96]]",
"[[img:img/diskret/0419.png|69]]",
"[[img:img/diskret/0420.png|93]]",
"[[img:img/diskret/0421.png|94]]"
]
},
{
"q": "[[img:img/diskret/0422.png|430]]",
"a": [
"[[img:img/diskret/0425.png|126]]",
"[[img:img/diskret/0423.png|92]]",
"[[img:img/diskret/0424.png|126]]",
"[[img:img/diskret/0426.png|126]]",
"[[img:img/diskret/0427.png|96]]"
]
},
{
"q": "[[img:img/diskret/0428.png|421]]",
"a": [
"[[img:img/diskret/0433.png|178]]",
"[[img:img/diskret/0429.png|104]]",
"[[img:img/diskret/0430.png|72]]",
"[[img:img/diskret/0431.png|235]]",
"[[img:img/diskret/0432.png|235]]"
]
},
{
"q": "[[img:img/diskret/0434.png|436]]",
"a": [
"[[img:img/diskret/0439.png|220]]",
"[[img:img/diskret/0435.png|140]]",
"[[img:img/diskret/0436.png|201]]",
"[[img:img/diskret/0437.png|196]]",
"[[img:img/diskret/0438.png|196]]"
]
},
{
"q": "Find the number of binary compositions whose length is 10 and whose first character is 0.",
"a": [
"[[img:img/diskret/0440.png|24]]",
"9",
"[[img:img/diskret/0441.png|27]]",
"[[img:img/diskret/0442.png|24]]",
"10!"
]
},
{
"q": "Find the number of binary compositions whose length is 9 and whose first character is 1.",
"a": [
"[[img:img/diskret/0443.png|23]]",
"9",
"[[img:img/diskret/0444.png|20]]",
"[[img:img/diskret/0445.png|24]]",
"9!"
]
},
{
"q": "Find the number of binary compositions whose length is 9 and whose first character is 0.",
"a": [
"[[img:img/diskret/0446.png|22]]",
"9!",
"[[img:img/diskret/0447.png|24]]",
"[[img:img/diskret/0448.png|20]]",
"9"
]
},
{
"q": "Find the number of binary compositions whose length is 5 and whose first character is 1.",
"a": [
"[[img:img/diskret/0449.png|23]]",
"5",
"5!",
"[[img:img/diskret/0450.png|20]]",
"[[img:img/diskret/0451.png|20]]"
]
},
{
"q": "Find the number of binary compositions whose length is 5 and whose first character is 0.",
"a": [
"[[img:img/diskret/0454.png|20]]",
"5",
"5!",
"[[img:img/diskret/0452.png|20]]",
"[[img:img/diskret/0453.png|21]]"
]
},
{
"q": "Find the number of binary compositions whose length is 7 and whose first character is 1.",
"a": [
"[[img:img/diskret/0455.png|23]]",
"7!",
"7",
"[[img:img/diskret/0456.png|20]]",
"[[img:img/diskret/0457.png|20]]"
]
},
{
"q": "Find the number of binary compositions whose length is 7 and whose first character is 0.",
"a": [
"[[img:img/diskret/0458.png|23]]",
"6",
"7!",
"[[img:img/diskret/0459.png|23]]",
"[[img:img/diskret/0460.png|22]]"
]
},
{
"q": "Find the number of binary compositions whose length is 8 and whose first character is 0.",
"a": [
"[[img:img/diskret/0461.png|20]]",
"8",
"[[img:img/diskret/0462.png|20]]",
"[[img:img/diskret/0463.png|22]]",
"8!"
]
},
{
"q": "There are 12 pages in the newspaper.In how many ways can you post 7 images one image per page?",
"a": [
"[[img:img/diskret/0467.png|28]]",
"[[img:img/diskret/0464.png|40]]",
"[[img:img/diskret/0465.png|17]]",
"[[img:img/diskret/0466.png|28]]",
"[[img:img/diskret/0468.png|29]]"
]
},
{
"q": "There are 12 pages in the newspaper.In how many ways can you post 6 images one image per page?",
"a": [
"[[img:img/diskret/0469.png|29]]",
"[[img:img/diskret/0470.png|40]]",
"[[img:img/diskret/0471.png|23]]",
"[[img:img/diskret/0472.png|28]]",
"[[img:img/diskret/0473.png|26]]"
]
},
{
"q": "There are 12 pages in the newspaper.In how many ways can you post 5 images one image per page?",
"a": [
"[[img:img/diskret/0474.png|28]]",
"[[img:img/diskret/0475.png|39]]",
"[[img:img/diskret/0476.png|17]]",
"[[img:img/diskret/0477.png|25]]",
"[[img:img/diskret/0478.png|28]]"
]
},
{
"q": "There are 12 pages in the newspaper.In how many ways can you post 3 images one image per page?",
"a": [
"[[img:img/diskret/0479.png|31]]",
"[[img:img/diskret/0480.png|39]]",
"[[img:img/diskret/0481.png|17]]",
"[[img:img/diskret/0482.png|28]]",
"[[img:img/diskret/0483.png|29]]"
]
},
{
"q": "There are 6 pages in the newspaper.In how many ways can you post 4 images one image per page?",
"a": [
"[[img:img/diskret/0485.png|22]]",
"[[img:img/diskret/0484.png|28]]",
"[[img:img/diskret/0486.png|32]]",
"[[img:img/diskret/0487.png|18]]",
"[[img:img/diskret/0488.png|23]]"
]
},
{
"q": "There are 7 pages in the newspaper.In how many ways can you post 4 images one image per page?",
"a": [
"[[img:img/diskret/0492.png|21]]",
"[[img:img/diskret/0489.png|16]]",
"[[img:img/diskret/0490.png|32]]",
"[[img:img/diskret/0491.png|27]]",
"[[img:img/diskret/0493.png|23]]"
]
},
{
"q": "There are 8 pages in the newspaper.In how many ways can you post 4 images one image per page?",
"a": [
"[[img:img/diskret/0498.png|20]]",
"[[img:img/diskret/0494.png|26]]",
"[[img:img/diskret/0495.png|18]]",
"[[img:img/diskret/0496.png|32]]",
"[[img:img/diskret/0497.png|25]]"
]
},
{
"q": "There are 9 pages in the newspaper.In how many ways can you post 4 images one image per page?",
"a": [
"[[img:img/diskret/0501.png|22]]",
"[[img:img/diskret/0499.png|21]]",
"[[img:img/diskret/0500.png|32]]",
"[[img:img/diskret/0502.png|28]]",
"[[img:img/diskret/0503.png|16]]"
]
},
{
"q": "There are 10 pages in the newspaper.In how many ways can you post 4 images one image per page?",
"a": [
"[[img:img/diskret/0505.png|32]]",
"[[img:img/diskret/0504.png|28]]",
"[[img:img/diskret/0506.png|40]]",
"[[img:img/diskret/0507.png|17]]",
"[[img:img/diskret/0508.png|29]]"
]
},
{
"q": "There are 11 pages in the newspaper.In how many ways can you post 4 images one image per page?",
"a": [
"[[img:img/diskret/0511.png|32]]",
"[[img:img/diskret/0509.png|18]]",
"[[img:img/diskret/0510.png|40]]",
"[[img:img/diskret/0512.png|29]]",
"[[img:img/diskret/0513.png|27]]"
]
},
{
"q": "In how many ways can you choose 4 books from 12 different books?",
"a": [
"[[img:img/diskret/0516.png|28]]",
"[[img:img/diskret/0514.png|27]]",
"[[img:img/diskret/0515.png|28]]",
"[[img:img/diskret/0517.png|28]]",
"[[img:img/diskret/0518.png|20]]"
]
},
{
"q": "In how many ways can you choose 4 books from 11 different books?",
"a": [
"[[img:img/diskret/0521.png|28]]",
"[[img:img/diskret/0519.png|17]]",
"[[img:img/diskret/0520.png|29]]",
"[[img:img/diskret/0522.png|28]]",
"[[img:img/diskret/0523.png|25]]"
]
},
{
"q": "In how many ways can you choose 4 books from 9 different books?",
"a": [
"[[img:img/diskret/0524.png|28]]",
"[[img:img/diskret/0525.png|21]]",
"[[img:img/diskret/0526.png|17]]",
"[[img:img/diskret/0527.png|19]]",
"[[img:img/diskret/0528.png|22]]"
]
},
{
"q": "In how many ways can you choose 4 books from 8 different books?",
"a": [
"[[img:img/diskret/0531.png|22]]",
"[[img:img/diskret/0529.png|20]]",
"[[img:img/diskret/0530.png|26]]",
"[[img:img/diskret/0532.png|18]]",
"[[img:img/diskret/0533.png|18]]"
]
},
{
"q": "In how many ways can you choose 4 books from 7 different books?",
"a": [
"[[img:img/diskret/0534.png|22]]",
"[[img:img/diskret/0535.png|16]]",
"[[img:img/diskret/0536.png|18]]",
"[[img:img/diskret/0537.png|19]]",
"[[img:img/diskret/0538.png|29]]"
]
},
{
"q": "In how many ways can you choose 7 books from 10 different books?",
"a": [
"[[img:img/diskret/0540.png|22]]",
"[[img:img/diskret/0539.png|32]]",
"[[img:img/diskret/0541.png|30]]",
"[[img:img/diskret/0542.png|28]]",
"[[img:img/diskret/0543.png|17]]"
]
},
{
"q": "In how many ways can you choose 6 books from 10 different books?",
"a": [
"[[img:img/diskret/0546.png|28]]",
"[[img:img/diskret/0544.png|17]]",
"[[img:img/diskret/0545.png|29]]",
"[[img:img/diskret/0547.png|28]]",
"[[img:img/diskret/0548.png|28]]"
]
},
{
"q": "In how many ways can you choose 5 books from 10 different books?",
"a": [
"[[img:img/diskret/0553.png|28]]",
"[[img:img/diskret/0549.png|32]]",
"[[img:img/diskret/0550.png|22]]",
"[[img:img/diskret/0551.png|30]]",
"[[img:img/diskret/0552.png|29]]"
]
},
{
"q": "In how many ways can you choose 2 books from 10 different books?",
"a": [
"[[img:img/diskret/0556.png|28]]",
"[[img:img/diskret/0554.png|18]]",
"[[img:img/diskret/0555.png|29]]",
"[[img:img/diskret/0557.png|28]]",
"[[img:img/diskret/0558.png|32]]"
]
},
{
"q": "In how many ways can you choose 3 books from 10 different books?",
"a": [
"[[img:img/diskret/0561.png|27]]",
"[[img:img/diskret/0559.png|17]]",
"[[img:img/diskret/0560.png|32]]",
"[[img:img/diskret/0562.png|28]]",
"[[img:img/diskret/0563.png|26]]"
]
},
{
"q": "There are 7 white and 9 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/0564.png|57]]",
"[[img:img/diskret/0565.png|27]]",
"[[img:img/diskret/0566.png|31]]",
"[[img:img/diskret/0567.png|29]]",
"[[img:img/diskret/0568.png|20]]"
]
},
{
"q": "There are 8 white and 9 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/0569.png|55]]",
"[[img:img/diskret/0570.png|26]]",
"[[img:img/diskret/0571.png|30]]",
"[[img:img/diskret/0572.png|30]]",
"[[img:img/diskret/0573.png|21]]"
]
},
{
"q": "There are 9 white and 9 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/0578.png|57]]",
"[[img:img/diskret/0574.png|28]]",
"[[img:img/diskret/0575.png|31]]",
"[[img:img/diskret/0576.png|28]]",
"[[img:img/diskret/0577.png|20]]"
]
},
{
"q": "There are 10 white and 9 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/0581.png|62]]",
"[[img:img/diskret/0579.png|29]]",
"[[img:img/diskret/0580.png|29]]",
"[[img:img/diskret/0582.png|27]]",
"[[img:img/diskret/0583.png|28]]"
]
},
{
"q": "There are 10 white and 8 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/0588.png|64]]",
"[[img:img/diskret/0584.png|30]]",
"[[img:img/diskret/0585.png|31]]",
"[[img:img/diskret/0586.png|29]]",
"[[img:img/diskret/0587.png|21]]"
]
},
{
"q": "There are 10 white and 7 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/0590.png|63]]",
"[[img:img/diskret/0589.png|27]]",
"[[img:img/diskret/0591.png|17]]",
"[[img:img/diskret/0592.png|32]]",
"[[img:img/diskret/0593.png|32]]"
]
},
{
"q": "There are 10 white and 6 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/0596.png|64]]",
"[[img:img/diskret/0594.png|31]]",
"[[img:img/diskret/0595.png|29]]",
"[[img:img/diskret/0597.png|20]]",
"[[img:img/diskret/0598.png|29]]"
]
},
{
"q": "There are 6 white and 5 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/0602.png|56]]",
"[[img:img/diskret/0599.png|28]]",
"[[img:img/diskret/0600.png|28]]",
"[[img:img/diskret/0601.png|22]]",
"[[img:img/diskret/0603.png|31]]"
]
},
{
"q": "There are 7 white and 5 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/0606.png|56]]",
"[[img:img/diskret/0604.png|32]]",
"[[img:img/diskret/0605.png|31]]",
"[[img:img/diskret/0607.png|24]]",
"[[img:img/diskret/0608.png|30]]"
]
},
{
"q": "There are 8 white and 5 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/0611.png|55]]",
"[[img:img/diskret/0609.png|31]]",
"[[img:img/diskret/0610.png|28]]",
"[[img:img/diskret/0612.png|22]]",
"[[img:img/diskret/0613.png|30]]"
]
},
{
"q": "There are 9 white and 5 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/0615.png|55]]",
"[[img:img/diskret/0614.png|32]]",
"[[img:img/diskret/0616.png|18]]",
"[[img:img/diskret/0617.png|24]]",
"[[img:img/diskret/0618.png|30]]"
]
},
{
"q": "Find the number of non-repeating arrangements of 8 elements from a set of 10 elements",
"a": [
"[[img:img/diskret/0620.png|28]]",
"[[img:img/diskret/0619.png|17]]",
"[[img:img/diskret/0621.png|23]]",
"[[img:img/diskret/0622.png|32]]",
"[[img:img/diskret/0623.png|28]]"
]
},
{
"q": "Find the number of non-repeating arrangements of 7 elements from a set of 10 elements.",
"a": [
"[[img:img/diskret/0625.png|30]]",
"[[img:img/diskret/0624.png|20]]",
"[[img:img/diskret/0626.png|31]]",
"[[img:img/diskret/0627.png|17]]",
"[[img:img/diskret/0628.png|30]]"
]
},
{
"q": "Find the number of non-repeating arrangements of 6 elements from a set of 10 elements.",
"a": [
"[[img:img/diskret/0629.png|30]]",
"[[img:img/diskret/0630.png|22]]",
"[[img:img/diskret/0631.png|30]]",
"[[img:img/diskret/0632.png|28]]",
"5!"
]
},
{
"q": "Find the number of non-repeating arrangements of 5 elements from a set of 10 elements",
"a": [
"[[img:img/diskret/0633.png|30]]",
"[[img:img/diskret/0634.png|27]]",
"[[img:img/diskret/0635.png|29]]",
"[[img:img/diskret/0636.png|21]]",
"5!"
]
},
{
"q": "[[img:img/diskret/0637.png|416]]",
"a": [
"[[img:img/diskret/0640.png|67]]",
"[[img:img/diskret/0638.png|84]]",
"[[img:img/diskret/0639.png|83]]",
"[[img:img/diskret/0641.png|53]]",
"[[img:img/diskret/0642.png|95]]"
]
},
{
"q": "[[img:img/diskret/0643.png|423]]",
"a": [
"[[img:img/diskret/0648.png|67]]",
"[[img:img/diskret/0644.png|83]]",
"[[img:img/diskret/0645.png|84]]",
"[[img:img/diskret/0646.png|95]]",
"[[img:img/diskret/0647.png|53]]"
]
},
{
"q": "[[img:img/diskret/0649.png|431]]",
"a": [
"[[img:img/diskret/0651.png|67]]",
"[[img:img/diskret/0650.png|83]]",
"[[img:img/diskret/0652.png|84]]",
"[[img:img/diskret/0653.png|53]]",
"[[img:img/diskret/0654.png|95]]"
]
},
{
"q": "[[img:img/diskret/0655.png|434]]",
"a": [
"[[img:img/diskret/0656.png|67]]",
"[[img:img/diskret/0657.png|53]]",
"[[img:img/diskret/0658.png|95]]",
"[[img:img/diskret/0659.png|84]]",
"[[img:img/diskret/0660.png|83]]"
]
},
{
"q": "[[img:img/diskret/0661.png|430]]",
"a": [
"[[img:img/diskret/0663.png|67]]",
"[[img:img/diskret/0662.png|53]]",
"[[img:img/diskret/0664.png|95]]",
"[[img:img/diskret/0665.png|84]]",
"[[img:img/diskret/0666.png|83]]"
]
},
{
"q": "[[img:img/diskret/0667.png|434]]",
"a": [
"[[img:img/diskret/0671.png|100]]",
"[[img:img/diskret/0668.png|100]]",
"[[img:img/diskret/0669.png|64]]",
"[[img:img/diskret/0670.png|115]]",
"[[img:img/diskret/0672.png|60]]"
]
},
{
"q": "[[img:img/diskret/0673.png|432]]",
"a": [
"[[img:img/diskret/0678.png|100]]",
"[[img:img/diskret/0674.png|60]]",
"[[img:img/diskret/0675.png|64]]",
"[[img:img/diskret/0676.png|100]]",
"[[img:img/diskret/0677.png|115]]"
]
},
{
"q": "[[img:img/diskret/0679.png|420]]",
"a": [
"[[img:img/diskret/0681.png|100]]",
"[[img:img/diskret/0680.png|60]]",
"[[img:img/diskret/0682.png|100]]",
"[[img:img/diskret/0683.png|64]]",
"[[img:img/diskret/0684.png|114]]"
]
},
{
"q": "[[img:img/diskret/0685.png|435]]",
"a": [
"[[img:img/diskret/0687.png|100]]",
"[[img:img/diskret/0686.png|100]]",
"[[img:img/diskret/0688.png|115]]",
"[[img:img/diskret/0689.png|60]]",
"[[img:img/diskret/0690.png|64]]"
]
},
{
"q": "[[img:img/diskret/0691.png|417]]",
"a": [
"[[img:img/diskret/0694.png|60]]",
"[[img:img/diskret/0692.png|86]]",
"[[img:img/diskret/0693.png|72]]",
"[[img:img/diskret/0695.png|86]]",
"[[img:img/diskret/0696.png|86]]"
]
},
{
"q": "[[img:img/diskret/0697.png|417]]",
"a": [
"[[img:img/diskret/0699.png|60]]",
"[[img:img/diskret/0698.png|72]]",
"[[img:img/diskret/0700.png|86]]",
"[[img:img/diskret/0701.png|86]]",
"[[img:img/diskret/0702.png|86]]"
]
},
{
"q": "[[img:img/diskret/0703.png|417]]",
"a": [
"[[img:img/diskret/0708.png|60]]",
"[[img:img/diskret/0704.png|86]]",
"[[img:img/diskret/0705.png|86]]",
"[[img:img/diskret/0706.png|86]]",
"[[img:img/diskret/0707.png|72]]"
]
},
{
"q": "[[img:img/diskret/0709.png|433]]",
"a": [
"[[img:img/diskret/0713.png|116]]",
"[[img:img/diskret/0710.png|128]]",
"[[img:img/diskret/0711.png|128]]",
"[[img:img/diskret/0712.png|106]]",
"[[img:img/diskret/0714.png|128]]"
]
},
{
"q": "[[img:img/diskret/0715.png|426]]",
"a": [
"[[img:img/diskret/0720.png|116]]",
"[[img:img/diskret/0716.png|128]]",
"[[img:img/diskret/0717.png|128]]",
"[[img:img/diskret/0718.png|128]]",
"[[img:img/diskret/0719.png|106]]"
]
},
{
"q": "[[img:img/diskret/0721.png|429]]",
"a": [
"[[img:img/diskret/0723.png|116]]",
"[[img:img/diskret/0722.png|128]]",
"[[img:img/diskret/0724.png|106]]",
"[[img:img/diskret/0725.png|128]]",
"[[img:img/diskret/0726.png|128]]"
]
},
{
"q": "[[img:img/diskret/0727.png|433]]",
"a": [
"[[img:img/diskret/0730.png|116]]",
"[[img:img/diskret/0728.png|128]]",
"[[img:img/diskret/0729.png|106]]",
"[[img:img/diskret/0731.png|128]]",
"[[img:img/diskret/0732.png|128]]"
]
},
{
"q": "[[img:img/diskret/0733.png|404]]",
"a": [
"[[img:img/diskret/0738.png|114]]",
"[[img:img/diskret/0734.png|128]]",
"[[img:img/diskret/0735.png|128]]",
"[[img:img/diskret/0736.png|128]]",
"[[img:img/diskret/0737.png|106]]"
]
},
{
"q": "[[img:img/diskret/0739.png|432]]",
"a": [
"[[img:img/diskret/0744.png|212]]",
"[[img:img/diskret/0740.png|159]]",
"[[img:img/diskret/0741.png|249]]",
"[[img:img/diskret/0742.png|176]]",
"[[img:img/diskret/0743.png|213]]"
]
},
{
"q": "[[img:img/diskret/0745.png|436]]",
"a": [
"[[img:img/diskret/0750.png|212]]",
"[[img:img/diskret/0746.png|249]]",
"[[img:img/diskret/0747.png|213]]",
"[[img:img/diskret/0748.png|176]]",
"[[img:img/diskret/0749.png|159]]"
]
},
{
"q": "[[img:img/diskret/0751.png|429]]",
"a": [
"[[img:img/diskret/0753.png|212]]",
"[[img:img/diskret/0752.png|159]]",
"[[img:img/diskret/0754.png|176]]",
"[[img:img/diskret/0755.png|249]]",
"[[img:img/diskret/0756.png|213]]"
]
},
{
"q": "[[img:img/diskret/0757.png|429]]",
"a": [
"[[img:img/diskret/0759.png|268]]",
"[[img:img/diskret/0758.png|200]]",
"[[img:img/diskret/0760.png|223]]",
"[[img:img/diskret/0761.png|315]]",
"[[img:img/diskret/0762.png|268]]"
]
},
{
"q": "[[img:img/diskret/0763.png|415]]",
"a": [
"[[img:img/diskret/0764.png|118]]",
"[[img:img/diskret/0765.png|71]]",
"[[img:img/diskret/0766.png|74]]",
"[[img:img/diskret/0767.png|118]]",
"[[img:img/diskret/0768.png|134]]"
]
},
{
"q": "[[img:img/diskret/0769.png|434]]",
"a": [
"[[img:img/diskret/0771.png|75]]",
"[[img:img/diskret/0770.png|107]]",
"[[img:img/diskret/0772.png|107]]",
"[[img:img/diskret/0773.png|107]]",
"[[img:img/diskret/0774.png|90]]"
]
},
{
"q": "[[img:img/diskret/0775.png|282]]",
"a": [
"[[img:img/diskret/0778.png|38]]",
"[[img:img/diskret/0776.png|41]]",
"[[img:img/diskret/0777.png|55]]",
"[[img:img/diskret/0779.png|56]]",
"[[img:img/diskret/0780.png|68]]"
]
},
{
"q": "[[img:img/diskret/0781.png|375]]",
"a": [
"[[img:img/diskret/0782.png|379]]",
"[[img:img/diskret/0783.png|50]]",
"[[img:img/diskret/0784.png|56]]",
"[[img:img/diskret/0785.png|66]]",
"[[img:img/diskret/0786.png|61]]"
]
},
{
"q": "[[img:img/diskret/0787.png|295]]",
"a": [
"[[img:img/diskret/0789.png|34]]",
"1",
"[[img:img/diskret/0788.png|72]]",
"[[img:img/diskret/0790.png|33]]",
"[[img:img/diskret/0791.png|51]]"
]
},
{
"q": "[[img:img/diskret/0792.png|296]]",
"a": [
"[[img:img/diskret/0795.png|31]]",
"[[img:img/diskret/0793.png|112]]",
"[[img:img/diskret/0794.png|33]]",
"[[img:img/diskret/0796.png|31]]",
"[[img:img/diskret/0797.png|58]]"
]
},
{
"q": "[[img:img/diskret/0798.png|322]]",
"a": [
"1",
"[[img:img/diskret/0799.png|42]]",
"[[img:img/diskret/0800.png|51]]",
"[[img:img/diskret/0801.png|51]]",
"[[img:img/diskret/0802.png|57]]"
]
},
{
"q": "[[img:img/diskret/0803.png|274]]",
"a": [
"[[img:img/diskret/0805.png|16]]",
"[[img:img/diskret/0804.png|17]]",
"1",
"[[img:img/diskret/0806.png|32]]",
"[[img:img/diskret/0807.png|19]]"
]
},
{
"q": "[[img:img/diskret/0808.png|264]]",
"a": [
"1",
"[[img:img/diskret/0809.png|17]]",
"[[img:img/diskret/0810.png|16]]",
"[[img:img/diskret/0811.png|18]]",
"[[img:img/diskret/0812.png|32]]"
]
},
{
"q": "[[img:img/diskret/0813.png|282]]",
"a": [
"0",
"[[img:img/diskret/0814.png|17]]",
"[[img:img/diskret/0815.png|16]]",
"[[img:img/diskret/0816.png|32]]",
"[[img:img/diskret/0817.png|19]]"
]
},
{
"q": "[[img:img/diskret/0818.png|293]]",
"a": [
"1",
"[[img:img/diskret/0819.png|17]]",
"[[img:img/diskret/0820.png|32]]",
"[[img:img/diskret/0821.png|16]]",
"[[img:img/diskret/0822.png|19]]"
]
},
{
"q": "[[img:img/diskret/0823.png|296]]",
"a": [
"1",
"[[img:img/diskret/0824.png|33]]",
"[[img:img/diskret/0825.png|31]]",
"0",
"[[img:img/diskret/0826.png|17]]"
]
},
{
"q": "[[img:img/diskret/0827.png|321]]",
"a": [
"[[img:img/diskret/0830.png|32]]",
"[[img:img/diskret/0828.png|19]]",
"[[img:img/diskret/0829.png|66]]",
"[[img:img/diskret/0831.png|66]]",
"[[img:img/diskret/0832.png|88]]"
]
},
{
"q": "[[img:img/diskret/0833.png|293]]",
"a": [
"[[img:img/diskret/0836.png|49]]",
"[[img:img/diskret/0834.png|33]]",
"[[img:img/diskret/0835.png|32]]",
"[[img:img/diskret/0837.png|40]]",
"[[img:img/diskret/0838.png|40]]"
]
},
{
"q": "[[img:img/diskret/0839.png|350]]",
"a": [
"0",
"[[img:img/diskret/0840.png|96]]",
"[[img:img/diskret/0841.png|44]]",
"[[img:img/diskret/0842.png|96]]",
"[[img:img/diskret/0843.png|44]]"
]
},
{
"q": "[[img:img/diskret/0844.png|334]]",
"a": [
"1",
"[[img:img/diskret/0845.png|59]]",
"[[img:img/diskret/0846.png|112]]",
"[[img:img/diskret/0847.png|33]]",
"[[img:img/diskret/0848.png|57]]"
]
},
{
"q": "[[img:img/diskret/0849.png|277]]",
"a": [
"[[img:img/diskret/0853.png|51]]",
"[[img:img/diskret/0850.png|42]]",
"[[img:img/diskret/0851.png|51]]",
"[[img:img/diskret/0852.png|51]]",
"[[img:img/diskret/0854.png|50]]"
]
},
{
"q": "[[img:img/diskret/0855.png|280]]",
"a": [
"[[img:img/diskret/0858.png|36]]",
"[[img:img/diskret/0856.png|100]]",
"[[img:img/diskret/0857.png|19]]",
"[[img:img/diskret/0859.png|86]]",
"[[img:img/diskret/0860.png|51]]"
]
},
{
"q": "[[img:img/diskret/0861.png|276]]",
"a": [
"[[img:img/diskret/0862.png|36]]",
"[[img:img/diskret/0863.png|19]]",
"[[img:img/diskret/0864.png|17]]",
"[[img:img/diskret/0865.png|57]]",
"1"
]
},
{
"q": "[[img:img/diskret/0866.png|298]]",
"a": [
"1",
"[[img:img/diskret/0867.png|17]]",
"[[img:img/diskret/0868.png|16]]",
"[[img:img/diskret/0869.png|19]]",
"0"
]
},
{
"q": "[[img:img/diskret/0870.png|243]]",
"a": [
"[[img:img/diskret/0873.png|57]]",
"[[img:img/diskret/0871.png|30]]",
"[[img:img/diskret/0872.png|33]]",
"[[img:img/diskret/0874.png|50]]",
"[[img:img/diskret/0875.png|53]]"
]
},
{
"q": "[[img:img/diskret/0876.png|260]]",
"a": [
"[[img:img/diskret/0878.png|16]]",
"[[img:img/diskret/0877.png|17]]",
"[[img:img/diskret/0879.png|33]]",
"[[img:img/diskret/0880.png|24]]",
"[[img:img/diskret/0881.png|31]]"
]
},
{
"q": "[[img:img/diskret/0882.png|336]]",
"a": [
"[[img:img/diskret/0883.png|17]]",
"[[img:img/diskret/0884.png|16]]",
"[[img:img/diskret/0885.png|31]]",
"[[img:img/diskret/0886.png|32]]",
"[[img:img/diskret/0887.png|33]]"
]
},
{
"q": "[[img:img/diskret/0888.png|335]]",
"a": [
"[[img:img/diskret/0891.png|19]]",
"[[img:img/diskret/0889.png|16]]",
"[[img:img/diskret/0890.png|66]]",
"[[img:img/diskret/0892.png|32]]",
"[[img:img/diskret/0893.png|24]]"
]
},
{
"q": "[[img:img/diskret/0894.png|313]]",
"a": [
"[[img:img/diskret/0895.png|32]]",
"[[img:img/diskret/0896.png|19]]",
"[[img:img/diskret/0897.png|89]]",
"[[img:img/diskret/0898.png|66]]",
"1"
]
},
{
"q": "[[img:img/diskret/0899.png|312]]",
"a": [
"[[img:img/diskret/0900.png|39]]",
"1",
"[[img:img/diskret/0901.png|33]]",
"[[img:img/diskret/0902.png|47]]",
"[[img:img/diskret/0903.png|82]]"
]
},
{
"q": "[[img:img/diskret/0904.png|277]]",
"a": [
"[[img:img/diskret/0906.png|62]]",
"[[img:img/diskret/0905.png|32]]",
"[[img:img/diskret/0907.png|42]]",
"[[img:img/diskret/0908.png|42]]",
"[[img:img/diskret/0909.png|33]]"
]
},
{
"q": "[[img:img/diskret/0910.png|435]]",
"a": [
"[[img:img/diskret/0911.png|432]]",
"[[img:img/diskret/0912.png|256]]",
"[[img:img/diskret/0913.png|347]]",
"[[img:img/diskret/0914.png|347]]",
"[[img:img/diskret/0915.png|347]]"
]
},
{
"q": "[[img:img/diskret/0916.png|436]]",
"a": [
"[[img:img/diskret/0919.png|441]]",
"[[img:img/diskret/0917.png|434]]",
"[[img:img/diskret/0918.png|436]]",
"[[img:img/diskret/0920.png|248]]",
"[[img:img/diskret/0921.png|248]]"
]
},
{
"q": "[[img:img/diskret/0922.png|436]]",
"a": [
"[[img:img/diskret/0923.png|195]]",
"[[img:img/diskret/0924.png|436]]",
"[[img:img/diskret/0925.png|257]]",
"[[img:img/diskret/0926.png|235]]",
"[[img:img/diskret/0927.png|232]]"
]
},
{
"q": "[[img:img/diskret/0928.png|439]]",
"a": [
"[[img:img/diskret/0929.png|441]]",
"[[img:img/diskret/0930.png|256]]",
"[[img:img/diskret/0931.png|353]]",
"[[img:img/diskret/0932.png|388]]",
"[[img:img/diskret/0933.png|440]]"
]
},
{
"q": "[[img:img/diskret/0934.png|423]]",
"a": [
"[[img:img/diskret/0935.png|176]]",
"[[img:img/diskret/0936.png|122]]",
"[[img:img/diskret/0937.png|176]]",
"[[img:img/diskret/0938.png|144]]",
"[[img:img/diskret/0939.png|136]]"
]
},
{
"q": "[[img:img/diskret/0940.png|423]]",
"a": [
"[[img:img/diskret/0941.png|156]]",
"[[img:img/diskret/0942.png|129]]",
"[[img:img/diskret/0943.png|188]]",
"[[img:img/diskret/0944.png|120]]",
"[[img:img/diskret/0945.png|128]]"
]
},
{
"q": "[[img:img/diskret/0946.png|438]]",
"a": [
"always exists",
"is equal to 1.",
"is equal to the constant.",
"never exists",
"is equal to 0"
]
},
{
"q": "[[img:img/diskret/0947.png|440]]",
"a": [
"[[img:img/diskret/0950.png|432]]",
"[[img:img/diskret/0948.png|332]]",
"[[img:img/diskret/0949.png|370]]",
"[[img:img/diskret/0951.png|333]]",
"[[img:img/diskret/0952.png|335]]"
]
},
{
"q": "[[img:img/diskret/0953.png|320]]",
"a": [
"[[img:img/diskret/0956.png|253]]",
"[[img:img/diskret/0954.png|336]]",
"[[img:img/diskret/0955.png|252]]",
"[[img:img/diskret/0957.png|252]]",
"[[img:img/diskret/0958.png|255]]"
]
},
{
"q": "[[img:img/diskret/0959.png|260]]",
"a": [
"[[img:img/diskret/0961.png|169]]",
"[[img:img/diskret/0960.png|202]]",
"[[img:img/diskret/0962.png|170]]",
"[[img:img/diskret/0963.png|158]]",
"[[img:img/diskret/0964.png|172]]"
]
},
{
"q": "[[img:img/diskret/0965.png|432]]",
"a": [
"[[img:img/diskret/0969.png|434]]",
"[[img:img/diskret/0966.png|239]]",
"[[img:img/diskret/0967.png|338]]",
"[[img:img/diskret/0968.png|240]]",
"[[img:img/diskret/0970.png|252]]"
]
},
{
"q": "[[img:img/diskret/0971.png|438]]",
"a": [
"[[img:img/diskret/0974.png|434]]",
"none",
"[[img:img/diskret/0972.png|335]]",
"[[img:img/diskret/0973.png|302]]",
"[[img:img/diskret/0975.png|352]]"
]
},
{
"q": "[[img:img/diskret/0976.png|435]]",
"a": [
"[[img:img/diskret/0978.png|254]]",
"[[img:img/diskret/0977.png|252]]",
"[[img:img/diskret/0979.png|186]]",
"[[img:img/diskret/0980.png|250]]",
"[[img:img/diskret/0981.png|187]]"
]
},
{
"q": "[[img:img/diskret/0982.png|429]]",
"a": [
"[[img:img/diskret/0987.png|57]]",
"[[img:img/diskret/0983.png|58]]",
"[[img:img/diskret/0984.png|58]]",
"[[img:img/diskret/0985.png|60]]",
"[[img:img/diskret/0986.png|87]]"
]
},
{
"q": "[[img:img/diskret/0988.png|440]]",
"a": [
"[[img:img/diskret/0990.png|227]]",
"[[img:img/diskret/0989.png|259]]",
"[[img:img/diskret/0991.png|187]]",
"[[img:img/diskret/0992.png|252]]",
"[[img:img/diskret/0993.png|186]]"
]
},
{
"q": "[[img:img/diskret/0994.png|435]]",
"a": [
"[[img:img/diskret/0995.png|194]]",
"[[img:img/diskret/0996.png|240]]",
"[[img:img/diskret/0997.png|256]]",
"[[img:img/diskret/0998.png|232]]",
"[[img:img/diskret/0999.png|236]]"
]
},
{
"q": "[[img:img/diskret/1000.png|437]]",
"a": [
"[[img:img/diskret/1003.png|276]]",
"[[img:img/diskret/1001.png|196]]",
"[[img:img/diskret/1002.png|209]]",
"[[img:img/diskret/1004.png|272]]",
"[[img:img/diskret/1005.png|218]]"
]
},
{
"q": "[[img:img/diskret/1006.png|436]]",
"a": [
"[[img:img/diskret/1007.png|36]]",
"[[img:img/diskret/1008.png|37]]",
"[[img:img/diskret/1009.png|34]]",
"[[img:img/diskret/1010.png|32]]",
"[[img:img/diskret/1011.png|34]]"
]
},
{
"q": "[[img:img/diskret/1012.png|426]]",
"a": [
"[[img:img/diskret/1014.png|434]]",
"[[img:img/diskret/1013.png|432]]",
"[[img:img/diskret/1015.png|426]]",
"[[img:img/diskret/1016.png|427]]",
"[[img:img/diskret/1017.png|432]]"
]
},
{
"q": "[[img:img/diskret/1018.png|406]]",
"a": [
"[[img:img/diskret/1022.png|156]]",
"[[img:img/diskret/1019.png|100]]",
"[[img:img/diskret/1020.png|94]]",
"[[img:img/diskret/1021.png|157]]",
"[[img:img/diskret/1023.png|168]]"
]
},
{
"q": "[[img:img/diskret/1024.png|183]]",
"a": [
"[[img:img/diskret/1028.png|53]]",
"[[img:img/diskret/1025.png|55]]",
"[[img:img/diskret/1026.png|52]]",
"[[img:img/diskret/1027.png|44]]",
"[[img:img/diskret/1029.png|56]]"
]
},
{
"q": "[[img:img/diskret/1030.png|422]]",
"a": [
"[[img:img/diskret/1034.png|424]]",
"[[img:img/diskret/1031.png|411]]",
"[[img:img/diskret/1032.png|418]]",
"[[img:img/diskret/1033.png|428]]",
"[[img:img/diskret/1035.png|428]]"
]
},
{
"q": "Find the number of non-repeating arrangements of 7 elements from a set of 9 elements.",
"a": [
"[[img:img/diskret/1039.png|21]]",
"[[img:img/diskret/1036.png|22]]",
"[[img:img/diskret/1037.png|23]]",
"4!",
"[[img:img/diskret/1038.png|23]]"
]
},
{
"q": "Find the number of non-repeating arrangements of 4 elements from a set of 9 elements.",
"a": [
"[[img:img/diskret/1041.png|22]]",
"[[img:img/diskret/1040.png|24]]",
"4!",
"[[img:img/diskret/1042.png|19]]",
"[[img:img/diskret/1043.png|19]]"
]
},
{
"q": "Find the number of non-repeating arrangements of 5 elements from a set of 9 elements.",
"a": [
"[[img:img/diskret/1045.png|22]]",
"4!",
"[[img:img/diskret/1044.png|20]]",
"[[img:img/diskret/1046.png|24]]",
"[[img:img/diskret/1047.png|24]]"
]
},
{
"q": "Find the number of non-repeating arrangements of 4 elements from a set of 10 elements.",
"a": [
"[[img:img/diskret/1050.png|31]]",
"[[img:img/diskret/1048.png|21]]",
"[[img:img/diskret/1049.png|19]]",
"4!",
"[[img:img/diskret/1051.png|28]]"
]
},
{
"q": "Find the number of non-repeating arrangements of 3 elements from a set of 9 elements.",
"a": [
"[[img:img/diskret/1055.png|22]]",
"[[img:img/diskret/1052.png|20]]",
"[[img:img/diskret/1053.png|20]]",
"4!",
"[[img:img/diskret/1054.png|21]]"
]
},
{
"q": "[[img:img/diskret/1056.png|431]]",
"a": [
"32",
"5",
"35",
"16",
"3"
]
},
{
"q": "[[img:img/diskret/1057.png|436]]",
"a": [
"27",
"16",
"35",
"3",
"5"
]
},
{
"q": "[[img:img/diskret/1058.png|433]]",
"a": [
"21",
"3",
"16",
"5",
"35"
]
},
{
"q": "[[img:img/diskret/1059.png|424]]",
"a": [
"18",
"16",
"35",
"3",
"5"
]
},
{
"q": "[[img:img/diskret/1060.png|424]]",
"a": [
"28",
"3",
"35",
"5",
"16"
]
},
{
"q": "[[img:img/diskret/1061.png|435]]",
"a": [
"5",
"35",
"16",
"6",
"3"
]
},
{
"q": "[[img:img/diskret/1062.png|430]]",
"a": [
"24",
"35",
"3",
"5",
"16"
]
},
{
"q": "[[img:img/diskret/1063.png|427]]",
"a": [
"10",
"16",
"35",
"3",
"5"
]
},
{
"q": "[[img:img/diskret/1064.png|432]]",
"a": [
"20",
"3",
"35",
"16",
"5"
]
},
{
"q": "[[img:img/diskret/1065.png|434]]",
"a": [
"15",
"35",
"16",
"5",
"3"
]
},
{
"q": "Binary sets of length 10 in which the number of zeros is equal to the number of ones Find the number of collections.",
"a": [
"252",
"[[img:img/diskret/1066.png|29]]",
"[[img:img/diskret/1067.png|19]]",
"100",
"[[img:img/diskret/1068.png|28]]"
]
},
{
"q": "Which function belongs to T0 ∩ T1?",
"a": [
"(00001001)",
"(11111001)",
"(11010001)",
"(11110001)",
"(10010001)"
]
},
{
"q": "[[img:img/diskret/1069.png|441]]",
"a": [
"[[img:img/diskret/1070.png|172]]",
"none",
"[[img:img/diskret/1071.png|143]]",
"[[img:img/diskret/1072.png|143]]",
"[[img:img/diskret/1073.png|178]]"
]
},
{
"q": "[[img:img/diskret/1074.png|437]]",
"a": [
"[[img:img/diskret/1077.png|168]]",
"[[img:img/diskret/1075.png|178]]",
"[[img:img/diskret/1076.png|176]]",
"[[img:img/diskret/1078.png|136]]",
"[[img:img/diskret/1079.png|141]]"
]
},
{
"q": "[[img:img/diskret/1080.png|433]]",
"a": [
"[[img:img/diskret/1083.png|140]]",
"[[img:img/diskret/1081.png|143]]",
"[[img:img/diskret/1082.png|174]]",
"[[img:img/diskret/1084.png|177]]",
"[[img:img/diskret/1085.png|143]]"
]
},
{
"q": "[[img:img/diskret/1086.png|436]]",
"a": [
"[[img:img/diskret/1088.png|208]]",
"[[img:img/diskret/1087.png|137]]",
"[[img:img/diskret/1089.png|177]]",
"none",
"[[img:img/diskret/1090.png|173]]"
]
},
{
"q": "[[img:img/diskret/1091.png|433]]",
"a": [
"[[img:img/diskret/1095.png|172]]",
"[[img:img/diskret/1092.png|137]]",
"[[img:img/diskret/1093.png|173]]",
"[[img:img/diskret/1094.png|175]]",
"[[img:img/diskret/1096.png|143]]"
]
},
{
"q": "[[img:img/diskret/1097.png|434]]",
"a": [
"[[img:img/diskret/1100.png|178]]",
"[[img:img/diskret/1098.png|174]]",
"[[img:img/diskret/1099.png|142]]",
"[[img:img/diskret/1101.png|166]]",
"[[img:img/diskret/1102.png|143]]"
]
},
{
"q": "[[img:img/diskret/1103.png|416]]",
"a": [
"[[img:img/diskret/1105.png|324]]",
"[[img:img/diskret/1104.png|215]]",
"[[img:img/diskret/1106.png|214]]",
"[[img:img/diskret/1107.png|216]]",
"[[img:img/diskret/1108.png|325]]"
]
},
{
"q": "[[img:img/diskret/1109.png|410]]",
"a": [
"[[img:img/diskret/1111.png|214]]",
"[[img:img/diskret/1110.png|216]]",
"[[img:img/diskret/1112.png|217]]",
"[[img:img/diskret/1113.png|215]]",
"[[img:img/diskret/1114.png|216]]"
]
},
{
"q": "[[img:img/diskret/1115.png|361]]",
"a": [
"[[img:img/diskret/1117.png|160]]",
"[[img:img/diskret/1116.png|158]]",
"[[img:img/diskret/1118.png|160]]",
"[[img:img/diskret/1119.png|160]]",
"none"
]
},
{
"q": "[[img:img/diskret/1120.png|356]]",
"a": [
"[[img:img/diskret/1125.png|151]]",
"[[img:img/diskret/1121.png|150]]",
"[[img:img/diskret/1122.png|152]]",
"[[img:img/diskret/1123.png|153]]",
"[[img:img/diskret/1124.png|149]]"
]
},
{
"q": "[[img:img/diskret/1126.png|360]]",
"a": [
"[[img:img/diskret/1127.png|150]]",
"[[img:img/diskret/1128.png|152]]",
"[[img:img/diskret/1129.png|166]]",
"[[img:img/diskret/1130.png|152]]",
"[[img:img/diskret/1131.png|150]]"
]
},
{
"q": "Which formula is PKNF?",
"a": [
"[[img:img/diskret/1136.png|441]]",
"[[img:img/diskret/1132.png|125]]",
"[[img:img/diskret/1133.png|131]]",
"[[img:img/diskret/1134.png|210]]",
"[[img:img/diskret/1135.png|156]]"
]
},
{
"q": "Which formula is PDNF?",
"a": [
"[[img:img/diskret/1137.png|91]]",
"[[img:img/diskret/1138.png|125]]",
"[[img:img/diskret/1139.png|210]]",
"[[img:img/diskret/1140.png|129]]",
"[[img:img/diskret/1141.png|96]]"
]
},
{
"q": "Which formula is PDNF?",
"a": [
"[[img:img/diskret/1144.png|212]]",
"[[img:img/diskret/1142.png|92]]",
"[[img:img/diskret/1143.png|125]]",
"[[img:img/diskret/1145.png|95]]",
"[[img:img/diskret/1146.png|129]]"
]
},
{
"q": "[[img:img/diskret/1147.png|423]]",
"a": [
"I",
"I and II",
"V",
"III, IV",
"I, II, III"
]
},
{
"q": "[[img:img/diskret/1148.png|415]]",
"a": [
"1",
"5",
"4",
"2",
"3"
]
},
{
"q": "Suppose a Boolean function of three variables is false for exactly 8input combinations. The PCNF will have how many disjunctive clauses (maxterms)?",
"a": [
"8",
"2",
"7",
"3",
"4"
]
},
{
"q": "[[img:img/diskret/1149.png|425]]",
"a": [
"[[img:img/diskret/1153.png|431]]",
"[[img:img/diskret/1150.png|426]]",
"[[img:img/diskret/1151.png|428]]",
"[[img:img/diskret/1152.png|429]]",
"[[img:img/diskret/1154.png|422]]"
]
},
{
"q": "[[img:img/diskret/1155.png|417]]",
"a": [
"[[img:img/diskret/1158.png|431]]",
"[[img:img/diskret/1156.png|426]]",
"[[img:img/diskret/1157.png|418]]",
"[[img:img/diskret/1159.png|434]]",
"[[img:img/diskret/1160.png|434]]"
]
},
{
"q": "[[img:img/diskret/1161.png|434]]",
"a": [
"[[img:img/diskret/1165.png|429]]",
"[[img:img/diskret/1162.png|437]]",
"[[img:img/diskret/1163.png|431]]",
"[[img:img/diskret/1164.png|435]]",
"[[img:img/diskret/1166.png|428]]"
]
},
{
"q": "[[img:img/diskret/1167.png|432]]",
"a": [
"[[img:img/diskret/1172.png|429]]",
"[[img:img/diskret/1168.png|436]]",
"[[img:img/diskret/1169.png|436]]",
"[[img:img/diskret/1170.png|433]]",
"[[img:img/diskret/1171.png|437]]"
]
},
{
"q": "[[img:img/diskret/1173.png|434]]",
"a": [
"[[img:img/diskret/1178.png|396]]",
"[[img:img/diskret/1174.png|396]]",
"[[img:img/diskret/1175.png|381]]",
"[[img:img/diskret/1176.png|398]]",
"[[img:img/diskret/1177.png|396]]"
]
},
{
"q": "[[img:img/diskret/1179.png|424]]",
"a": [
"[[img:img/diskret/1180.png|435]]",
"[[img:img/diskret/1181.png|400]]",
"none of them",
"[[img:img/diskret/1182.png|396]]",
"[[img:img/diskret/1183.png|396]]"
]
},
{
"q": "[[img:img/diskret/1184.png|435]]",
"a": [
"[[img:img/diskret/1185.png|396]]",
"[[img:img/diskret/1186.png|396]]",
"[[img:img/diskret/1187.png|376]]",
"[[img:img/diskret/1188.png|396]]",
"[[img:img/diskret/1189.png|396]]"
]
},
{
"q": "[[img:img/diskret/1190.png|435]]",
"a": [
"[[img:img/diskret/1194.png|406]]",
"[[img:img/diskret/1191.png|436]]",
"[[img:img/diskret/1192.png|429]]",
"[[img:img/diskret/1193.png|432]]",
"[[img:img/diskret/1195.png|406]]"
]
},
{
"q": "[[img:img/diskret/1196.png|440]]",
"a": [
"[[img:img/diskret/1199.png|178]]",
"[[img:img/diskret/1197.png|193]]",
"[[img:img/diskret/1198.png|168]]",
"[[img:img/diskret/1200.png|173]]",
"[[img:img/diskret/1201.png|143]]"
]
},
{
"q": "[[img:img/diskret/1202.png|441]]",
"a": [
"[[img:img/diskret/1203.png|243]]",
"[[img:img/diskret/1204.png|380]]",
"[[img:img/diskret/1205.png|331]]",
"[[img:img/diskret/1206.png|356]]",
"[[img:img/diskret/1207.png|350]]"
]
},
{
"q": "[[img:img/diskret/1208.png|427]]",
"a": [
"[[img:img/diskret/1209.png|434]]",
"[[img:img/diskret/1210.png|284]]",
"[[img:img/diskret/1211.png|178]]",
"[[img:img/diskret/1212.png|196]]",
"[[img:img/diskret/1213.png|186]]"
]
},
{
"q": "[[img:img/diskret/1214.png|432]]",
"a": [
"[[img:img/diskret/1215.png|61]]",
"[[img:img/diskret/1216.png|44]]",
"[[img:img/diskret/1217.png|60]]",
"[[img:img/diskret/1218.png|52]]",
"[[img:img/diskret/1219.png|60]]"
]
},
{
"q": "[[img:img/diskret/1220.png|432]]",
"a": [
"[[img:img/diskret/1222.png|44]]",
"[[img:img/diskret/1221.png|52]]",
"[[img:img/diskret/1223.png|59]]",
"[[img:img/diskret/1224.png|59]]",
"[[img:img/diskret/1225.png|60]]"
]
},
{
"q": "[[img:img/diskret/1226.png|437]]",
"a": [
"[[img:img/diskret/1228.png|52]]",
"[[img:img/diskret/1227.png|60]]",
"[[img:img/diskret/1229.png|44]]",
"[[img:img/diskret/1230.png|56]]",
"[[img:img/diskret/1231.png|60]]"
]
},
{
"q": "[[img:img/diskret/1232.png|438]]",
"a": [
"[[img:img/diskret/1235.png|60]]",
"[[img:img/diskret/1233.png|44]]",
"[[img:img/diskret/1234.png|60]]",
"[[img:img/diskret/1236.png|61]]",
"[[img:img/diskret/1237.png|52]]"
]
},
{
"q": "[[img:img/diskret/1238.png|439]]",
"a": [
"[[img:img/diskret/1239.png|111]]",
"[[img:img/diskret/1240.png|119]]",
"[[img:img/diskret/1241.png|108]]",
"[[img:img/diskret/1242.png|118]]",
"[[img:img/diskret/1243.png|128]]"
]
},
{
"q": "[[img:img/diskret/1244.png|438]]",
"a": [
"[[img:img/diskret/1247.png|120]]",
"[[img:img/diskret/1245.png|128]]",
"[[img:img/diskret/1246.png|120]]",
"[[img:img/diskret/1248.png|119]]",
"[[img:img/diskret/1249.png|118]]"
]
},
{
"q": "[[img:img/diskret/1250.png|435]]",
"a": [
"[[img:img/diskret/1251.png|292]]",
"[[img:img/diskret/1252.png|244]]",
"[[img:img/diskret/1253.png|288]]",
"[[img:img/diskret/1254.png|291]]",
"[[img:img/diskret/1255.png|220]]"
]
},
{
"q": "[[img:img/diskret/1256.png|434]]",
"a": [
"[[img:img/diskret/1257.png|128]]",
"[[img:img/diskret/1258.png|119]]",
"[[img:img/diskret/1259.png|119]]",
"[[img:img/diskret/1260.png|136]]",
"[[img:img/diskret/1261.png|97]]"
]
},
{
"q": "[[img:img/diskret/1262.png|430]]",
"a": [
"[[img:img/diskret/1264.png|207]]",
"[[img:img/diskret/1263.png|206]]",
"[[img:img/diskret/1265.png|169]]",
"[[img:img/diskret/1266.png|163]]",
"[[img:img/diskret/1267.png|164]]"
]
},
{
"q": "[[img:img/diskret/1268.png|436]]",
"a": [
"[[img:img/diskret/1273.png|179]]",
"[[img:img/diskret/1269.png|139]]",
"[[img:img/diskret/1270.png|120]]",
"[[img:img/diskret/1271.png|120]]",
"[[img:img/diskret/1272.png|120]]"
]
},
{
"q": "[[img:img/diskret/1274.png|437]]",
"a": [
"[[img:img/diskret/1275.png|206]]",
"[[img:img/diskret/1276.png|151]]",
"[[img:img/diskret/1277.png|155]]",
"[[img:img/diskret/1278.png|173]]",
"[[img:img/diskret/1279.png|173]]"
]
},
{
"q": "[[img:img/diskret/1280.png|427]]",
"a": [
"[[img:img/diskret/1281.png|161]]",
"[[img:img/diskret/1282.png|163]]",
"[[img:img/diskret/1283.png|163]]",
"[[img:img/diskret/1284.png|163]]",
"[[img:img/diskret/1285.png|161]]"
]
},
{
"q": "[[img:img/diskret/1286.png|440]]",
"a": [
"[[img:img/diskret/1287.png|82]]",
"[[img:img/diskret/1288.png|138]]",
"[[img:img/diskret/1289.png|136]]",
"[[img:img/diskret/1290.png|92]]",
"[[img:img/diskret/1291.png|92]]"
]
},
{
"q": "[[img:img/diskret/1292.png|333]]",
"a": [
"[[img:img/diskret/1294.png|128]]",
"[[img:img/diskret/1293.png|128]]",
"[[img:img/diskret/1295.png|83]]",
"[[img:img/diskret/1296.png|84]]",
"[[img:img/diskret/1297.png|104]]"
]
},
{
"q": "[[img:img/diskret/1298.png|433]]",
"a": [
"[[img:img/diskret/1303.png|128]]",
"[[img:img/diskret/1299.png|84]]",
"[[img:img/diskret/1300.png|104]]",
"[[img:img/diskret/1301.png|83]]",
"[[img:img/diskret/1302.png|107]]"
]
},
{
"q": "Which of the given statements is a formula?",
"a": [
"[[img:img/diskret/1308.png|110]]",
"[[img:img/diskret/1304.png|65]]",
"[[img:img/diskret/1305.png|110]]",
"[[img:img/diskret/1306.png|72]]",
"[[img:img/diskret/1307.png|118]]"
]
},
{
"q": "[[img:img/diskret/1309.png|433]]",
"a": [
"[[img:img/diskret/1310.png|48]]",
"[[img:img/diskret/1311.png|59]]",
"[[img:img/diskret/1312.png|48]]",
"[[img:img/diskret/1313.png|48]]",
"[[img:img/diskret/1314.png|40]]"
]
},
{
"q": "[[img:img/diskret/1315.png|436]]",
"a": [
"[[img:img/diskret/1316.png|48]]",
"[[img:img/diskret/1317.png|59]]",
"[[img:img/diskret/1318.png|48]]",
"[[img:img/diskret/1319.png|48]]",
"[[img:img/diskret/1320.png|40]]"
]
},
{
"q": "[[img:img/diskret/1321.png|430]]",
"a": [
"[[img:img/diskret/1322.png|48]]",
"[[img:img/diskret/1323.png|59]]",
"[[img:img/diskret/1324.png|40]]",
"[[img:img/diskret/1325.png|48]]",
"[[img:img/diskret/1326.png|48]]"
]
},
{
"q": "[[img:img/diskret/1327.png|438]]",
"a": [
"[[img:img/diskret/1328.png|246]]",
"f must be non-linear",
"f must be a linear function",
"[[img:img/diskret/1329.png|261]]",
"f must be monotonic"
]
},
{
"q": "[[img:img/diskret/1330.png|434]]",
"a": [
"[[img:img/diskret/1335.png|131]]",
"[[img:img/diskret/1331.png|131]]",
"[[img:img/diskret/1332.png|130]]",
"[[img:img/diskret/1333.png|128]]",
"[[img:img/diskret/1334.png|129]]"
]
},
{
"q": "[[img:img/diskret/1336.png|439]]",
"a": [
"[[img:img/diskret/1339.png|75]]",
"[[img:img/diskret/1337.png|81]]",
"[[img:img/diskret/1338.png|84]]",
"[[img:img/diskret/1340.png|72]]",
"[[img:img/diskret/1341.png|72]]"
]
},
{
"q": "[[img:img/diskret/1342.png|439]]",
"a": [
"[[img:img/diskret/1345.png|82]]",
"[[img:img/diskret/1343.png|76]]",
"[[img:img/diskret/1344.png|83]]",
"[[img:img/diskret/1346.png|74]]",
"[[img:img/diskret/1347.png|76]]"
]
},
{
"q": "[[img:img/diskret/1348.png|438]]",
"a": [
"[[img:img/diskret/1352.png|76]]",
"[[img:img/diskret/1349.png|76]]",
"[[img:img/diskret/1350.png|76]]",
"[[img:img/diskret/1351.png|77]]",
"[[img:img/diskret/1353.png|75]]"
]
},
{
"q": "[[img:img/diskret/1354.png|437]]",
"a": [
"[[img:img/diskret/1356.png|76]]",
"[[img:img/diskret/1355.png|74]]",
"[[img:img/diskret/1357.png|84]]",
"[[img:img/diskret/1358.png|74]]",
"[[img:img/diskret/1359.png|76]]"
]
},
{
"q": "[[img:img/diskret/1360.png|436]]",
"a": [
"[[img:img/diskret/1363.png|193]]",
"[[img:img/diskret/1361.png|191]]",
"[[img:img/diskret/1362.png|192]]",
"[[img:img/diskret/1364.png|200]]",
"[[img:img/diskret/1365.png|190]]"
]
},
{
"q": "In what case can the given formula be fulfilled?",
"a": [
"if he gets a correct mark in at least one set",
"if he gets true and false marks in the tests he was assigned",
"if he gets the correct grade in all collections",
"if he gets a false mark in a collection",
"if the opposite sums are equal"
]
},
{
"q": "When does a given formula become a tautology?",
"a": [
"if he gets the correct grade in all collections, he gets it",
"if he receives true and false marks in the tests he is assigned",
"if he gets a false mark in a collection",
"if he gets a correct mark in a collection",
"a false price in all collections to which he is assigned"
]
},
{
"q": "[[img:img/diskret/1366.png|374]]",
"a": [
"[[img:img/diskret/1367.png|158]]",
"[[img:img/diskret/1368.png|158]]",
"[[img:img/diskret/1369.png|160]]",
"[[img:img/diskret/1370.png|160]]",
"[[img:img/diskret/1371.png|158]]"
]
},
{
"q": "[[img:img/diskret/1372.png|318]]",
"a": [
"[[img:img/diskret/1375.png|138]]",
"[[img:img/diskret/1373.png|134]]",
"[[img:img/diskret/1374.png|134]]",
"[[img:img/diskret/1376.png|136]]",
"[[img:img/diskret/1377.png|133]]"
]
},
{
"q": "[[img:img/diskret/1378.png|435]]",
"a": [
"[[img:img/diskret/1380.png|109]]",
"[[img:img/diskret/1379.png|109]]",
"[[img:img/diskret/1381.png|110]]",
"[[img:img/diskret/1382.png|101]]",
"[[img:img/diskret/1383.png|127]]"
]
},
{
"q": "[[img:img/diskret/1384.png|436]]",
"a": [
"[[img:img/diskret/1386.png|148]]",
"[[img:img/diskret/1385.png|148]]",
"[[img:img/diskret/1387.png|136]]",
"[[img:img/diskret/1388.png|136]]",
"[[img:img/diskret/1389.png|148]]"
]
},
{
"q": "[[img:img/diskret/1390.png|433]]",
"a": [
"[[img:img/diskret/1392.png|123]]",
"[[img:img/diskret/1391.png|120]]",
"[[img:img/diskret/1393.png|120]]",
"[[img:img/diskret/1394.png|123]]",
"[[img:img/diskret/1395.png|123]]"
]
},
{
"q": "[[img:img/diskret/1396.png|434]]",
"a": [
"[[img:img/diskret/1401.png|179]]",
"[[img:img/diskret/1397.png|179]]",
"[[img:img/diskret/1398.png|172]]",
"[[img:img/diskret/1399.png|179]]",
"[[img:img/diskret/1400.png|180]]"
]
},
{
"q": "[[img:img/diskret/1402.png|436]]",
"a": [
"equivalence function",
"web",
"coimplication function",
"negation function",
"logic function"
]
},
{
"q": "[[img:img/diskret/1403.png|438]]",
"a": [
"implication function",
"Scheffer function",
"disjunction function",
"equivalence function",
"conjunction function"
]
},
{
"q": "[[img:img/diskret/1404.png|434]]",
"a": [
"[[img:img/diskret/1406.png|64]]",
"[[img:img/diskret/1405.png|59]]",
"[[img:img/diskret/1407.png|59]]",
"[[img:img/diskret/1408.png|58]]",
"[[img:img/diskret/1409.png|55]]"
]
},
{
"q": "[[img:img/diskret/1410.png|437]]",
"a": [
"[[img:img/diskret/1412.png|100]]",
"[[img:img/diskret/1411.png|155]]",
"[[img:img/diskret/1413.png|129]]",
"[[img:img/diskret/1414.png|131]]",
"[[img:img/diskret/1415.png|145]]"
]
},
{
"q": "[[img:img/diskret/1416.png|435]]",
"a": [
"[[img:img/diskret/1421.png|320]]",
"[[img:img/diskret/1417.png|186]]",
"[[img:img/diskret/1418.png|217]]",
"[[img:img/diskret/1419.png|239]]",
"[[img:img/diskret/1420.png|142]]"
]
},
{
"q": "[[img:img/diskret/1422.png|425]]",
"a": [
"[[img:img/diskret/1423.png|123]]",
"[[img:img/diskret/1424.png|121]]",
"[[img:img/diskret/1425.png|121]]",
"[[img:img/diskret/1426.png|121]]",
"[[img:img/diskret/1427.png|122]]"
]
},
{
"q": "What is the number of sets for which the 10-variable logical algebraic function is defined?",
"a": [
"1024",
"2",
"10",
"16",
"8"
]
},
{
"q": "[[img:img/diskret/1428.png|61]]",
"a": [
"[[img:img/diskret/1432.png|218]]",
"[[img:img/diskret/1429.png|69]]",
"[[img:img/diskret/1430.png|50]]",
"[[img:img/diskret/1431.png|88]]",
"[[img:img/diskret/1433.png|64]]"
]
},
{
"q": "Which logical act corresponds to the negation of the disjunction of two considerations?",
"a": [
"Pierce axis",
"Scheffer line",
"implication",
"equivalence",
"disjunction"
]
},
{
"q": "A statement that is true when both statements are true or both statements are false is called the ...... of these two statements.",
"a": [
"equivalence",
"disjunction",
"implication",
"conjunction",
"denial"
]
},
{
"q": "[[img:img/diskret/1434.png|436]]",
"a": [
"implication",
"disjunction",
"conjunction",
"denial",
"equivalence"
]
},
{
"q": "An opinion that is true when one of the two opinions is true and the other is false is called their ...",
"a": [
"disjunction",
"conjunction",
"implication",
"denial",
"equivalence"
]
},
{
"q": "If both statements are false, the statement that is false and true in other cases is called their .......",
"a": [
"disjunction",
"denial",
"implication",
"Negation of conjunction",
"equivalence"
]
},
{
"q": "[[img:img/diskret/1435.png|425]]",
"a": [
"bijection",
"none of them",
"inverse function",
"injection",
"surjection"
]
},
{
"q": "[[img:img/diskret/1436.png|432]]",
"a": [
"bijection",
"none of them",
"inverse function",
"injection",
"surjection"
]
},
{
"q": "[[img:img/diskret/1437.png|416]]",
"a": [
"injection",
"bijection",
"inverse function",
"none of them",
"surjection"
]
},
{
"q": "[[img:img/diskret/1438.png|412]]",
"a": [
"bijection",
"none",
"surjection",
"injection",
"inverse function"
]
},
{
"q": "What is an arithmetical set?",
"a": [
"A non-empty set that is identical to the set of natural numbers",
"A non-empty set that is identical to the set of integers",
"A subset of the set of natural numbers",
"A non-empty set that is equivalent to the set of real numbers",
"A non-empty set equal to the set of natural numbers"
]
},
{
"q": "[[img:img/diskret/1439.png|413]]",
"a": [
"bijection",
"inverse function",
"injection",
"surjection",
"none of them"
]
},
{
"q": "[[img:img/diskret/1440.png|439]]",
"a": [
"not reflexive, symmetrical, transitive",
"not reflexive, not symmetrical, not transitive",
"is antisymmetric, reflexive, transitive",
"it is reflexive, not symmetrical, but transitive",
"reflexive, symmetrical, transitive"
]
},
{
"q": "[[img:img/diskret/1441.png|428]]",
"a": [
"not reflexive, symmetrical, not transitive",
"reflexive, symmetrical, transitive",
"it is reflexive, not symmetrical, but transitive",
"not reflexive, not symmetrical, not transitive",
"is antisymmetric, reflexive, transitive"
]
},
{
"q": "[[img:img/diskret/1442.png|434]]",
"a": [
"not reflexive, symmetrical, not transitive",
"reflexive, symmetrical, transitive",
"is antisymmetric, reflexive, transitive",
"not reflexive, not symmetrical, not transitive",
"it is reflexive, not symmetrical, but transitive"
]
},
{
"q": "[[img:img/diskret/1443.png|439]]",
"a": [
"reflexive, symmetrical, transitive",
"it is reflexive, not symmetrical, but transitive",
"not reflexive, not symmetrical, not transitive",
"is antisymmetric, reflexive, transitive",
"is reflexive, symmetric, not transitive"
]
},
{
"q": "[[img:img/diskret/1444.png|430]]",
"a": [
"not reflexive, not symmetrical, transitive",
"it is reflexive, not symmetrical, but transitive",
"reflexive, symmetrical, transitive",
"not reflexive, not symmetrical, not transitive",
"is antisymmetric, reflexive, transitive"
]
},
{
"q": "[[img:img/diskret/1445.png|421]]",
"a": [
"[[img:img/diskret/1449.png|168]]",
"[[img:img/diskret/1446.png|125]]",
"[[img:img/diskret/1447.png|166]]",
"[[img:img/diskret/1448.png|160]]",
"[[img:img/diskret/1450.png|52]]"
]
},
{
"q": "[[img:img/diskret/1451.png|430]]",
"a": [
"[[img:img/diskret/1454.png|160]]",
"[[img:img/diskret/1452.png|185]]",
"[[img:img/diskret/1453.png|162]]",
"[[img:img/diskret/1455.png|156]]",
"[[img:img/diskret/1456.png|158]]"
]
},
{
"q": "Binary relation R defined in set M is called equivalence binary relation when it has what properties?",
"a": [
"Reflexivity, symmetry, transitivity",
"Symmetry, transitivity,",
"antireflexivity, antisymmetry, transitivity",
"Antireflexivity, symmetry , transitivity",
"Reflexivity, antisymmetry, transitivity"
]
},
{
"q": "[[img:img/diskret/1457.png|436]]",
"a": [
"Reflexivity ,antisymmetry , transitivity",
"Reflexivity ,antisymmetry , antitransitivity",
"Antireflexivity ,antisymmetry , transitivity",
"Reflexivity ,symmetry , transitivity",
"Antisymmetry , symmetry , transitivity"
]
},
{
"q": "[[img:img/diskret/1458.png|440]]",
"a": [
"not reflexive, not symmetrical, transitive",
"is antisymmetric, reflexive, transitive",
"reflexive, not symmetrical,  transitive",
"not reflexive, not symmetrical, not transitive",
"reflexive, symmetrical, transitive"
]
},
{
"q": "[[img:img/diskret/1459.png|420]]",
"a": [
"[[img:img/diskret/1461.png|190]]",
"[[img:img/diskret/1460.png|189]]",
"[[img:img/diskret/1462.png|188]]",
"[[img:img/diskret/1463.png|190]]",
"[[img:img/diskret/1464.png|188]]"
]
},
{
"q": "[[img:img/diskret/1465.png|434]]",
"a": [
"not reflexive, not symmetrical, transitive",
"is antisymmetric, reflexive, transitive",
"reflexive, not symmetrical,  transitive",
"not reflexive, not symmetrical, not transitive",
"reflexive, symmetrical, transitive"
]
},
{
"q": "[[img:img/diskret/1466.png|433]]",
"a": [
"[[img:img/diskret/1471.png|240]]",
"[[img:img/diskret/1467.png|239]]",
"[[img:img/diskret/1468.png|161]]",
"[[img:img/diskret/1469.png|189]]",
"[[img:img/diskret/1470.png|240]]"
]
},
{
"q": "[[img:img/diskret/1472.png|440]]",
"a": [
"not reflexive, symmetrical, transitive",
"is antisymmetric, reflexive, transitive",
"not reflexive, not symmetrical, not transitive",
"it is reflexive, not symmetrical, but transitive",
"reflexive, symmetrical, transitive"
]
},
{
"q": "[[img:img/diskret/1473.png|433]]",
"a": [
"not reflexive, symmetrical, transitive",
"is antisymmetric, reflexive, transitive",
"not reflexive, not symmetrical, not transitive",
"reflexive, symmetrical, transitive",
"it is reflexive, not symmetrical, but transitive"
]
},
{
"q": "[[img:img/diskret/1474.png|432]]",
"a": [
"[[img:img/diskret/1475.png|437]]",
"[[img:img/diskret/1476.png|438]]",
"[[img:img/diskret/1477.png|425]]",
"[[img:img/diskret/1478.png|276]]",
"[[img:img/diskret/1479.png|431]]"
]
},
{
"q": "[[img:img/diskret/1480.png|430]]",
"a": [
"[[img:img/diskret/1483.png|142]]",
"[[img:img/diskret/1481.png|97]]",
"[[img:img/diskret/1482.png|101]]",
"[[img:img/diskret/1484.png|52]]",
"[[img:img/diskret/1485.png|255]]"
]
},
{
"q": "[[img:img/diskret/1486.png|416]]",
"a": [
"[[img:img/diskret/1491.png|160]]",
"[[img:img/diskret/1487.png|160]]",
"[[img:img/diskret/1488.png|186]]",
"[[img:img/diskret/1489.png|174]]",
"[[img:img/diskret/1490.png|160]]"
]
},
{
"q": "[[img:img/diskret/1492.png|439]]",
"a": [
"not reflexive, symmetrical, transitive",
"is antisymmetric, reflexive, transitive",
"it is reflexive, not symmetrical, but transitive",
"reflexive, symmetrical, transitive",
"not reflexive, not symmetrical, not transitive"
]
},
{
"q": "[[img:img/diskret/1493.png|417]]",
"a": [
"[[img:img/diskret/1495.png|256]]",
"[[img:img/diskret/1494.png|130]]",
"[[img:img/diskret/1496.png|212]]",
"[[img:img/diskret/1497.png|132]]",
"[[img:img/diskret/1498.png|132]]"
]
},
{
"q": "[[img:img/diskret/1499.png|427]]",
"a": [
"[[img:img/diskret/1500.png|160]]",
"[[img:img/diskret/1501.png|172]]",
"[[img:img/diskret/1502.png|132]]",
"[[img:img/diskret/1503.png|175]]",
"[[img:img/diskret/1504.png|133]]"
]
},
{
"q": "[[img:img/diskret/1505.png|435]]",
"a": [
"6",
"5",
"2",
"3",
"4"
]
},
{
"q": "[[img:img/diskret/1506.png|434]]",
"a": [
"[[img:img/diskret/1507.png|269]]",
"[[img:img/diskret/1508.png|167]]",
"[[img:img/diskret/1509.png|211]]",
"[[img:img/diskret/1510.png|84]]",
"[[img:img/diskret/1511.png|185]]"
]
},
{
"q": "[[img:img/diskret/1512.png|345]]",
"a": [
"[[img:img/diskret/1513.png|247]]",
"[[img:img/diskret/1514.png|12]]",
"[[img:img/diskret/1515.png|201]]",
"[[img:img/diskret/1516.png|122]]",
"[[img:img/diskret/1517.png|52]]"
]
},
{
"q": "How is the concept of algebra defined?",
"a": [
"The combination of a set M with a set of actions T defined in itself is called an algebra.",
"A subset T of a set M is called an algebra.",
"none",
"The set of actions T defined in the set M is called an algebra.",
"The combination of M with M is called an algebra."
]
},
{
"q": "[[img:img/diskret/1518.png|433]]",
"a": [
"Absorption law",
"De-Morgan's law",
"Law of associativity",
"Law of idempotency",
"Law of distributivity"
]
},
{
"q": "[[img:img/diskret/1519.png|398]]",
"a": [
"[[img:img/diskret/1520.png|235]]",
"[[img:img/diskret/1521.png|235]]",
"[[img:img/diskret/1522.png|285]]",
"[[img:img/diskret/1523.png|86]]",
"[[img:img/diskret/1524.png|234]]"
]
},
{
"q": "[[img:img/diskret/1525.png|438]]",
"a": [
"Absorption law",
"Law of associativity",
"Law of distributivity",
"De-Morgan's law",
"Law of idempotency"
]
},
{
"q": "[[img:img/diskret/1526.png|412]]",
"a": [
"3",
"7",
"8",
"5",
"6"
]
},
{
"q": "[[img:img/diskret/1527.png|420]]",
"a": [
"[[img:img/diskret/1532.png|69]]",
"[[img:img/diskret/1528.png|69]]",
"[[img:img/diskret/1529.png|56]]",
"[[img:img/diskret/1530.png|56]]",
"[[img:img/diskret/1531.png|84]]"
]
},
{
"q": "[[img:img/diskret/1533.png|313]]",
"a": [
"[[img:img/diskret/1538.png|48]]",
"[[img:img/diskret/1534.png|48]]",
"[[img:img/diskret/1535.png|48]]",
"[[img:img/diskret/1536.png|43]]",
"[[img:img/diskret/1537.png|36]]"
]
},
{
"q": "Which of the following formulas is an insertion and exclusion formula?",
"a": [
"[[img:img/diskret/1540.png|228]]",
"[[img:img/diskret/1539.png|118]]",
"[[img:img/diskret/1541.png|145]]",
"[[img:img/diskret/1542.png|112]]",
"[[img:img/diskret/1543.png|148]]"
]
},
{
"q": "[[img:img/diskret/1544.png|426]]",
"a": [
"[[img:img/diskret/1546.png|198]]",
"[[img:img/diskret/1545.png|234]]",
"[[img:img/diskret/1547.png|232]]",
"[[img:img/diskret/1548.png|189]]",
"[[img:img/diskret/1549.png|232]]"
]
},
{
"q": "[[img:img/diskret/1550.png|281]]",
"a": [
"[[img:img/diskret/1552.png|22]]",
"[[img:img/diskret/1551.png|20]]",
"[[img:img/diskret/1553.png|19]]",
"[[img:img/diskret/1554.png|14]]",
"[[img:img/diskret/1555.png|38]]"
]
},
{
"q": "Find the number of all subsets of a set with 6 elements.",
"a": [
"64",
"3",
"2",
"18",
"12"
]
},
{
"q": "Find the number of all subsets of a 4-element set.",
"a": [
"16",
"14",
"13",
"12",
"15"
]
},
{
"q": "Which of the following relations is correct?",
"a": [
"[[img:img/diskret/1559.png|68]]",
"[[img:img/diskret/1556.png|70]]",
"[[img:img/diskret/1557.png|64]]",
"[[img:img/diskret/1558.png|73]]",
"[[img:img/diskret/1560.png|73]]"
]
},
{
"q": "Which of the following relations is correct?",
"a": [
"[[img:img/diskret/1565.png|65]]",
"[[img:img/diskret/1561.png|73]]",
"[[img:img/diskret/1562.png|75]]",
"[[img:img/diskret/1563.png|63]]",
"[[img:img/diskret/1564.png|70]]"
]
},
{
"q": "Which of the following relations is correct?",
"a": [
"[[img:img/diskret/1568.png|69]]",
"[[img:img/diskret/1566.png|69]]",
"[[img:img/diskret/1567.png|63]]",
"[[img:img/diskret/1569.png|72]]",
"[[img:img/diskret/1570.png|68]]"
]
},
{
"q": "Which of the following relations is correct?",
"a": [
"[[img:img/diskret/1574.png|78]]",
"[[img:img/diskret/1571.png|70]]",
"[[img:img/diskret/1572.png|69]]",
"[[img:img/diskret/1573.png|66]]",
"[[img:img/diskret/1575.png|62]]"
]
},
{
"q": "Which of the following relationships is correct?",
"a": [
"[[img:img/diskret/1577.png|59]]",
"[[img:img/diskret/1576.png|69]]",
"[[img:img/diskret/1578.png|62]]",
"[[img:img/diskret/1579.png|70]]",
"[[img:img/diskret/1580.png|66]]"
]
},
{
"q": "[[img:img/diskret/1581.png|440]]",
"a": [
"[[img:img/diskret/1584.png|108]]",
"[[img:img/diskret/1582.png|115]]",
"[[img:img/diskret/1583.png|116]]",
"[[img:img/diskret/1585.png|80]]",
"[[img:img/diskret/1586.png|108]]"
]
},
{
"q": "[[img:img/diskret/1587.png|356]]",
"a": [
"[[img:img/diskret/1590.png|40]]",
"[[img:img/diskret/1588.png|73]]",
"[[img:img/diskret/1589.png|40]]",
"[[img:img/diskret/1591.png|63]]",
"[[img:img/diskret/1592.png|60]]"
]
},
{
"q": "[[img:img/diskret/1593.png|427]]",
"a": [
"Distributiveness",
"Commutativity",
"Reflexivity",
"Transitivity",
"Associativity"
]
},
{
"q": "[[img:img/diskret/1594.png|434]]",
"a": [
"I and V",
"IV and V",
"III and IV",
"I and II",
"II and V"
]
},
{
"q": "State the commutativity property.",
"a": [
"[[img:img/diskret/1595.png|95]]",
"[[img:img/diskret/1596.png|94]]",
"[[img:img/diskret/1597.png|80]]",
"[[img:img/diskret/1598.png|98]]",
"[[img:img/diskret/1599.png|110]]"
]
},
{
"q": "State the commutativity property.",
"a": [
"[[img:img/diskret/1602.png|98]]",
"[[img:img/diskret/1600.png|94]]",
"[[img:img/diskret/1601.png|80]]",
"[[img:img/diskret/1603.png|110]]",
"[[img:img/diskret/1604.png|99]]"
]
},
{
"q": "15 out of 100 tourists do not know English and French. If 40 tourists speak English and 60 tourists speak French, how many tourists speak both English and French?",
"a": [
"15",
"45",
"3",
"12",
"11"
]
},
{
"q": "[[img:img/diskret/1605.png|428]]",
"a": [
"[[img:img/diskret/1607.png|11]]",
"[[img:img/diskret/1606.png|19]]",
"[[img:img/diskret/1608.png|19]]",
"[[img:img/diskret/1609.png|11]]",
"[[img:img/diskret/1610.png|16]]"
]
},
{
"q": "[[img:img/diskret/1611.png|438]]",
"a": [
"[[img:img/diskret/1616.png|50]]",
"[[img:img/diskret/1612.png|96]]",
"[[img:img/diskret/1613.png|64]]",
"[[img:img/diskret/1614.png|81]]",
"[[img:img/diskret/1615.png|116]]"
]
},
{
"q": "[[img:img/diskret/1617.png|434]]",
"a": [
"[[img:img/diskret/1618.png|32]]",
"[[img:img/diskret/1619.png|72]]",
"[[img:img/diskret/1620.png|72]]",
"[[img:img/diskret/1621.png|55]]",
"[[img:img/diskret/1622.png|53]]"
]
},
{
"q": "[[img:img/diskret/1623.png|435]]",
"a": [
"[[img:img/diskret/1626.png|116]]",
"[[img:img/diskret/1624.png|64]]",
"[[img:img/diskret/1625.png|96]]",
"[[img:img/diskret/1627.png|81]]",
"[[img:img/diskret/1628.png|72]]"
]
},
{
"q": "[[img:img/diskret/1629.png|425]]",
"a": [
"[[img:img/diskret/1632.png|111]]",
"[[img:img/diskret/1630.png|72]]",
"[[img:img/diskret/1631.png|72]]",
"[[img:img/diskret/1633.png|71]]",
"[[img:img/diskret/1634.png|55]]"
]
},
{
"q": "Find the number of non-repeating arrangements of 4 elements from a set of 9 elements.",
"a": [
"[[img:img/diskret/1636.png|25]]",
"[[img:img/diskret/1635.png|25]]",
"[[img:img/diskret/1637.png|24]]",
"[[img:img/diskret/1638.png|25]]",
"[[img:img/diskret/1639.png|20]]"
]
},
{
"q": "There are 10 white and 5 black balloons. In how many ways can we choose 7 balls so that there are 3 black balls among them.",
"a": [
"[[img:img/diskret/1644.png|71]]",
"[[img:img/diskret/1640.png|23]]",
"[[img:img/diskret/1641.png|34]]",
"[[img:img/diskret/1642.png|33]]",
"[[img:img/diskret/1643.png|30]]"
]
},
{
"q": "In how many ways can you choose 4 books from 10 different books?",
"a": [
"[[img:img/diskret/1647.png|32]]",
"[[img:img/diskret/1645.png|20]]",
"[[img:img/diskret/1646.png|34]]",
"[[img:img/diskret/1648.png|30]]",
"[[img:img/diskret/1649.png|32]]"
]
},
{
"q": "There are 12 pages in the newspaper.In how many ways can you post 4 images one image per page?",
"a": [
"[[img:img/diskret/1652.png|33]]",
"[[img:img/diskret/1650.png|20]]",
"[[img:img/diskret/1651.png|45]]",
"[[img:img/diskret/1653.png|32]]",
"[[img:img/diskret/1654.png|30]]"
]
},
{
"q": "Find the number of binary compositions whose length is 8 and whose first character is 1.",
"a": [
"[[img:img/diskret/1655.png|23]]",
"0",
"[[img:img/diskret/1656.png|24]]",
"[[img:img/diskret/1657.png|25]]",
"24"
]
},
{
"q": "There are 30 students in the group. It is necessary to choose 2 group representatives.In how many ways can this be done?",
"a": [
"[[img:img/diskret/1659.png|33]]",
"[[img:img/diskret/1658.png|32]]",
"[[img:img/diskret/1660.png|33]]",
"[[img:img/diskret/1661.png|36]]",
"[[img:img/diskret/1662.png|34]]"
]
},
{
"q": "How many different words can be made from ABCD symbols? So that symbols B and C are next to each other.",
"a": [
"6",
"7",
"5",
"24",
"4"
]
},
{
"q": "How many different words can be made from the word ALMA?",
"a": [
"12",
"13",
"23",
"24",
"45"
]
},
{
"q": "Find the number of non-repeated sets of length 2 from a 3-element set.",
"a": [
"3",
"6",
"2",
"5",
"4"
]
},
{
"q": "Find the number of all possible permutations of length 4 from a set of 4 elements.",
"a": [
"24",
"5",
"6",
"8",
"12"
]
},
{
"q": "[[img:img/diskret/1663.png|422]]",
"a": [
"12",
"4",
"7",
"6",
"5"
]
},
{
"q": "[[img:img/diskret/1664.png|425]]",
"a": [
"3",
"4",
"6",
"5",
"7"
]
},
{
"q": "What set is the domain of the three-variable function .",
"a": [
"[[img:img/diskret/1665.png|135]]",
"none",
"[[img:img/diskret/1666.png|211]]",
"[[img:img/diskret/1667.png|40]]",
"[[img:img/diskret/1668.png|96]]"
]
},
{
"q": "[[img:img/diskret/1669.png|437]]",
"a": [
"[[img:img/diskret/1671.png|428]]",
"[[img:img/diskret/1670.png|257]]",
"[[img:img/diskret/1672.png|180]]",
"[[img:img/diskret/1673.png|160]]",
"[[img:img/diskret/1674.png|423]]"
]
},
{
"q": "[[img:img/diskret/1675.png|432]]",
"a": [
"8",
"4",
"5",
"6",
"3"
]
},
{
"q": "[[img:img/diskret/1676.png|430]]",
"a": [
"[[img:img/diskret/1679.png|148]]",
"[[img:img/diskret/1677.png|152]]",
"[[img:img/diskret/1678.png|152]]",
"[[img:img/diskret/1680.png|147]]",
"[[img:img/diskret/1681.png|147]]"
]
},
{
"q": "[[img:img/diskret/1682.png|435]]",
"a": [
"[[img:img/diskret/1686.png|432]]",
"[[img:img/diskret/1683.png|326]]",
"[[img:img/diskret/1684.png|272]]",
"[[img:img/diskret/1685.png|257]]",
"[[img:img/diskret/1687.png|326]]"
]
}
]
});
