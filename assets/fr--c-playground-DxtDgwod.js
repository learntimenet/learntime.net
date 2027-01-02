import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./addPageText-BJWMKwSE.js";import{t as a}from"./CPlaygroundPage-ChYyrtzM.js";import{t as o}from"./FrenchPlaygroundPage-DOjDxRBx.js";import{t as s}from"./frenchJavaScriptPlaygroundText-WNf8S6v1.js";var c=n(),l=e(),u=[{href:`/fr/quiz/c/`,label:`Quiz C`},{href:`/fr/quiz/cpp/`,label:`Quiz C++`},{href:`/fr/interview/cpp/`,label:`Questions d'entretien C++`},{href:`/fr/learning-paths/data-structures-and-algorithms/`,label:`Parcours structures de données et algorithmes`},{href:`/fr/playgrounds/linux/`,label:`Terminal Linux`}],d={"C playground":`Bac à sable C`,"Run C,":`Exécutez du C,`,"Write C, compile it and run it, with nothing to install and no account. Try your own code, or solve exercises that check your answer.":`Écrivez du C, compilez-le et exécutez-le, sans rien installer et sans compte. Essayez votre propre code, ou résolvez des exercices qui vérifient votre réponse.`,"A real C compiler, on your device":`Un vrai compilateur C, sur votre appareil`,"This is Clang 22, compiled to WebAssembly, with the C17 standard. Your code isn't sent to a server. The first run downloads about 29 megabytes, then your browser keeps them.":`C'est Clang 22, compilé en WebAssembly, avec la norme C17. Votre code n'est pas envoyé à un serveur. La première exécution télécharge environ 29 mégaoctets, que votre navigateur garde ensuite.`,"Read the warnings":`Lisez les avertissements`,"The compiler shows its warnings in red, with the line, even when the program runs. In C, a warning is often a bug: a wrong format in printf, or a variable with no value yet.":`Le compilateur affiche ses avertissements en rouge, avec la ligne, même quand le programme s'exécute. En C, un avertissement est souvent un bug\xA0: un mauvais format dans printf, ou une variable qui n'a pas encore de valeur.`,"What is different here":`Ce qui change ici`,"The program reads all its input from the field, so fill it before you run. Pointers take 4 bytes instead of 8, and there are no threads or network. A NULL pointer or an index outside an array stops the program, but other memory errors can go unseen.":`Le programme lit toute son entrée dans le champ\xA0: remplissez-le avant d'exécuter. Les pointeurs font 4 octets au lieu de 8, et il n'y a ni threads ni réseau. Un pointeur NULL ou un indice hors d'un tableau arrête le programme, mais d'autres erreurs de mémoire peuvent passer inaperçues.`,"Learn more about C":`En savoir plus sur le C`,"Your C code":`Votre code C`,"Program input":`Entrée du programme`,"What scanf, fgets and getchar read. Type it before you run.":`Ce que lisent scanf, fgets et getchar. Saisissez-la avant d'exécuter.`,"Loading the C compiler… It's large, so the first time can take a while.":`Chargement du compilateur C… Il est volumineux\xA0: la première fois peut être longue.`,"Loading the C compiler… {percent}%":`Chargement du compilateur C… {percent}\xA0%`,"Compiling and running…":`Compilation et exécution…`,"Your code doesn't compile: the first error is often the real one":`Votre code ne compile pas\xA0: la première erreur est souvent la bonne`,"The program crashed":`Le programme a planté`,"Ended with exit code {code}":`Terminé avec le code de sortie {code}`,"The C compiler couldn't be loaded, or it stopped working. Check your connection, then run again.":`Impossible de charger le compilateur C, ou il s'est arrêté. Vérifiez votre connexion, puis exécutez à nouveau.`,"The program crashed: it divided by zero.":`Le programme a planté\xA0: il a divisé par zéro.`,"The program crashed: it used memory that isn't its own. Look for a wrong pointer, or an index that is too large.":`Le programme a planté\xA0: il a utilisé une mémoire qui n'est pas la sienne. Cherchez un mauvais pointeur, ou un indice trop grand.`,"The program crashed: a function called itself too many times. Check the case that ends the recursion.":`Le programme a planté\xA0: une fonction s'est appelée elle-même trop de fois. Vérifiez le cas qui arrête la récursivité.`,"The program stopped itself, with abort() or a failed assert().":`Le programme s'est arrêté lui-même, avec abort() ou un assert() qui a échoué.`,"A C program starts in main, and there's none here. Add: int main(void) { return 0; }":`Un programme C commence dans main, et il n'y en a pas ici. Ajoutez\xA0: int main(void) { return 0; }`,"Hello, World":`Hello, World`,'#include <stdio.h>\n\nint main(void)\n{\n    char name[] = "Ada";\n    int year = 1972;\n    double pi = 3.14159;\n\n    printf("Hello, World!\\n");\n\n    // %s prints a text, %d a whole number, %.2f a number with 2 decimals.\n    printf("My name is %s.\\n", name);\n    printf("C was born in %d. Pi is about %.2f.\\n", year, pi);\n\n    for (int i = 3; i > 0; i--) {\n        printf("%d... ", i);\n    }\n    printf("go!\\n");\n\n    return 0;\n}\n':`#include <stdio.h>

