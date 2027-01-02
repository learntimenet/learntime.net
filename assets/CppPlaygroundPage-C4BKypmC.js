import{O as e,k as t,n}from"./LoaderHider-CAFZ8yDv.js";import{n as r}from"./cn-DPO9waqL.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{t as a}from"./translate-Bijh8J8K.js";import{t as o}from"./PageHero-bzZdbOYe.js";import{t as s}from"./AsideLayout-BEcq42ZC.js";import{t as c}from"./DisqusComments-wNy5B00g.js";import{t as l}from"./siteUrl-CImVMCWN.js";import{t as u}from"./PlaygroundPagesContext-B-06E6CX.js";import{n as d,t as f}from"./CPlayground-BldUOZHp.js";var p=r(),m={storageName:`cpp-playground:session`,examples:[{name:`Hello, World`,code:`#include <iostream>
#include <string>

int main()
{
    std::string name = "Ada";
    int year = 1985;
    const double pi = 3.14159;

    std::cout << "Hello, World!\\n";

    // << sends each value to the screen, whatever its type.
    std::cout << "My name is " << name << ".\\n";
    std::cout << "C++ came out in " << year << ". Pi is about " << pi << ".\\n";

    for (int i = 3; i > 0; i--) {
        std::cout << i << "... ";
    }
    std::cout << "go!\\n";
}
`},{name:`Read the input`,input:`Ada Lovelace
12.5 8 10
`,code:`#include <iostream>
#include <string>

int main()
{
    // The program reads the "Program input" field, below the code.
    // getline takes a whole line, spaces included.
    std::string name;
    std::getline(std::cin, name);

    // >> takes one value, and the loop ends when there are no more.
    double total = 0;
    double price;
    int count = 0;
    while (std::cin >> price) {
        total += price;
        count++;
    }

    std::cout << name << ", you pay " << total << " for " << count
              << " items.\\n";
}
`},{name:`Vectors`,code:`#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main()
{
    // A vector is an array that grows, and knows its size.
    std::vector<int> scores = {12, 18, 9};
    scores.push_back(15);

    std::sort(scores.begin(), scores.end());
    for (int score : scores) {
        std::cout << score << " ";
    }
    std::cout << "\\n";

    int sum = std::accumulate(scores.begin(), scores.end(), 0);
    std::cout << "Average: " << double(sum) / scores.size() << "\\n";

    // The code between the braces is a lambda: a function with no name.
    auto good = std::count_if(scores.begin(), scores.end(),
                              [](int score) { return score >= 12; });
    std::cout << "12 or more: " << good << "\\n";
}
`},{name:`Map: count words`,input:`the cat and the dog and the bird
`,code:`#include <iostream>
#include <map>
#include <string>

int main()
{
    std::map<std::string, int> counts;

    // A word that isn't in the map yet starts at 0.
    std::string word;
    while (std::cin >> word) {
        counts[word]++;
    }

    // A map keeps its keys in order.
    for (const auto& [text, count] : counts) {
        std::cout << text << ": " << count << "\\n";
    }
}
`},{name:`Class`,code:`#include <iostream>
#include <string>

class Account {
public:
    explicit Account(std::string owner) : owner_(std::move(owner)) {}

    void deposit(double amount) { balance_ += amount; }

    bool withdraw(double amount)
    {
        if (amount > balance_) return false;
        balance_ -= amount;
        return true;
    }

    // const: this function doesn't change the account.
    double balance() const { return balance_; }
    const std::string& owner() const { return owner_; }

private:
    std::string owner_;
    double balance_ = 0;
};

int main()
{
    Account account("Ada");
    account.deposit(100);

    std::cout << std::boolalpha;
    std::cout << "Take 30: " << account.withdraw(30) << "\\n";
    std::cout << "Take 500: " << account.withdraw(500) << "\\n";
    std::cout << account.owner() << " has " << account.balance() << "\\n";

    // account.balance_ = 1000; doesn't compile: balance_ is private.
}
`},{name:`Inheritance`,code:`#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Shape {
public:
    // Needed to delete a Circle through a pointer to a Shape.
    virtual ~Shape() = default;
    virtual std::string name() const = 0;
    virtual double area() const = 0;
};

class Circle : public Shape {
public:
    explicit Circle(double radius) : radius_(radius) {}
    std::string name() const override { return "Circle"; }
    double area() const override { return 3.14159 * radius_ * radius_; }

private:
    double radius_;
};

class Square : public Shape {
public:
    explicit Square(double side) : side_(side) {}
    std::string name() const override { return "Square"; }
    double area() const override { return side_ * side_; }

private:
    double side_;
};

