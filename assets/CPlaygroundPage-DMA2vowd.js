import{O as e,i as t,k as n,n as r}from"./LoaderHider-ByWmBirg.js";import{n as i}from"./cn-d6NcfcpF.js";import{t as a}from"./jsx-runtime-By8HlURe.js";import{t as o}from"./translate-DezkC1Bh.js";import{t as s}from"./PageHero-DTSVCp_5.js";import{t as c}from"./AsideLayout-CjvEWUV5.js";import{t as l}from"./DisqusComments-CaJTgR-u.js";import{t as u}from"./siteUrl-CImVMCWN.js";import{t as d}from"./PlaygroundPagesContext-DLgV10iw.js";import{n as f,t as p}from"./ExercisePicker-CBDn4Qoq.js";import{n as m,t as h}from"./JavaScriptResults-o9aEqvZX.js";var g=i(),_=[{name:`Hello, World`,code:`#include <stdio.h>

int main(void)
{
    char name[] = "Ada";
    int year = 1972;
    double pi = 3.14159;

    printf("Hello, World!\\n");

    // %s prints a text, %d a whole number, %.2f a number with 2 decimals.
    printf("My name is %s.\\n", name);
    printf("C was born in %d. Pi is about %.2f.\\n", year, pi);

    for (int i = 3; i > 0; i--) {
        printf("%d... ", i);
    }
    printf("go!\\n");

    return 0;
}
`},{name:`Read the input`,input:`Ada
3
12.5 8 10
`,code:`#include <stdio.h>

int main(void)
{
    char name[50];
    int count;

    // The program reads the "Program input" field, below the code.
    // scanf returns how many values it could read: always check it.
    if (scanf("%49s %d", name, &count) != 2) {
        printf("Type a name and a number of prices.\\n");
        return 1;
    }

    double total = 0;
    for (int i = 0; i < count; i++) {
        double price;
        if (scanf("%lf", &price) != 1) {
            printf("Price %d is missing.\\n", i + 1);
            return 1;
        }
        total += price;
    }

    printf("%s, you pay %.2f for %d items.\\n", name, total, count);
    return 0;
}
`},{name:`Arrays`,code:`#include <stdio.h>

// A function can't know the length of an array: give it the length too.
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
        printf("Score %d: %d\\n", i + 1, scores[i]);
    }
    printf("Average: %.2f\\n", average(scores, count));

    return 0;
}
`},{name:`Pointers`,code:`#include <stdio.h>

void add_one(int *number)
{
    // *number is the variable the pointer points to.
    *number = *number + 1;
}

int main(void)
{
    int age = 36;
    int *pointer = &age; // &age is the address of age.

    printf("Value: %d, through the pointer: %d\\n", age, *pointer);

    add_one(&age);
    printf("One year later: %d\\n", age);

    // In an array, a pointer moves from one value to the next.
    int numbers[] = {10, 20, 30};
    for (int *p = numbers; p < numbers + 3; p++) {
        printf("%d ", *p);
    }
    printf("\\n");

    return 0;
}
`},{name:`Strings`,code:`#include <ctype.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    char city[20] = "Paris";

    // strlen doesn't count the hidden '\\0' that ends each string.
    printf("%s has %zu letters\\n", city, strlen(city));

    // == would compare addresses. strcmp compares the letters: 0 is equal.
    if (strcmp(city, "Paris") == 0) {
        printf("Same city\\n");
    }

    // snprintf never writes more than the array can hold.
    char message[30];
    snprintf(message, sizeof message, "Welcome to %s", city);

    for (int i = 0; message[i] != '\\0'; i++) {
        message[i] = toupper((unsigned char)message[i]);
    }
    printf("%s\\n", message);

    return 0;
}
`},{name:`Structs`,code:`#include <stdio.h>

typedef struct {
    char name[30];
    double price;
    int stock;
} Product;

// A pointer avoids a copy, and lets the function change the product.
void sell(Product *product, int quantity)
{
    if (quantity > product->stock) {
        printf("Only %d left: %s\\n", product->stock, product->name);
        return;
    }
    product->stock -= quantity;
    printf("Sold %d x %s: %.2f\\n", quantity, product->name,
           quantity * product->price);
}

int main(void)
{
    Product book = {.name = "C book", .price = 24.5, .stock = 3};

    sell(&book, 2);
    sell(&book, 2);

    return 0;
}
`},{name:`malloc and free`,code:`#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int capacity = 2;
    int count = 0;
    int *squares = malloc(capacity * sizeof *squares);
    if (squares == NULL) return 1;

    for (int i = 1; i <= 10; i++) {
        if (count == capacity) {
            // Full: ask for twice the space. The values are kept.
            int *larger = realloc(squares, 2 * capacity * sizeof *squares);
            if (larger == NULL) {
                free(squares);
                return 1;
            }
            squares = larger;
            capacity *= 2;
            printf("Space for %d numbers\\n", capacity);
        }
        squares[count++] = i * i;
    }

    for (int i = 0; i < count; i++) {
        printf("%d ", squares[i]);
    }
    printf("\\n");

    // Each malloc needs its free, once.
    free(squares);
    return 0;
}
`},{name:`Linked list`,code:`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

// Adds a value at the start, and returns the new start of the list.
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
        struct Node *next = list->next; // Read it before free.
        free(list);
        list = next;
    }
    return 0;
}
`}],v=[{id:`rectangle-area`,title:`Area of a rectangle`,level:`Beginner`,goal:`Write area(width, height), which returns the area of a rectangle: area(4, 3) returns 12.`,hint:`Replace return 0 with return and the product of the two sides. printf shows a value on the screen, but only return gives it back to the code that called the function.`,starter:`#include <stdio.h>

int area(int width, int height)
{
    return 0;
}

int main(void)
{
    printf("%d\\n", area(4, 3));
    return 0;
}
`,checks:[{call:`area(4, 3)`,expected:`12`},{call:`area(7, 1)`,expected:`7`},{call:`area(0, 9)`,expected:`0`}]},{id:`leap-year`,title:`Leap year`,level:`Beginner`,goal:`Write is_leap_year(year), which returns true for a leap year. A leap year can be divided by 4, but not by 100, unless it can be divided by 400: 2024 and 2000 are leap years, 1900 isn't.`,hint:`year % 4 is what is left after dividing by 4, so it's 0 when the division is exact. Combine the three tests with && (and), || (or) and parentheses.`,starter:`#include <stdio.h>
#include <stdbool.h>

bool is_leap_year(int year)
{
    return false;
}

int main(void)
{
    printf("%s\\n", is_leap_year(2024) ? "true" : "false");
    return 0;
}
`,checks:[{call:`is_leap_year(2024)`,expected:`true`},{call:`is_leap_year(2023)`,expected:`false`},{call:`is_leap_year(1900)`,expected:`false`},{call:`is_leap_year(2000)`,expected:`true`}]},{id:`factorial`,title:`Factorial`,level:`Beginner`,goal:`Write factorial(n), which returns 1 × 2 × … × n: factorial(5) returns 120, and factorial(0) returns 1. It must work up to 20.`,hint:`Start from 1 and multiply in a for loop. An int stops near 2 billion, and 13! is already more: keep the result in a long long.`,starter:`#include <stdio.h>

long long factorial(int n)
{
    return 0;
}

int main(void)
{
    printf("%lld\\n", factorial(5));
    return 0;
}
`,checks:[{call:`factorial(5)`,expected:`120`},{call:`factorial(0)`,expected:`1`},{call:`factorial(20)`,expected:`2432902008176640000`}]},{id:`average`,title:`Average of an array`,level:`Beginner`,goal:`Write average(values, count), which returns the average of the numbers of an array: the average of 1 and 2 is 1.5. For an empty array, return 0.`,hint:`In C, 3 / 2 is 1: two whole numbers give a whole number. Turn one of them into a double first: (double)sum / count. And never divide by a count of 0.`,starter:`#include <stdio.h>

double average(const int values[], int count)
{
    return 0;
}

int main(void)
{
    int scores[] = {1, 2};
    printf("%.2f\\n", average(scores, 2));
    return 0;
}
`,checks:[{call:`average((int[]){1, 2}, 2)`,expected:`1.5`},{call:`average((int[]){10, 20, 60}, 3)`,expected:`30.0`},{call:`average((int[]){5}, 0)`,expected:`0.0`}]},{id:`swap`,title:`Swap two variables`,level:`Intermediate`,goal:`Write swap(a, b), which swaps the values of two variables. It receives their addresses: after swap(&x, &y), x has the value of y, and y the value of x.`,hint:`*a is the variable itself, and a is only its address. Save *a in a third variable before you replace it, or its value is lost.`,starter:`#include <stdio.h>

void swap(int *a, int *b)
{
    
}

int main(void)
{
    int x = 1;
    int y = 2;
    swap(&x, &y);
    printf("%d %d\\n", x, y);
    return 0;
}
`,checks:[{call:`int x = 1, y = 2; swap(&x, &y); x`,expected:`2`},{call:`int x = 1, y = 2; swap(&x, &y); y`,expected:`1`},{call:`int x = -5, y = 70; swap(&x, &y); x - y`,expected:`75`}]},{id:`count-letter`,title:`Count a letter`,level:`Intermediate`,goal:`Write count_letter(text, letter), which returns how many times a letter appears in a string: count_letter("banana", 'a') returns 3.`,hint:`A string ends with the character '\\0': go through it with for (int i = 0; text[i] != '\\0'; i++). Compare two characters with ==, and write a character between single quotes.`,starter:`#include <stdio.h>

int count_letter(const char *text, char letter)
{
    return 0;
}

int main(void)
{
    printf("%d\\n", count_letter("banana", 'a'));
    return 0;
}
`,checks:[{call:`count_letter("banana", 'a')`,expected:`3`},{call:`count_letter("Anna", 'a')`,expected:`1`},{call:`count_letter("", 'x')`,expected:`0`}]},{id:`reverse-array`,title:`Reverse an array`,level:`Intermediate`,goal:`Write reverse(values, count), which reverses an array in place: {1, 2, 3} becomes {3, 2, 1}. It returns nothing: it changes the array it receives.`,hint:`Swap the first value with the last one, the second with the one before last, and stop in the middle. The last index is count - 1, not count.`,starter:`#include <stdio.h>

void reverse(int values[], int count)
{
    
}

int main(void)
{
    int numbers[] = {1, 2, 3};
    reverse(numbers, 3);
    printf("%d %d %d\\n", numbers[0], numbers[1], numbers[2]);
    return 0;
}
`,checks:[{call:`int list[] = {1, 2, 3}; reverse(list, 3); list`,expected:`{3, 2, 1}`},{call:`int list[] = {4, 8, 15, 16}; reverse(list, 4); list`,expected:`{16, 15, 8, 4}`},{call:`int list[] = {7}; reverse(list, 1); list`,expected:`{7}`}]},{id:`min-max`,title:`Two results at once`,level:`Intermediate`,goal:`Write min_max(values, count, min, max), which finds the smallest and the largest number of an array, and puts them in the variables min and max point to. The array has at least one value.`,hint:`A function returns one value, so the others go through pointers: *min = values[0]; is a good start. Starting from 0 fails when every number is negative.`,starter:`#include <stdio.h>

void min_max(const int values[], int count, int *min, int *max)
{
    
}

int main(void)
{
    int numbers[] = {4, 9, 2};
    int min = 0;
    int max = 0;
    min_max(numbers, 3, &min, &max);
    printf("%d %d\\n", min, max);
    return 0;
}
`,checks:[{call:`int r[2] = {0, 0}; min_max((int[]){4, 9, 2}, 3, &r[0], &r[1]); r`,expected:`{2, 9}`},{call:`int r[2] = {0, 0}; min_max((int[]){-3, -8}, 2, &r[0], &r[1]); r`,expected:`{-8, -3}`},{call:`int r[2] = {0, 0}; min_max((int[]){5}, 1, &r[0], &r[1]); r`,expected:`{5, 5}`}]},{id:`palindrome`,title:`Palindrome`,level:`Intermediate`,goal:`Write is_palindrome(word), which returns true when a word reads the same in both directions, like "kayak" or "noon". An empty string is a palindrome.`,hint:`Use two indexes, one at each end: strlen(word) - 1 is the last letter. Move them toward the middle, and return false at the first difference. Use int for the indexes: strlen gives an unsigned number, and 0 - 1 would be huge.`,starter:`#include <stdio.h>
#include <stdbool.h>
#include <string.h>

bool is_palindrome(const char *word)
{
    return false;
}

int main(void)
{
    printf("%s\\n", is_palindrome("kayak") ? "true" : "false");
    return 0;
}
`,checks:[{call:`is_palindrome("kayak")`,expected:`true`},{call:`is_palindrome("noon")`,expected:`true`},{call:`is_palindrome("carrot")`,expected:`false`},{call:`is_palindrome("abca")`,expected:`false`},{call:`is_palindrome("")`,expected:`true`}]},{id:`repeat`,title:`Repeat a string`,level:`Advanced`,goal:`Write repeat(text, times), which returns a new string with the text repeated: repeat("ab", 3) returns "ababab". Ask for the memory with malloc: the caller will free it.`,hint:`The new string needs strlen(text) * times characters, plus one for the '\\0' at its end. malloc doesn't clean the memory: write a '\\0' at the start before you add to it with strcat.`,starter:`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char *repeat(const char *text, int times)
{
    return NULL;
}

int main(void)
{
    char *result = repeat("ab", 3);
    printf("%s\\n", result ? result : "NULL");
    free(result);
    return 0;
}
`,checks:[{call:`repeat("ab", 3)`,expected:`"ababab"`},{call:`repeat("C", 1)`,expected:`"C"`},{call:`repeat("ab", 0)`,expected:`""`}]},{id:`list-sum`,title:`Walk a linked list`,level:`Advanced`,goal:`Write sum(head), which adds up the values of a linked list. Each node has a value and a pointer to the next node, and the last one points to NULL. The sum of an empty list, NULL, is 0.`,hint:`Move a pointer along the list: node = node->next, as long as node isn't NULL. node->value is short for (*node).value. Test for NULL before you use ->, not after.`,starter:`#include <stdio.h>

struct Node {
    int value;
    struct Node *next;
};

int sum(const struct Node *head)
{
    return 0;
}

int main(void)
{
    struct Node second = {2, NULL};
    struct Node first = {1, &second};
    printf("%d\\n", sum(&first));
    return 0;
}
`,checks:[{call:`struct Node b = {2, NULL}, a = {1, &b}; sum(&a)`,expected:`3`},{call:`struct Node c = {-4, NULL}, b = {10, &c}, a = {30, &b}; sum(&a)`,expected:`36`},{call:`sum(NULL)`,expected:`0`}]},{id:`sort`,title:`Sort numbers`,level:`Advanced`,goal:`Write sort(values, count), which sorts an array from the smallest to the largest number. Use qsort from the C library, or write your own sort. It must work with every int, even the largest ones.`,hint:`qsort needs a function that receives two const void * and returns a negative number, 0 or a positive one. Don't return a - b: it overflows with large numbers. (a > b) - (a < b) always works.`,starter:`#include <stdio.h>
#include <stdlib.h>

void sort(int values[], int count)
{
    
}

int main(void)
{
    int numbers[] = {3, 1, 2};
    sort(numbers, 3);
    printf("%d %d %d\\n", numbers[0], numbers[1], numbers[2]);
    return 0;
}
`,checks:[{call:`int list[] = {3, 1, 2}; sort(list, 3); list`,expected:`{1, 2, 3}`},{call:`int list[] = {5, -5, 5, 0}; sort(list, 4); list`,expected:`{-5, 0, 5, 5}`},{call:`int list[] = {2000000000, -2000000000, 1}; sort(list, 3); list`,expected:`{-2000000000, 1, 2000000000}`}]}];function y(){let e=null,t=()=>{e?.terminate(),e=null};return{stop:t,run:(n,{onProgress:r,onReady:i,onOutput:a})=>new Promise((s,c)=>{e??=new Worker(new URL(`/assets/cWorker-BdS0hCnB.js`,``+import.meta.url),{type:`module`});let l=()=>{t(),c(Error(`The C compiler stopped working.`))};e.onerror=l,e.onmessage=({data:e})=>{e.type===`progress`?r(e.value):e.type===`ready`?i():e.type===`output`?a(e.output):e.type===`done`?s(e.result):l()};let u={...n,cutNote:o(`The output is cut here: it's too long.`),crashNotes:{division:o(`The program crashed: it divided by zero.`),memory:o(`The program crashed: it used memory that isn't its own. Look for a wrong pointer, or an index that is too large.`),recursion:o(`The program crashed: a function called itself too many times. Check the case that ends the recursion.`),abort:o(`The program stopped itself, with abort() or a failed assert().`),noMain:o(`A C program starts in main, and there's none here. Add: int main(void) { return 0; }`)}};e.postMessage(u)})}}var b=a(),x=`free`,S=1e4,C=2e3,w=e=>typeof e==`object`&&!!e&&Object.values(e).every(e=>typeof e==`string`),T=e=>{let t=e;return typeof t==`object`&&!!t&&typeof t.exercise==`string`&&w(t.codes)&&w(t.inputs)},E=e=>v.find(({id:t})=>t===e)?.starter??o(_[0].code),D=()=>{let e=new URLSearchParams(window.location.hash.slice(1)),t=e.get(`code`);if(t===null)return null;let n=e.get(`exercise`);return{exercise:v.some(({id:e})=>e===n)?n:x,code:t.slice(0,S),input:(e.get(`input`)??``).slice(0,C)}},O=({ok:t,ended:n,exitCode:r,milliseconds:i})=>n===`not-compiled`?o(`Your code doesn't compile: the first error is often the real one`):n===`crash`?o(`The program crashed`):t?e(`Finished in {time} ms`,{time:i}):e(`Ended with exit code {code}`,{code:r??1});function k({buttonClassName:n}){let[r,i]=t(`c-playground:session`,{exercise:x,codes:{},inputs:{}},T),[a,s]=(0,g.useState)(`idle`),[c,l]=(0,g.useState)(``),[u,d]=(0,g.useState)([]),[w,k]=(0,g.useState)(null),[A,j]=(0,g.useState)(null),[M,N]=(0,g.useState)(``),P=(0,g.useId)(),F=(0,g.useRef)(null);(0,g.useEffect)(()=>()=>{F.current?.stop(),F.current=null},[]),(0,g.useEffect)(()=>{let e=D();e&&(i(t=>({exercise:e.exercise,codes:{...t.codes,[e.exercise]:e.code},inputs:{...t.inputs,[e.exercise]:e.input}})),window.history.replaceState(null,``,window.location.pathname))},[i]);let I=v.find(({id:e})=>e===r.exercise),L=I&&v[v.indexOf(I)+1],R=I?.id??x,z=r.codes[R]??E(R),B=r.inputs[R]??``,V=a!==`idle`,H=()=>{V&&F.current?.stop(),s(`idle`),l(``),d([]),k(null),j(null)},U=e=>{H(),i(t=>({...t,exercise:e}))},W=e=>i(t=>({...t,codes:{...t.codes,[R]:e.slice(0,S)}})),G=e=>i(t=>({...t,inputs:{...t.inputs,[R]:e.slice(0,C)}})),K=()=>{H(),W(E(R)),G(``)},q=async()=>{if(!(V||!z.trim())){H(),s(`loading`),l(o(`Loading the C compiler… It's large, so the first time can take a while.`)),F.current??=y();try{let t=await F.current.run({code:z,input:B,checks:I?.checks??[]},{onProgress:t=>l(e(`Loading the C compiler… {percent}%`,{percent:Math.floor(t*10)*10})),onReady:()=>{s(`running`),l(o(`Compiling and running…`))},onOutput:e=>d(t=>[...t,e])});k(t),l(O(t)),I&&t.checks.length>0&&t.checks.every(({passed:e})=>e)&&j(I.id)}catch{l(o(`The C compiler couldn't be loaded, or it stopped working. Check your connection, then run again.`))}s(`idle`)}},J=()=>{F.current?.stop(),s(`idle`),l(o(`You stopped the program`))},Y=async()=>{let e=new URLSearchParams({exercise:R,code:z});B&&e.set(`input`,B);let t=`${window.location.origin}${window.location.pathname}#${e}`;try{await navigator.clipboard.writeText(t),N(o(`Link copied!`))}catch{N(o(`Couldn't copy the link.`))}window.setTimeout(()=>N(``),2500)};return(0,b.jsxs)(`div`,{className:`grid grid-cols-1 gap-6`,children:[(0,b.jsx)(p,{exercises:v,value:R,freePlayId:x,onChange:U}),I&&(0,b.jsx)(f,{exercise:I,isDone:A===I.id,next:L,onNext:U,buttonClassName:n}),!I&&(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`p`,{className:`m-0 mb-2 text-xs font-semibold text-text-muted`,children:o(`Start from an example (it replaces the code in the editor)`)}),(0,b.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:_.map(e=>(0,b.jsx)(`button`,{type:`button`,className:`cursor-pointer rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand`,onClick:()=>{H(),W(o(e.code)),G(e.input??``)},children:o(e.name)},e.name))})]}),(0,b.jsx)(m,{label:o(`Your C code`),indent:`    `,value:z,maxLength:S,onChange:W,onRun:()=>void q()},R),(0,b.jsxs)(`div`,{className:`grid grid-cols-1 gap-2`,children:[(0,b.jsx)(`label`,{htmlFor:`${P}-input`,className:`text-sm font-bold text-ink`,children:o(`Program input`)}),(0,b.jsx)(`textarea`,{id:`${P}-input`,"aria-describedby":`${P}-input-help`,className:`block w-full resize-y rounded-2xl border border-border bg-surface px-4 py-3 font-mono text-[13px] leading-relaxed text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand max-sm:text-base`,rows:3,value:B,maxLength:C,onChange:e=>G(e.target.value),spellCheck:!1,autoCapitalize:`off`,autoComplete:`off`,autoCorrect:`off`}),(0,b.jsx)(`p`,{id:`${P}-input-help`,className:`m-0 text-xs text-text-muted`,children:o(`What scanf, fgets and getchar read. Type it before you run.`)})]}),(0,b.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[V?(0,b.jsx)(`button`,{type:`button`,className:`inline-flex min-h-10 cursor-pointer items-center rounded-full bg-ink px-5 text-sm font-bold text-paper transition-opacity hover:opacity-90`,onClick:J,children:o(`Stop`)}):(0,b.jsx)(`button`,{type:`button`,className:`inline-flex min-h-10 cursor-pointer items-center rounded-full bg-brand px-5 text-sm font-bold text-on-brand transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50`,onClick:()=>void q(),disabled:!z.trim(),children:o(`Run`)}),(0,b.jsx)(`button`,{type:`button`,className:n,onClick:K,children:o(`Start over`)}),(0,b.jsx)(`button`,{type:`button`,className:n,onClick:()=>void Y(),disabled:!z.trim(),children:o(`Copy link`)}),(0,b.jsx)(`span`,{className:`text-sm font-semibold text-accent-teal`,"aria-live":`polite`,children:M})]}),(0,b.jsx)(h,{status:c,output:u,result:w})]})}var A=`inline-flex min-h-10 cursor-pointer items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:bg-surface disabled:hover:text-ink-soft`,j=[{title:`A real C compiler, on your device`,description:`This is Clang 22, compiled to WebAssembly, with the C17 standard. Your code isn't sent to a server. The first run downloads about 29 megabytes, then your browser keeps them.`},{title:`Read the warnings`,description:`The compiler shows its warnings in red, with the line, even when the program runs. In C, a warning is often a bug: a wrong format in printf, or a variable with no value yet.`},{title:`What is different here`,description:`The program reads all its input from the field, so fill it before you run. Pointers take 4 bytes instead of 8, and there are no threads or network. A NULL pointer or an index outside an array stops the program, but other memory errors can go unseen.`}],M=[{href:`/quiz/c/`,label:`C programming quiz`},{href:`/quiz/cpp/`,label:`C++ quiz`},{href:`/interview/cpp/`,label:`C++ interview questions`},{href:`/learning-paths/data-structures-and-algorithms/`,label:`Data structures and algorithms path`},{href:`/playgrounds/linux/`,label:`Linux playground`}];function N({links:t=M}){let i=(0,g.use)(d),a=n(`/playgrounds/`),f=`${a}c/`;return(0,b.jsxs)(r,{children:[(0,b.jsx)(s,{id:`c-playground-title`,breadcrumbs:[{label:o(`Home`),href:n(`/`)},{label:o(`Playgrounds`),href:a},{label:o(`C playground`)}],title:(0,b.jsxs)(b.Fragment,{children:[o(`Run C,`),` `,(0,b.jsx)(`span`,{className:`bg-linear-to-r from-brand to-accent-coral bg-clip-text text-transparent`,children:o(`right in your browser.`)})]}),description:o(`Write C, compile it and run it, with nothing to install and no account. Try your own code, or solve exercises that check your answer.`)}),(0,b.jsx)(`div`,{className:`bg-paper pt-10 pb-24 max-md:pt-6 max-md:pb-16`,children:(0,b.jsxs)(c,{linksTitle:o(`More playgrounds`),listing:{title:o(`Playgrounds`),url:a,items:i,current:f,total:e(`{count} playgrounds`,{count:i.length})},links:i.filter(e=>e.url!==f),allLink:{label:o(`All playgrounds`),url:a},comments:(0,b.jsx)(l,{identifier:f,url:`${u}${f}`,title:o(`C playground`)}),children:[(0,b.jsx)(k,{buttonClassName:A}),(0,b.jsxs)(`section`,{className:`mt-16`,"aria-labelledby":`c-tips-title`,children:[(0,b.jsx)(`h2`,{id:`c-tips-title`,className:`m-0 mb-6 text-2xl font-bold tracking-tight`,children:o(`Good to know`)}),(0,b.jsx)(`ul`,{className:`m-0 grid list-none grid-cols-3 gap-6 p-0 max-md:grid-cols-1 max-md:gap-4`,children:j.map(({title:e,description:t})=>(0,b.jsxs)(`li`,{children:[(0,b.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold tracking-tight text-ink-soft`,children:o(e)}),(0,b.jsx)(`p`,{className:`m-0 text-sm leading-relaxed text-text-muted`,children:o(t)})]},e))})]}),(0,b.jsxs)(`section`,{className:`mt-12`,"aria-labelledby":`c-more-title`,children:[(0,b.jsx)(`h2`,{id:`c-more-title`,className:`m-0 mb-4 text-lg font-bold tracking-tight`,children:o(`Learn more about C`)}),(0,b.jsx)(`ul`,{className:`m-0 flex list-none flex-wrap gap-2 p-0`,children:t.map(({href:e,label:t})=>(0,b.jsx)(`li`,{children:(0,b.jsx)(`a`,{href:e,className:`inline-flex min-h-9 items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold text-ink-soft no-underline transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand`,children:t})},e))})]})]})})]})}export{N as t};