int main(void)
{
    char name[] = "Ada";
    int year = 1972;
    double pi = 3.14159;

    printf("Bonjour, le monde\xA0!\\n");

    // %s affiche un texte, %d un entier, %.2f un nombre à 2 décimales.
    printf("Je m'appelle %s.\\n", name);
    printf("Le C est né en %d. Pi vaut environ %.2f.\\n", year, pi);

    for (int i = 3; i > 0; i--) {
        printf("%d... ", i);
    }
    printf("partez\xA0!\\n");

    return 0;
}
`,"Read the input":`Lire l'entrée`,'#include <stdio.h>\n\nint main(void)\n{\n    char name[50];\n    int count;\n\n    // The program reads the "Program input" field, below the code.\n    // scanf returns how many values it could read: always check it.\n    if (scanf("%49s %d", name, &count) != 2) {\n        printf("Type a name and a number of prices.\\n");\n        return 1;\n    }\n\n    double total = 0;\n    for (int i = 0; i < count; i++) {\n        double price;\n        if (scanf("%lf", &price) != 1) {\n            printf("Price %d is missing.\\n", i + 1);\n            return 1;\n        }\n        total += price;\n    }\n\n    printf("%s, you pay %.2f for %d items.\\n", name, total, count);\n    return 0;\n}\n':`#include <stdio.h>

int main(void)
{
    char name[50];
    int count;

    // Le programme lit le champ «\xA0Entrée du programme\xA0», sous le code.
    // scanf renvoie le nombre de valeurs lues\xA0: vérifiez-le toujours.
    if (scanf("%49s %d", name, &count) != 2) {
        printf("Saisissez un nom et un nombre de prix.\\n");
        return 1;
    }

    double total = 0;
    for (int i = 0; i < count; i++) {
        double price;
        if (scanf("%lf", &price) != 1) {
            printf("Il manque le prix %d.\\n", i + 1);
            return 1;
        }
        total += price;
    }

    printf("%s, vous payez %.2f pour %d articles.\\n", name, total, count);
    return 0;
}
`,Arrays:`Tableaux`,'#include <stdio.h>\n\n// A function can\'t know the length of an array: give it the length too.\ndouble average(const int values[], int count)\n{\n    int sum = 0;\n    for (int i = 0; i < count; i++) {\n        sum += values[i];\n    }\n    return (double)sum / count;\n}\n\nint main(void)\n{\n    int scores[] = {12, 18, 9, 15};\n    int count = sizeof scores / sizeof scores[0];\n\n    for (int i = 0; i < count; i++) {\n        printf("Score %d: %d\\n", i + 1, scores[i]);\n    }\n    printf("Average: %.2f\\n", average(scores, count));\n\n    return 0;\n}\n':`#include <stdio.h>

// Une fonction ne connaît pas la longueur d'un tableau\xA0: donnez-la aussi.
double average(const int values[], int count)
{
    int sum = 0;
    for (int i = 0; i < count; i++) {
        sum += values[i];
    }
    return (double)sum / count;
}