int main()
{
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(2));
    shapes.push_back(std::make_unique<Square>(3));

    // Each shape runs its own version of area.
    for (const auto& shape : shapes) {
        std::cout << shape->name() << ": " << shape->area() << "\\n";
    }
}
`},{name:`Smart pointers`,code:`#include <iostream>
#include <memory>
#include <string>

struct File {
    std::string name;

    explicit File(std::string n) : name(std::move(n))
    {
        std::cout << "Open " << name << "\\n";
    }
    // The destructor runs on its own when the object goes away.
    ~File() { std::cout << "Close " << name << "\\n"; }
};

int main()
{
    {
        auto notes = std::make_unique<File>("notes.txt");
        std::cout << "Work with " << notes->name << "\\n";
    } // The end of the block deletes the file: no delete to write.

    auto first = std::make_shared<File>("shared.txt");
    auto second = first;
    std::cout << "Owners: " << first.use_count() << "\\n";

    first.reset();
    std::cout << "Owners: " << second.use_count() << "\\n";
}
`},{name:`Templates`,code:`#include <iostream>
#include <string>
#include <vector>

// The compiler writes one version of the function for each type.
template <typename T>
T largest(const std::vector<T>& values)
{
    T best = values.at(0);
    for (const T& value : values) {
        if (value > best) best = value;
    }
    return best;
}

int main()
{
    std::vector<int> numbers = {4, 42, 7};
    std::vector<std::string> names = {"Ada", "Linus", "Grace"};

    std::cout << largest(numbers) << "\\n";
    std::cout << largest(names) << "\\n";
}
`},{name:`Exceptions`,code:`#include <iostream>
#include <stdexcept>
#include <string>

double divide(double a, double b)
{
    if (b == 0) {
        throw std::invalid_argument("can't divide by zero");
    }
    return a / b;
}

int main()
{
    try {
        std::cout << divide(10, 4) << "\\n";
        std::cout << divide(1, 0) << "\\n";
        std::cout << "This line never runs\\n";
    } catch (const std::invalid_argument& error) {
        std::cout << "Error: " << error.what() << "\\n";
    }

    // The library throws too. Catch by reference, to keep the real type.
    try {
        int number = std::stoi("hello");
        std::cout << number << "\\n";
    } catch (const std::exception& error) {
        std::cout << "Not a number: " << error.what() << "\\n";
    }
}
`}],exercises:[{id:`average`,title:`Average of two numbers`,level:`Beginner`,goal:`Write average(a, b), which returns the average of two whole numbers: average(1, 2) returns 1.5.`,hint:`In C++, 3 / 2 is 1: two whole numbers give a whole number. Divide by 2.0 instead of 2.`,starter:`#include <iostream>

double average(int a, int b)
{
    return 0;
}

int main()
{
    std::cout << average(1, 2) << "\\n";
}
`,checks:[{call:`average(1, 2)`,expected:`1.5`},{call:`average(10, 20)`,expected:`15.0`},{call:`average(-3, 2)`,expected:`-0.5`}]},{id:`greet`,title:`Build a string`,level:`Beginner`,goal:`Write greet(name), which returns "Hello, Ada!" for the name "Ada". For an empty name, return "Hello, you!".`,hint:`Join a std::string and a text with +. name.empty() is true when there are no letters. Two texts between quotes can't be joined with +: one of them must be a std::string.`,starter:`#include <iostream>
#include <string>

std::string greet(const std::string& name)
{
    return "";
}

int main()
{
    std::cout << greet("Ada") << "\\n";
}
`,checks:[{call:`greet("Ada")`,expected:`"Hello, Ada!"`},{call:`greet("Linus")`,expected:`"Hello, Linus!"`},{call:`greet("")`,expected:`"Hello, you!"`}]},{id:`sum`,title:`Sum of a vector`,level:`Beginner`,goal:`Write sum(values), which returns the sum of the numbers of a vector: the sum of {1, 2, 3} is 6, and the sum of an empty vector is 0.`,hint:`for (int value : values) gives each number in turn. Start from a total of 0 and add each one.`,starter:`#include <iostream>
#include <vector>

int sum(const std::vector<int>& values)
{
    return 0;
}

int main()
{
    std::cout << sum({1, 2, 3}) << "\\n";
}
`,checks:[{call:`sum({1, 2, 3})`,expected:`6`},{call:`sum({10, -4})`,expected:`6`},{call:`sum({42})`,expected:`42`},{call:`sum({})`,expected:`0`}]},{id:`double-all`,title:`Change a vector by reference`,level:`Beginner`,goal:`Write double_all(values), which doubles each number of the vector it receives: {1, 2, 3} becomes {2, 4, 6}. It returns nothing.`,hint:`Without &, a function gets a copy, and the caller's vector doesn't change. Look at the parameter, and at the variable of your loop: both need the &.`,starter:`#include <iostream>
#include <vector>

