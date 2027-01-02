import{O as e,i as t}from"./LoaderHider-DtKCpcmp.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./translate-CRiSrpZg.js";import{n as a,t as o}from"./ExercisePicker-29I19oVL.js";import{n as s,t as c}from"./JavaScriptResults-H3CyJeQq.js";var l=n(),u=[{name:`Hello, World`,code:`#include <stdio.h>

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
`}],d=[{id:`rectangle-area`,title:`Area of a rectangle`,level:`Beginner`,goal:`Write area(width, height), which returns the area of a rectangle: area(4, 3) returns 12.`,hint:`Replace return 0 with return and the product of the two sides. printf shows a value on the screen, but only return gives it back to the code that called the function.`,starter:`#include <stdio.h>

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
`,checks:[{call:`int list[] = {3, 1, 2}; sort(list, 3); list`,expected:`{1, 2, 3}`},{call:`int list[] = {5, -5, 5, 0}; sort(list, 4); list`,expected:`{-5, 0, 5, 5}`},{call:`int list[] = {2000000000, -2000000000, 1}; sort(list, 3); list`,expected:`{-2000000000, 1, 2000000000}`}]}];function f(e,t){let n=null,r=()=>{n?.terminate(),n=null};return{stop:r,run:(a,{onProgress:o,onReady:s,onOutput:c})=>new Promise((l,u)=>{n??=e();let d=()=>{r(),u(Error(`The compiler stopped working.`))};n.onerror=d,n.onmessage=({data:e})=>{e.type===`progress`?o(e.value):e.type===`ready`?s():e.type===`output`?c(e.output):e.type===`done`?l(e.result):d()};let f={...a,cutNote:i(`The output is cut here: it's too long.`),crashNotes:{division:i(`The program crashed: it divided by zero.`),memory:i(`The program crashed: it used memory that isn't its own. Look for a wrong pointer, or an index that is too large.`),recursion:i(`The program crashed: a function called itself too many times. Check the case that ends the recursion.`),abort:i(`The program stopped itself, with abort() or a failed assert().`),...t}};n.postMessage(f)})}}var p={storageName:`c-playground:session`,examples:u,exercises:d,createRunner:()=>f(()=>new Worker(new URL(`/assets/cWorker-X8Wf4szh.js`,``+import.meta.url),{type:`module`}),{noMain:i(`A C program starts in main, and there's none here. Add: int main(void) { return 0; }`)}),editorLabel:`Your C code`,inputHelp:`What scanf, fgets and getchar read. Type it before you run.`,loading:`Loading the C compiler… It's large, so the first time can take a while.`,loadingPercent:`Loading the C compiler… {percent}%`,loadError:`The C compiler couldn't be loaded, or it stopped working. Check your connection, then run again.`},m=r(),h=`free`,g=1e4,_=2e3,v=e=>typeof e==`object`&&!!e&&Object.values(e).every(e=>typeof e==`string`),y=e=>{let t=e;return typeof t==`object`&&!!t&&typeof t.exercise==`string`&&v(t.codes)&&v(t.inputs)},b=({examples:e,exercises:t},n)=>t.find(({id:e})=>e===n)?.starter??i(e[0].code),x=({exercises:e})=>{let t=new URLSearchParams(window.location.hash.slice(1)),n=t.get(`code`);if(n===null)return null;let r=t.get(`exercise`);return{exercise:e.some(({id:e})=>e===r)?r:h,code:n.slice(0,g),input:(t.get(`input`)??``).slice(0,_)}},S=({ok:t,ended:n,exitCode:r,milliseconds:a})=>n===`not-compiled`?i(`Your code doesn't compile: the first error is often the real one`):n===`crash`?i(`The program crashed`):t?e(`Finished in {time} ms`,{time:a}):e(`Ended with exit code {code}`,{code:r??1});function C({buttonClassName:n,settings:r=p}){let{examples:u,exercises:d}=r,[f,v]=t(r.storageName,{exercise:h,codes:{},inputs:{}},y),[C,w]=(0,l.useState)(`idle`),[T,E]=(0,l.useState)(``),[D,O]=(0,l.useState)([]),[k,A]=(0,l.useState)(null),[j,M]=(0,l.useState)(null),[N,P]=(0,l.useState)(``),F=(0,l.useId)(),I=(0,l.useRef)(null);(0,l.useEffect)(()=>()=>{I.current?.stop(),I.current=null},[]),(0,l.useEffect)(()=>{let e=x(r);e&&(v(t=>({exercise:e.exercise,codes:{...t.codes,[e.exercise]:e.code},inputs:{...t.inputs,[e.exercise]:e.input}})),window.history.replaceState(null,``,window.location.pathname))},[r,v]);let L=d.find(({id:e})=>e===f.exercise),R=L&&d[d.indexOf(L)+1],z=L?.id??h,B=f.codes[z]??b(r,z),V=f.inputs[z]??``,H=C!==`idle`,U=()=>{H&&I.current?.stop(),w(`idle`),E(``),O([]),A(null),M(null)},W=e=>{U(),v(t=>({...t,exercise:e}))},G=e=>v(t=>({...t,codes:{...t.codes,[z]:e.slice(0,g)}})),K=e=>v(t=>({...t,inputs:{...t.inputs,[z]:e.slice(0,_)}})),q=()=>{U(),G(b(r,z)),K(``)},J=async()=>{if(!(H||!B.trim())){U(),w(`loading`),E(i(r.loading)),I.current??=r.createRunner();try{let t=await I.current.run({code:B,input:V,checks:L?.checks??[]},{onProgress:t=>E(e(r.loadingPercent,{percent:Math.floor(t*10)*10})),onReady:()=>{w(`running`),E(i(`Compiling and running…`))},onOutput:e=>O(t=>[...t,e])});A(t),E(S(t)),L&&t.checks.length>0&&t.checks.every(({passed:e})=>e)&&M(L.id)}catch{E(i(r.loadError))}w(`idle`)}},Y=()=>{I.current?.stop(),w(`idle`),E(i(`You stopped the program`))},X=async()=>{let e=new URLSearchParams({exercise:z,code:B});V&&e.set(`input`,V);let t=`${window.location.origin}${window.location.pathname}#${e}`;try{await navigator.clipboard.writeText(t),P(i(`Link copied!`))}catch{P(i(`Couldn't copy the link.`))}window.setTimeout(()=>P(``),2500)};return(0,m.jsxs)(`div`,{className:`grid grid-cols-1 gap-6`,children:[(0,m.jsx)(o,{exercises:d,value:z,freePlayId:h,onChange:W}),L&&(0,m.jsx)(a,{exercise:L,isDone:j===L.id,next:R,onNext:W,buttonClassName:n}),!L&&(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{className:`m-0 mb-2 text-xs font-semibold text-text-muted`,children:i(`Start from an example (it replaces the code in the editor)`)}),(0,m.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:u.map(e=>(0,m.jsx)(`button`,{type:`button`,className:`cursor-pointer rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand`,onClick:()=>{U(),G(i(e.code)),K(e.input??``)},children:i(e.name)},e.name))})]}),(0,m.jsx)(s,{label:i(r.editorLabel),indent:`    `,value:B,maxLength:g,onChange:G,onRun:()=>void J()},z),(0,m.jsxs)(`div`,{className:`grid grid-cols-1 gap-2`,children:[(0,m.jsx)(`label`,{htmlFor:`${F}-input`,className:`text-sm font-bold text-ink`,children:i(`Program input`)}),(0,m.jsx)(`textarea`,{id:`${F}-input`,"aria-describedby":`${F}-input-help`,className:`block w-full resize-y rounded-2xl border border-border bg-surface px-4 py-3 font-mono text-[13px] leading-relaxed text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand max-sm:text-base`,rows:3,value:V,maxLength:_,onChange:e=>K(e.target.value),spellCheck:!1,autoCapitalize:`off`,autoComplete:`off`,autoCorrect:`off`}),(0,m.jsx)(`p`,{id:`${F}-input-help`,className:`m-0 text-xs text-text-muted`,children:i(r.inputHelp)})]}),(0,m.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[H?(0,m.jsx)(`button`,{type:`button`,className:`inline-flex min-h-10 cursor-pointer items-center rounded-full bg-ink px-5 text-sm font-bold text-paper transition-opacity hover:opacity-90`,onClick:Y,children:i(`Stop`)}):(0,m.jsx)(`button`,{type:`button`,className:`inline-flex min-h-10 cursor-pointer items-center rounded-full bg-brand px-5 text-sm font-bold text-on-brand transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50`,onClick:()=>void J(),disabled:!B.trim(),children:i(`Run`)}),(0,m.jsx)(`button`,{type:`button`,className:n,onClick:q,children:i(`Start over`)}),(0,m.jsx)(`button`,{type:`button`,className:n,onClick:()=>void X(),disabled:!B.trim(),children:i(`Copy link`)}),(0,m.jsx)(`span`,{className:`text-sm font-semibold text-accent-teal`,"aria-live":`polite`,children:N})]}),(0,m.jsx)(c,{status:T,output:D,result:k})]})}export{f as n,C as t};