int main(void)
{
    int scores[] = {12, 18, 9, 15};
    int count = sizeof scores / sizeof scores[0];

    for (int i = 0; i < count; i++) {
        printf("Score %d\xA0: %d\\n", i + 1, scores[i]);
    }
    printf("Moyenne\xA0: %.2f\\n", average(scores, count));

    return 0;
}
`,Pointers:`Pointeurs`,'#include <stdio.h>\n\nvoid add_one(int *number)\n{\n    // *number is the variable the pointer points to.\n    *number = *number + 1;\n}\n\nint main(void)\n{\n    int age = 36;\n    int *pointer = &age; // &age is the address of age.\n\n    printf("Value: %d, through the pointer: %d\\n", age, *pointer);\n\n    add_one(&age);\n    printf("One year later: %d\\n", age);\n\n    // In an array, a pointer moves from one value to the next.\n    int numbers[] = {10, 20, 30};\n    for (int *p = numbers; p < numbers + 3; p++) {\n        printf("%d ", *p);\n    }\n    printf("\\n");\n\n    return 0;\n}\n':`#include <stdio.h>

void add_one(int *number)
{
    // *number est la variable vers laquelle pointe le pointeur.
    *number = *number + 1;
}

int main(void)
{
    int age = 36;
    int *pointer = &age; // &age est l'adresse de age.

    printf("Valeur\xA0: %d, par le pointeur\xA0: %d\\n", age, *pointer);

    add_one(&age);
    printf("Un an plus tard\xA0: %d\\n", age);

    // Dans un tableau, un pointeur avance d'une valeur à la suivante.
    int numbers[] = {10, 20, 30};
    for (int *p = numbers; p < numbers + 3; p++) {
        printf("%d ", *p);
    }
    printf("\\n");

    return 0;
}
`,Strings:`Chaînes`,'#include <ctype.h>\n#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char city[20] = "Paris";\n\n    // strlen doesn\'t count the hidden \'\\0\' that ends each string.\n    printf("%s has %zu letters\\n", city, strlen(city));\n\n    // == would compare addresses. strcmp compares the letters: 0 is equal.\n    if (strcmp(city, "Paris") == 0) {\n        printf("Same city\\n");\n    }\n\n    // snprintf never writes more than the array can hold.\n    char message[30];\n    snprintf(message, sizeof message, "Welcome to %s", city);\n\n    for (int i = 0; message[i] != \'\\0\'; i++) {\n        message[i] = toupper((unsigned char)message[i]);\n    }\n    printf("%s\\n", message);\n\n    return 0;\n}\n':`#include <ctype.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    char city[20] = "Paris";

    // strlen ne compte pas le '\\0' caché qui termine chaque chaîne.
    printf("%s a %zu lettres\\n", city, strlen(city));

    // == comparerait les adresses. strcmp compare les lettres\xA0: 0 si égales.
    if (strcmp(city, "Paris") == 0) {
        printf("Même ville\\n");
    }

    // snprintf n'écrit jamais plus que ce que le tableau peut contenir.
    char message[30];
    snprintf(message, sizeof message, "Bienvenue à %s", city);

    for (int i = 0; message[i] != '\\0'; i++) {
        message[i] = toupper((unsigned char)message[i]);
    }
    printf("%s\\n", message);

    return 0;
}
`,Structs:`Structures`,'#include <stdio.h>\n\ntypedef struct {\n    char name[30];\n    double price;\n    int stock;\n} Product;\n\n// A pointer avoids a copy, and lets the function change the product.\nvoid sell(Product *product, int quantity)\n{\n    if (quantity > product->stock) {\n        printf("Only %d left: %s\\n", product->stock, product->name);\n        return;\n    }\n    product->stock -= quantity;\n    printf("Sold %d x %s: %.2f\\n", quantity, product->name,\n           quantity * product->price);\n}\n\nint main(void)\n{\n    Product book = {.name = "C book", .price = 24.5, .stock = 3};\n\n    sell(&book, 2);\n    sell(&book, 2);\n\n    return 0;\n}\n':`#include <stdio.h>

typedef struct {
    char name[30];
    double price;
    int stock;
} Product;

// Un pointeur évite une copie, et permet de modifier le produit.
void sell(Product *product, int quantity)
{
    if (quantity > product->stock) {
        printf("Plus que %d\xA0: %s\\n", product->stock, product->name);
        return;
    }
    product->stock -= quantity;
    printf("Vendu %d x %s\xA0: %.2f\\n", quantity, product->name,
           quantity * product->price);
}