void double_all(std::vector<int> values)
{
    
}

int main()
{
    std::vector<int> numbers = {1, 2, 3};
    double_all(numbers);
    for (int number : numbers) {
        std::cout << number << " ";
    }
    std::cout << "\\n";
}
`,checks:[{call:`std::vector<int> list = {1, 2, 3}; double_all(list); list`,expected:`{2, 4, 6}`},{call:`std::vector<int> list = {-5, 0}; double_all(list); list`,expected:`{-10, 0}`}]},{id:`count-words`,title:`Count words with a map`,level:`Intermediate`,goal:`Write count_words(text), which returns a map with each word of a text and how many times it appears: "a b a" gives {{"a", 2}, {"b", 1}}.`,hint:`std::istringstream stream(text); then while (stream >> word) reads one word at a time, and skips the spaces. counts[word]++ works for a new word too: it starts at 0.`,starter:`#include <iostream>
#include <map>
#include <sstream>
#include <string>

std::map<std::string, int> count_words(const std::string& text)
{
    return {};
}

int main()
{
    for (const auto& [word, count] : count_words("a b a")) {
        std::cout << word << ": " << count << "\\n";
    }
}
`,checks:[{call:`count_words("a b a")`,expected:`{{"a", 2}, {"b", 1}}`},{call:`count_words("to be or  not to be")`,expected:`{{"be", 2}, {"not", 1}, {"or", 1}, {"to", 2}}`},{call:`count_words("")`,expected:`{}`}]},{id:`counter`,title:`Write a class`,level:`Intermediate`,goal:`Finish the class Counter. It starts at 0. add() adds 1, reset() goes back to 0, and value() returns the count.`,hint:`Keep the count in a private variable, like int count_ = 0;. The three functions read or change it. value() is const, since it changes nothing.`,starter:`#include <iostream>

class Counter {
public:
    void add() {}
    void reset() {}
    int value() const { return 0; }
};

int main()
{
    Counter counter;
    counter.add();
    counter.add();
    std::cout << counter.value() << "\\n";
}
`,checks:[{call:`Counter c; c.value()`,expected:`0`},{call:`Counter c; c.add(); c.add(); c.value()`,expected:`2`},{call:`Counter c; c.add(); c.reset(); c.value()`,expected:`0`},{call:`Counter a, b; a.add(); b.value()`,expected:`0`}]},{id:`sort-players`,title:`Sort with a lambda`,level:`Intermediate`,goal:`Write ranking(players), which returns the names of the players, the best score first. Players with the same score are in alphabetical order.`,hint:`std::sort takes a third argument, a lambda that says if a goes before b: [](const Player& a, const Player& b) { … }. Compare the scores with >, and when they're equal, the names with <.`,starter:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Player {
    std::string name;
    int score;
};

std::vector<std::string> ranking(std::vector<Player> players)
{
    return {};
}

int main()
{
    for (const std::string& name : ranking({{"Ada", 7}, {"Bob", 9}})) {
        std::cout << name << "\\n";
    }
}
`,checks:[{call:`ranking({{"Ada", 7}, {"Bob", 9}})`,expected:`{"Bob", "Ada"}`},{call:`ranking({{"Zoe", 5}, {"Ada", 5}, {"Bob", 9}, {"Eve", 1}})`,expected:`{"Bob", "Ada", "Zoe", "Eve"}`},{call:`ranking({})`,expected:`{}`}]},{id:`safe-divide`,title:`Throw an exception`,level:`Intermediate`,goal:`Write divide(a, b), which returns a / b as a whole number, and throws a std::invalid_argument when b is 0.`,hint:`Test b first: if (b == 0) throw std::invalid_argument("…"); ends the function there. The message is yours to choose.`,starter:`#include <iostream>
#include <stdexcept>

int divide(int a, int b)
{
    return 0;
}

int main()
{
    try {
        std::cout << divide(10, 2) << "\\n";
        std::cout << divide(1, 0) << "\\n";
    } catch (const std::invalid_argument& error) {
        std::cout << "Error: " << error.what() << "\\n";
    }
}
`,checks:[{call:`divide(10, 2)`,expected:`5`},{call:`divide(-9, 3)`,expected:`-3`},{call:`bool thrown = false; try { divide(1, 0); } catch (const std::invalid_argument&) { thrown = true; }; thrown`,expected:`true`}]},{id:`remove-duplicates`,title:`Remove duplicates`,level:`Intermediate`,goal:`Write unique_values(values), which returns the numbers without the repeated ones, in the order they first appear: {3, 1, 3, 2, 1} gives {3, 1, 2}.`,hint:`Keep the numbers already seen in a std::set. seen.insert(value).second is true only when the value wasn't in the set yet.`,starter:`#include <iostream>
#include <set>
#include <vector>