int main(void)
{
    Product book = {.name = "Livre de C", .price = 24.5, .stock = 3};

    sell(&book, 2);
    sell(&book, 2);

    return 0;
}
`,"malloc and free":`malloc et free`,'#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int capacity = 2;\n    int count = 0;\n    int *squares = malloc(capacity * sizeof *squares);\n    if (squares == NULL) return 1;\n\n    for (int i = 1; i <= 10; i++) {\n        if (count == capacity) {\n            // Full: ask for twice the space. The values are kept.\n            int *larger = realloc(squares, 2 * capacity * sizeof *squares);\n            if (larger == NULL) {\n                free(squares);\n                return 1;\n            }\n            squares = larger;\n            capacity *= 2;\n            printf("Space for %d numbers\\n", capacity);\n        }\n        squares[count++] = i * i;\n    }\n\n    for (int i = 0; i < count; i++) {\n        printf("%d ", squares[i]);\n    }\n    printf("\\n");\n\n    // Each malloc needs its free, once.\n    free(squares);\n    return 0;\n}\n':`#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int capacity = 2;
    int count = 0;
    int *squares = malloc(capacity * sizeof *squares);
    if (squares == NULL) return 1;

    for (int i = 1; i <= 10; i++) {
        if (count == capacity) {
            // Plein\xA0: demander deux fois plus de place. Les valeurs sont gardées.
            int *larger = realloc(squares, 2 * capacity * sizeof *squares);
            if (larger == NULL) {
                free(squares);
                return 1;
            }
            squares = larger;
            capacity *= 2;
            printf("De la place pour %d nombres\\n", capacity);
        }
        squares[count++] = i * i;
    }

    for (int i = 0; i < count; i++) {
        printf("%d ", squares[i]);
    }
    printf("\\n");

    // À chaque malloc son free, une seule fois.
    free(squares);
    return 0;
}
`,"Linked list":`Liste chaînée`,'#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int value;\n    struct Node *next;\n};\n\n// Adds a value at the start, and returns the new start of the list.\nstruct Node *push(struct Node *head, int value)\n{\n    struct Node *node = malloc(sizeof *node);\n    if (node == NULL) exit(1);\n    node->value = value;\n    node->next = head;\n    return node;\n}\n\nint main(void)\n{\n    struct Node *list = NULL;\n    for (int i = 1; i <= 4; i++) {\n        list = push(list, i * 10);\n    }\n\n    for (struct Node *node = list; node != NULL; node = node->next) {\n        printf("%d -> ", node->value);\n    }\n    printf("NULL\\n");\n\n    while (list != NULL) {\n        struct Node *next = list->next; // Read it before free.\n        free(list);\n        list = next;\n    }\n    return 0;\n}\n':`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

// Ajoute une valeur au début, et renvoie le nouveau début de la liste.
struct Node *push(struct Node *head, int value)
{
    struct Node *node = malloc(sizeof *node);
    if (node == NULL) exit(1);
    node->value = value;
    node->next = head;
    return node;
}

int main(void)
{
    struct Node *list = NULL;
    for (int i = 1; i <= 4; i++) {
        list = push(list, i * 10);
    }

    for (struct Node *node = list; node != NULL; node = node->next) {
        printf("%d -> ", node->value);
    }
    printf("NULL\\n");

    while (list != NULL) {
        struct Node *next = list->next; // À lire avant free.
        free(list);
        list = next;
    }
    return 0;
}
`,"Area of a rectangle":`Aire d'un rectangle`,"Write area(width, height), which returns the area of a rectangle: area(4, 3) returns 12.":`Écrivez area(width, height), qui renvoie l'aire d'un rectangle\xA0: area(4, 3) renvoie 12.`,"Replace return 0 with return and the product of the two sides. printf shows a value on the screen, but only return gives it back to the code that called the function.":`Remplacez return 0 par return suivi du produit des deux côtés. printf affiche une valeur à l'écran, mais seul return la donne au code qui a appelé la fonction.`,"Leap year":`Année bissextile`,"Write is_leap_year(year), which returns true for a leap year. A leap year can be divided by 4, but not by 100, unless it can be divided by 400: 2024 and 2000 are leap years, 1900 isn't.":`Écrivez is_leap_year(year), qui renvoie true pour une année bissextile. Elle est divisible par 4, mais pas par 100, sauf si elle est divisible par 400\xA0: 2024 et 2000 sont bissextiles, pas 1900.`,"year % 4 is what is left after dividing by 4, so it's 0 when the division is exact. Combine the three tests with && (and), || (or) and parentheses.":`Le modulo, year%4, donne le reste de la division par 4\xA0: il vaut 0 quand elle tombe juste. Combinez les trois tests avec && (et), || (ou) et des parenthèses.`,Factorial:`Factorielle`,"Write factorial(n), which returns 1 × 2 × … × n: factorial(5) returns 120, and factorial(0) returns 1. It must work up to 20.":`Écrivez factorial(n), qui renvoie 1 × 2 × … × n\xA0: factorial(5) renvoie 120, et factorial(0) renvoie 1. Elle doit marcher jusqu'à 20.`,"Start from 1 and multiply in a for loop. An int stops near 2 billion, and 13! is already more: keep the result in a long long.":`Partez de 1 et multipliez dans une boucle for. Un int s'arrête vers 2 milliards, et 13! dépasse déjà\xA0: gardez le résultat dans un long long.`,"Average of an array":`Moyenne d'un tableau`,"Write average(values, count), which returns the average of the numbers of an array: the average of 1 and 2 is 1.5. For an empty array, return 0.":`Écrivez average(values, count), qui renvoie la moyenne des nombres d'un tableau\xA0: la moyenne de 1 et 2 est 1,5. Pour un tableau vide, renvoyez 0.`,"In C, 3 / 2 is 1: two whole numbers give a whole number. Turn one of them into a double first: (double)sum / count. And never divide by a count of 0.":`En C, 3 / 2 vaut 1\xA0: deux entiers donnent un entier. Convertissez d'abord l'un des deux en double\xA0: (double)sum / count. Et ne divisez jamais par un count de 0.`,"Swap two variables":`Échanger deux variables`,"Write swap(a, b), which swaps the values of two variables. It receives their addresses: after swap(&x, &y), x has the value of y, and y the value of x.":`Écrivez swap(a, b), qui échange les valeurs de deux variables. Elle reçoit leurs adresses\xA0: après swap(&x, &y), x a la valeur de y, et y celle de x.`,"*a is the variable itself, and a is only its address. Save *a in a third variable before you replace it, or its value is lost.":`*a est la variable elle-même, et a n'est que son adresse. Gardez *a dans une troisième variable avant de la remplacer, sinon sa valeur est perdue.`,"Count a letter":`Compter une lettre`,"Write count_letter(text, letter), which returns how many times a letter appears in a string: count_letter(\"banana\", 'a') returns 3.":`Écrivez count_letter(text, letter), qui renvoie le nombre de fois où une lettre apparaît dans une chaîne\xA0: count_letter("banana", 'a') renvoie 3.`,"A string ends with the character '\\0': go through it with for (int i = 0; text[i] != '\\0'; i++). Compare two characters with ==, and write a character between single quotes.":`Une chaîne se termine par le caractère '\\0'\xA0: parcourez-la avec for (int i = 0; text[i] != '\\0'; i++). Comparez deux caractères avec ==, et écrivez un caractère entre guillemets simples.`,"Reverse an array":`Inverser un tableau`,"Write reverse(values, count), which reverses an array in place: {1, 2, 3} becomes {3, 2, 1}. It returns nothing: it changes the array it receives.":`Écrivez reverse(values, count), qui inverse un tableau sur place\xA0: {1, 2, 3} devient {3, 2, 1}. Elle ne renvoie rien\xA0: elle modifie le tableau qu'elle reçoit.`,"Swap the first value with the last one, the second with the one before last, and stop in the middle. The last index is count - 1, not count.":`Échangez la première valeur avec la dernière, la deuxième avec l'avant-dernière, et arrêtez-vous au milieu. Le dernier indice est count - 1, pas count.`,"Two results at once":`Deux résultats à la fois`,"Write min_max(values, count, min, max), which finds the smallest and the largest number of an array, and puts them in the variables min and max point to. The array has at least one value.":`Écrivez min_max(values, count, min, max), qui trouve le plus petit et le plus grand nombre d'un tableau, et les met dans les variables vers lesquelles pointent min et max. Le tableau a au moins une valeur.`,"A function returns one value, so the others go through pointers: *min = values[0]; is a good start. Starting from 0 fails when every number is negative.":`Une fonction ne renvoie qu'une valeur, les autres passent donc par des pointeurs\xA0: *min = values[0]; est un bon début. Partir de 0 ne marche pas quand tous les nombres sont négatifs.`,Palindrome:`Palindrome`,'Write is_palindrome(word), which returns true when a word reads the same in both directions, like "kayak" or "noon". An empty string is a palindrome.':`Écrivez is_palindrome(word), qui renvoie true quand un mot se lit pareil dans les deux sens, comme "kayak" ou "noon". Une chaîne vide est un palindrome.`,"Use two indexes, one at each end: strlen(word) - 1 is the last letter. Move them toward the middle, and return false at the first difference. Use int for the indexes: strlen gives an unsigned number, and 0 - 1 would be huge.":`Utilisez deux indices, un à chaque bout\xA0: strlen(word) - 1 est la dernière lettre. Avancez vers le milieu, et renvoyez false à la première différence. Prenez des int pour les indices\xA0: strlen donne un nombre non signé, et 0 - 1 serait énorme.`,"Repeat a string":`Répéter une chaîne`,'Write repeat(text, times), which returns a new string with the text repeated: repeat("ab", 3) returns "ababab". Ask for the memory with malloc: the caller will free it.':`Écrivez repeat(text, times), qui renvoie une nouvelle chaîne avec le texte répété\xA0: repeat("ab", 3) renvoie "ababab". Demandez la mémoire avec malloc\xA0: l'appelant la libérera.`,"The new string needs strlen(text) * times characters, plus one for the '\\0' at its end. malloc doesn't clean the memory: write a '\\0' at the start before you add to it with strcat.":`La nouvelle chaîne a besoin de strlen(text) * times caractères, plus un pour le '\\0' de la fin. malloc ne nettoie pas la mémoire\xA0: écrivez un '\\0' au début avant d'ajouter du texte avec strcat.`,"Walk a linked list":`Parcourir une liste chaînée`,"Write sum(head), which adds up the values of a linked list. Each node has a value and a pointer to the next node, and the last one points to NULL. The sum of an empty list, NULL, is 0.":`Écrivez sum(head), qui additionne les valeurs d'une liste chaînée. Chaque nœud a une valeur et un pointeur vers le nœud suivant, et le dernier pointe vers NULL. La somme d'une liste vide, NULL, est 0.`,"Move a pointer along the list: node = node->next, as long as node isn't NULL. node->value is short for (*node).value. Test for NULL before you use ->, not after.":`Faites avancer un pointeur dans la liste\xA0: node = node->next, tant que node n'est pas NULL. node->value est le raccourci de (*node).value. Testez NULL avant d'utiliser ->, pas après.`,"Sort numbers":`Trier des nombres`,"Write sort(values, count), which sorts an array from the smallest to the largest number. Use qsort from the C library, or write your own sort. It must work with every int, even the largest ones.":`Écrivez sort(values, count), qui trie un tableau du plus petit au plus grand nombre. Utilisez qsort, de la bibliothèque C, ou écrivez votre propre tri. Elle doit marcher avec tous les int, même les plus grands.`,"qsort needs a function that receives two const void * and returns a negative number, 0 or a positive one. Don't return a - b: it overflows with large numbers. (a > b) - (a < b) always works.":`qsort a besoin d'une fonction qui reçoit deux const void * et renvoie un nombre négatif, 0 ou un nombre positif. Ne renvoyez pas a - b\xA0: le calcul déborde avec de grands nombres. (a > b) - (a < b) marche toujours.`},f=r();i(`fr`,{...s,...d});function p(){return(0,f.jsx)(o,{children:(0,f.jsx)(a,{links:u})})}(0,l.createRoot)(document.getElementById(`root`)).render((0,f.jsx)(c.StrictMode,{children:(0,f.jsx)(t,{children:(0,f.jsx)(p,{})})}));