std::vector<int> unique_values(const std::vector<int>& values)
{
    return values;
}

int main()
{
    for (int value : unique_values({3, 1, 3, 2, 1})) {
        std::cout << value << " ";
    }
    std::cout << "\\n";
}
`,checks:[{call:`unique_values({3, 1, 3, 2, 1})`,expected:`{3, 1, 2}`},{call:`unique_values({5, 5, 5})`,expected:`{5}`},{call:`unique_values({2, 1})`,expected:`{2, 1}`},{call:`unique_values({})`,expected:`{}`}]},{id:`shapes`,title:`Override a virtual function`,level:`Advanced`,goal:`Write the classes Square and Rectangle, which inherit from Shape and give their own area(). Square(3) has an area of 9, and Rectangle(2, 5) an area of 10.`,hint:`class Square : public Shape { public: explicit Square(double side) : side_(side) {} … };. Write double area() const override: with override, the compiler tells you when the function doesn't match the one of Shape.`,starter:`#include <iostream>

class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const { return 0; }
};

class Square : public Shape {
public:
    explicit Square(double side) {}
};

class Rectangle : public Shape {
public:
    Rectangle(double width, double height) {}
};

int main()
{
    Square square(3);
    const Shape& shape = square;
    std::cout << shape.area() << "\\n";
}
`,checks:[{call:`Square s(3); const Shape& shape = s; shape.area()`,expected:`9.0`},{call:`Rectangle r(2, 5); const Shape& shape = r; shape.area()`,expected:`10.0`},{call:`Square s(0.5); const Shape& shape = s; shape.area()`,expected:`0.25`}]},{id:`operators`,title:`Overload operators`,level:`Advanced`,goal:`Make + and == work for two points: Point{1, 2} + Point{3, 4} gives Point{4, 6}, and two points are equal when both x and y are the same.`,hint:`An operator is a function with a special name: Point operator+(const Point& a, const Point& b) returns a new point, and bool operator==(…) compares them.`,starter:`#include <iostream>

struct Point {
    int x;
    int y;
};

Point operator+(const Point& a, const Point& b)
{
    return a;
}

bool operator==(const Point& a, const Point& b)
{
    return false;
}

int main()
{
    Point sum = Point{1, 2} + Point{3, 4};
    std::cout << sum.x << ", " << sum.y << "\\n";
}
`,checks:[{call:`Point p = Point{1, 2} + Point{3, 4}; p.x`,expected:`4`},{call:`Point p = Point{1, 2} + Point{3, 4}; p.y`,expected:`6`},{call:`Point{1, 2} == Point{1, 2}`,expected:`true`},{call:`Point{1, 2} == Point{1, 3}`,expected:`false`},{call:`Point{1, 2} == Point{0, 2}`,expected:`false`}]},{id:`stack`,title:`A class template`,level:`Advanced`,goal:`Finish the template Stack, which works for any type. push(value) puts a value on top, pop() removes the top value and returns it, and size() says how many there are. pop() on an empty stack throws a std::out_of_range.`,hint:`Keep the values in a private std::vector<T>. push_back adds at the end, back() reads the last one, and pop_back() removes it without returning it: copy it first.`,starter:`#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

template <typename T>
class Stack {
public:
    void push(const T& value) {}
    T pop() { return T(); }
    int size() const { return 0; }
};

int main()
{
    Stack<std::string> stack;
    stack.push("first");
    stack.push("last");
    std::cout << stack.pop() << "\\n";
}
`,checks:[{call:`Stack<int> s; s.push(1); s.push(2); s.pop()`,expected:`2`},{call:`Stack<int> s; s.push(1); s.push(2); s.pop(); s.pop()`,expected:`1`},{call:`Stack<std::string> s; s.push("a"); s.pop()`,expected:`"a"`},{call:`Stack<int> s; s.push(1); s.push(2); s.pop(); s.size()`,expected:`1`},{call:`bool thrown = false; try { Stack<int>().pop(); } catch (const std::out_of_range&) { thrown = true; }; thrown`,expected:`true`}]}],createRunner:()=>d(()=>new Worker(new URL(`/assets/cppWorker-ZBm5CVI_.js`,``+import.meta.url),{type:`module`}),{noMain:a(`A C++ program starts in main, and there's none here. Add: int main() { return 0; }`),exception:a(`The program crashed: nothing caught this exception. {exception}`)}),editorLabel:`Your C++ code`,inputHelp:`What std::cin and std::getline read. Type it before you run.`,loading:`Loading the C++ compiler… It's large, so the first time can take a while.`,loadingPercent:`Loading the C++ compiler… {percent}%`,loadError:`The C++ compiler couldn't be loaded, or it stopped working. Check your connection, then run again.`},h=i(),g=`inline-flex min-h-10 cursor-pointer items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:bg-surface disabled:hover:text-ink-soft`,_=[{title:`A real C++ compiler, on your device`,description:`This is Clang 22, compiled to WebAssembly, with the C++20 standard and its library: vectors, maps, smart pointers, std::format and exceptions. Your code isn't sent to a server. The first run downloads about 29 megabytes, then your browser keeps them.`},{title:`Start with the first error`,description:`One mistake in C++ can give many messages: fix the first one, then run again. A name the compiler doesn't know often needs its #include, like <algorithm> for std::sort.`},{title:`What is different here`,description:`The program reads all its input from the field, so fill it before you run. There are no threads or network, and the code isn't optimized, so don't measure speed here. A null pointer or an index outside a vector stops the program, but other memory errors can go unseen.`}],v=[{href:`/quiz/cpp/`,label:`C++ quiz`},{href:`/interview/cpp/`,label:`C++ interview questions`},{href:`/playgrounds/c/`,label:`C playground`},{href:`/playgrounds/java/`,label:`Java playground`},{href:`/learning-paths/data-structures-and-algorithms/`,label:`Data structures and algorithms path`},{href:`/quiz/data-structures-and-algorithms/`,label:`Data structures and algorithms quiz`}];function y({links:r=v}){let i=(0,p.use)(u),d=t(`/playgrounds/`),y=`${d}cpp/`;return(0,h.jsxs)(n,{children:[(0,h.jsx)(o,{id:`cpp-playground-title`,breadcrumbs:[{label:a(`Home`),href:t(`/`)},{label:a(`Playgrounds`),href:d},{label:a(`C++ playground`)}],title:(0,h.jsxs)(h.Fragment,{children:[a(`Run C++,`),` `,(0,h.jsx)(`span`,{className:`bg-linear-to-r from-brand to-accent-coral bg-clip-text text-transparent`,children:a(`right in your browser.`)})]}),description:a(`Write C++, compile it and run it, with nothing to install and no account. Try your own code, or solve exercises that check your answer.`)}),(0,h.jsx)(`div`,{className:`bg-paper pt-10 pb-24 max-md:pt-6 max-md:pb-16`,children:(0,h.jsxs)(s,{linksTitle:a(`More playgrounds`),listing:{title:a(`Playgrounds`),url:d,items:i,current:y,total:e(`{count} playgrounds`,{count:i.length})},links:i.filter(e=>e.url!==y),allLink:{label:a(`All playgrounds`),url:d},comments:(0,h.jsx)(c,{identifier:y,url:`${l}${y}`,title:a(`C++ playground`)}),children:[(0,h.jsx)(f,{buttonClassName:g,settings:m}),(0,h.jsxs)(`section`,{className:`mt-16`,"aria-labelledby":`cpp-tips-title`,children:[(0,h.jsx)(`h2`,{id:`cpp-tips-title`,className:`m-0 mb-6 text-2xl font-bold tracking-tight`,children:a(`Good to know`)}),(0,h.jsx)(`ul`,{className:`m-0 grid list-none grid-cols-3 gap-6 p-0 max-md:grid-cols-1 max-md:gap-4`,children:_.map(({title:e,description:t})=>(0,h.jsxs)(`li`,{children:[(0,h.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold tracking-tight text-ink-soft`,children:a(e)}),(0,h.jsx)(`p`,{className:`m-0 text-sm leading-relaxed text-text-muted`,children:a(t)})]},e))})]}),(0,h.jsxs)(`section`,{className:`mt-12`,"aria-labelledby":`cpp-more-title`,children:[(0,h.jsx)(`h2`,{id:`cpp-more-title`,className:`m-0 mb-4 text-lg font-bold tracking-tight`,children:a(`Learn more about C++`)}),(0,h.jsx)(`ul`,{className:`m-0 flex list-none flex-wrap gap-2 p-0`,children:r.map(({href:e,label:t})=>(0,h.jsx)(`li`,{children:(0,h.jsx)(`a`,{href:e,className:`inline-flex min-h-9 items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold text-ink-soft no-underline transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand`,children:t})},e))})]})]})})]})}export{y as t};