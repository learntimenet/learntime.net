import{j as e,t}from"./LoaderHider-Bv2I8lsq.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./addPageText-CnRmxLjR.js";import{t as a}from"./CppPlaygroundPage-yxzJ_8rc.js";import{t as o}from"./FrenchPlaygroundPage-C14JCzMx.js";import{t as s}from"./frenchJavaScriptPlaygroundText-CCnIPl-W.js";import{t as c}from"./frenchCPlaygroundText-DuE7-OZw.js";var l=n(),u=e(),d=[{href:`/fr/quiz/cpp/`,label:`Quiz C++`},{href:`/fr/interview/cpp/`,label:`Questions d'entretien C++`},{href:`/fr/playgrounds/c/`,label:`Bac à sable C`},{href:`/fr/playgrounds/java/`,label:`Bac à sable Java`},{href:`/fr/learning-paths/data-structures-and-algorithms/`,label:`Parcours structures de données et algorithmes`},{href:`/fr/quiz/data-structures-and-algorithms/`,label:`Quiz structures de données et algorithmes`}],f={"C++ playground":`Bac à sable C++`,"Run C++,":`Exécutez du C++,`,"Write C++, compile it and run it, with nothing to install and no account. Try your own code, or solve exercises that check your answer.":`Écrivez du C++, compilez-le et exécutez-le, sans rien installer et sans compte. Essayez votre propre code, ou résolvez des exercices qui vérifient votre réponse.`,"A real C++ compiler, on your device":`Un vrai compilateur C++, sur votre appareil`,"This is Clang 22, compiled to WebAssembly, with the C++20 standard and its library: vectors, maps, smart pointers, std::format and exceptions. Your code isn't sent to a server. The first run downloads about 29 megabytes, then your browser keeps them.":`C'est Clang 22, compilé en WebAssembly, avec la norme C++20 et sa bibliothèque\xA0: vecteurs, maps, pointeurs intelligents, std::format et exceptions. Votre code n'est pas envoyé à un serveur. La première exécution télécharge environ 29 mégaoctets, que votre navigateur garde ensuite.`,"Start with the first error":`Commencez par la première erreur`,"One mistake in C++ can give many messages: fix the first one, then run again. A name the compiler doesn't know often needs its #include, like <algorithm> for std::sort.":`En C++, une seule faute peut donner beaucoup de messages\xA0: corrigez la première, puis exécutez à nouveau. Un nom que le compilateur ne connaît pas a souvent besoin de son #include, comme <algorithm> pour std::sort.`,"What is different here":`Ce qui change ici`,"The program reads all its input from the field, so fill it before you run. There are no threads or network, and the code isn't optimized, so don't measure speed here. A null pointer or an index outside a vector stops the program, but other memory errors can go unseen.":`Le programme lit toute son entrée dans le champ\xA0: remplissez-le avant d'exécuter. Il n'y a ni threads ni réseau, et le code n'est pas optimisé\xA0: ne mesurez pas de vitesse ici. Un pointeur nul ou un indice hors d'un vecteur arrête le programme, mais d'autres erreurs de mémoire peuvent passer inaperçues.`,"Learn more about C++":`En savoir plus sur le C++`,"Your C++ code":`Votre code C++`,"What std::cin and std::getline read. Type it before you run.":`Ce que lisent std::cin et std::getline. Saisissez-la avant d'exécuter.`,"Loading the C++ compiler… It's large, so the first time can take a while.":`Chargement du compilateur C++… Il est volumineux\xA0: la première fois peut être longue.`,"Loading the C++ compiler… {percent}%":`Chargement du compilateur C++… {percent}\xA0%`,"The C++ compiler couldn't be loaded, or it stopped working. Check your connection, then run again.":`Impossible de charger le compilateur C++, ou il s'est arrêté. Vérifiez votre connexion, puis exécutez à nouveau.`,"A C++ program starts in main, and there's none here. Add: int main() { return 0; }":`Un programme C++ commence dans main, et il n'y en a pas ici. Ajoutez\xA0: int main() { return 0; }`,"The program crashed: nothing caught this exception. {exception}":`Le programme a planté\xA0: rien n'a attrapé cette exception. {exception}`,"Hello, World":`Hello, World`,'#include <iostream>\n#include <string>\n\nint main()\n{\n    std::string name = "Ada";\n    int year = 1985;\n    const double pi = 3.14159;\n\n    std::cout << "Hello, World!\\n";\n\n    // << sends each value to the screen, whatever its type.\n    std::cout << "My name is " << name << ".\\n";\n    std::cout << "C++ came out in " << year << ". Pi is about " << pi << ".\\n";\n\n    for (int i = 3; i > 0; i--) {\n        std::cout << i << "... ";\n    }\n    std::cout << "go!\\n";\n}\n':`#include <iostream>
#include <string>

int main()
{
    std::string name = "Ada";
    int year = 1985;
    const double pi = 3.14159;

    std::cout << "Bonjour, le monde\xA0!\\n";

    // << envoie chaque valeur à l'écran, quel que soit son type.
    std::cout << "Je m'appelle " << name << ".\\n";
    std::cout << "Le C++ est sorti en " << year << ". Pi vaut environ " << pi << ".\\n";

    for (int i = 3; i > 0; i--) {
        std::cout << i << "... ";
    }
    std::cout << "partez\xA0!\\n";
}
`,"Read the input":`Lire l'entrée`,'#include <iostream>\n#include <string>\n\nint main()\n{\n    // The program reads the "Program input" field, below the code.\n    // getline takes a whole line, spaces included.\n    std::string name;\n    std::getline(std::cin, name);\n\n    // >> takes one value, and the loop ends when there are no more.\n    double total = 0;\n    double price;\n    int count = 0;\n    while (std::cin >> price) {\n        total += price;\n        count++;\n    }\n\n    std::cout << name << ", you pay " << total << " for " << count\n              << " items.\\n";\n}\n':`#include <iostream>
#include <string>

int main()
{
    // Le programme lit le champ «\xA0Entrée du programme\xA0», sous le code.
    // getline prend une ligne entière, espaces compris.
    std::string name;
    std::getline(std::cin, name);

    // >> prend une valeur, et la boucle s'arrête quand il n'y en a plus.
    double total = 0;
    double price;
    int count = 0;
    while (std::cin >> price) {
        total += price;
        count++;
    }

    std::cout << name << ", vous payez " << total << " pour " << count
              << " articles.\\n";
}
`,Vectors:`Vecteurs`,'#include <algorithm>\n#include <iostream>\n#include <numeric>\n#include <vector>\n\nint main()\n{\n    // A vector is an array that grows, and knows its size.\n    std::vector<int> scores = {12, 18, 9};\n    scores.push_back(15);\n\n    std::sort(scores.begin(), scores.end());\n    for (int score : scores) {\n        std::cout << score << " ";\n    }\n    std::cout << "\\n";\n\n    int sum = std::accumulate(scores.begin(), scores.end(), 0);\n    std::cout << "Average: " << double(sum) / scores.size() << "\\n";\n\n    // The code between the braces is a lambda: a function with no name.\n    auto good = std::count_if(scores.begin(), scores.end(),\n                              [](int score) { return score >= 12; });\n    std::cout << "12 or more: " << good << "\\n";\n}\n':`#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main()
{
    // Un vecteur est un tableau qui grandit, et qui connaît sa taille.
    std::vector<int> scores = {12, 18, 9};
    scores.push_back(15);

    std::sort(scores.begin(), scores.end());
    for (int score : scores) {
        std::cout << score << " ";
    }
    std::cout << "\\n";

    int sum = std::accumulate(scores.begin(), scores.end(), 0);
    std::cout << "Moyenne\xA0: " << double(sum) / scores.size() << "\\n";

    // Le code entre accolades est une lambda\xA0: une fonction sans nom.
    auto good = std::count_if(scores.begin(), scores.end(),
                              [](int score) { return score >= 12; });
    std::cout << "12 ou plus\xA0: " << good << "\\n";
}
`,"Map: count words":`Map\xA0: compter les mots`,'#include <iostream>\n#include <map>\n#include <string>\n\nint main()\n{\n    std::map<std::string, int> counts;\n\n    // A word that isn\'t in the map yet starts at 0.\n    std::string word;\n    while (std::cin >> word) {\n        counts[word]++;\n    }\n\n    // A map keeps its keys in order.\n    for (const auto& [text, count] : counts) {\n        std::cout << text << ": " << count << "\\n";\n    }\n}\n':`#include <iostream>
#include <map>
#include <string>

int main()
{
    std::map<std::string, int> counts;

    // Un mot qui n'est pas encore dans la map commence à 0.
    std::string word;
    while (std::cin >> word) {
        counts[word]++;
    }

    // Une map garde ses clés dans l'ordre.
    for (const auto& [text, count] : counts) {
        std::cout << text << "\xA0: " << count << "\\n";
    }
}
`,Class:`Classe`,'#include <iostream>\n#include <string>\n\nclass Account {\npublic:\n    explicit Account(std::string owner) : owner_(std::move(owner)) {}\n\n    void deposit(double amount) { balance_ += amount; }\n\n    bool withdraw(double amount)\n    {\n        if (amount > balance_) return false;\n        balance_ -= amount;\n        return true;\n    }\n\n    // const: this function doesn\'t change the account.\n    double balance() const { return balance_; }\n    const std::string& owner() const { return owner_; }\n\nprivate:\n    std::string owner_;\n    double balance_ = 0;\n};\n\nint main()\n{\n    Account account("Ada");\n    account.deposit(100);\n\n    std::cout << std::boolalpha;\n    std::cout << "Take 30: " << account.withdraw(30) << "\\n";\n    std::cout << "Take 500: " << account.withdraw(500) << "\\n";\n    std::cout << account.owner() << " has " << account.balance() << "\\n";\n\n    // account.balance_ = 1000; doesn\'t compile: balance_ is private.\n}\n':`#include <iostream>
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

    // const\xA0: cette fonction ne modifie pas le compte.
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
    std::cout << "Retirer 30\xA0: " << account.withdraw(30) << "\\n";
    std::cout << "Retirer 500\xA0: " << account.withdraw(500) << "\\n";
    std::cout << account.owner() << " a " << account.balance() << "\\n";

    // account.balance_ = 1000; ne compile pas\xA0: balance_ est privé.
}
`,Inheritance:`Héritage`,'#include <iostream>\n#include <memory>\n#include <string>\n#include <vector>\n\nclass Shape {\npublic:\n    // Needed to delete a Circle through a pointer to a Shape.\n    virtual ~Shape() = default;\n    virtual std::string name() const = 0;\n    virtual double area() const = 0;\n};\n\nclass Circle : public Shape {\npublic:\n    explicit Circle(double radius) : radius_(radius) {}\n    std::string name() const override { return "Circle"; }\n    double area() const override { return 3.14159 * radius_ * radius_; }\n\nprivate:\n    double radius_;\n};\n\nclass Square : public Shape {\npublic:\n    explicit Square(double side) : side_(side) {}\n    std::string name() const override { return "Square"; }\n    double area() const override { return side_ * side_; }\n\nprivate:\n    double side_;\n};\n\nint main()\n{\n    std::vector<std::unique_ptr<Shape>> shapes;\n    shapes.push_back(std::make_unique<Circle>(2));\n    shapes.push_back(std::make_unique<Square>(3));\n\n    // Each shape runs its own version of area.\n    for (const auto& shape : shapes) {\n        std::cout << shape->name() << ": " << shape->area() << "\\n";\n    }\n}\n':`#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Shape {
public:
    // Nécessaire pour supprimer un Circle par un pointeur vers Shape.
    virtual ~Shape() = default;
    virtual std::string name() const = 0;
    virtual double area() const = 0;
};

class Circle : public Shape {
public:
    explicit Circle(double radius) : radius_(radius) {}
    std::string name() const override { return "Cercle"; }
    double area() const override { return 3.14159 * radius_ * radius_; }

private:
    double radius_;
};

class Square : public Shape {
public:
    explicit Square(double side) : side_(side) {}
    std::string name() const override { return "Carré"; }
    double area() const override { return side_ * side_; }

private:
    double side_;
};

int main()
{
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(2));
    shapes.push_back(std::make_unique<Square>(3));

    // Chaque forme exécute sa propre version de area.
    for (const auto& shape : shapes) {
        std::cout << shape->name() << "\xA0: " << shape->area() << "\\n";
    }
}
`,"Smart pointers":`Pointeurs intelligents`,'#include <iostream>\n#include <memory>\n#include <string>\n\nstruct File {\n    std::string name;\n\n    explicit File(std::string n) : name(std::move(n))\n    {\n        std::cout << "Open " << name << "\\n";\n    }\n    // The destructor runs on its own when the object goes away.\n    ~File() { std::cout << "Close " << name << "\\n"; }\n};\n\nint main()\n{\n    {\n        auto notes = std::make_unique<File>("notes.txt");\n        std::cout << "Work with " << notes->name << "\\n";\n    } // The end of the block deletes the file: no delete to write.\n\n    auto first = std::make_shared<File>("shared.txt");\n    auto second = first;\n    std::cout << "Owners: " << first.use_count() << "\\n";\n\n    first.reset();\n    std::cout << "Owners: " << second.use_count() << "\\n";\n}\n':`#include <iostream>
#include <memory>
#include <string>

struct File {
    std::string name;

    explicit File(std::string n) : name(std::move(n))
    {
        std::cout << "Ouvrir " << name << "\\n";
    }
    // Le destructeur s'exécute tout seul quand l'objet disparaît.
    ~File() { std::cout << "Fermer " << name << "\\n"; }
};

int main()
{
    {
        auto notes = std::make_unique<File>("notes.txt");
        std::cout << "Travailler avec " << notes->name << "\\n";
    } // La fin du bloc supprime le fichier\xA0: aucun delete à écrire.

    auto first = std::make_shared<File>("shared.txt");
    auto second = first;
    std::cout << "Propriétaires\xA0: " << first.use_count() << "\\n";

    first.reset();
    std::cout << "Propriétaires\xA0: " << second.use_count() << "\\n";
}
`,Templates:`Templates`,'#include <iostream>\n#include <string>\n#include <vector>\n\n// The compiler writes one version of the function for each type.\ntemplate <typename T>\nT largest(const std::vector<T>& values)\n{\n    T best = values.at(0);\n    for (const T& value : values) {\n        if (value > best) best = value;\n    }\n    return best;\n}\n\nint main()\n{\n    std::vector<int> numbers = {4, 42, 7};\n    std::vector<std::string> names = {"Ada", "Linus", "Grace"};\n\n    std::cout << largest(numbers) << "\\n";\n    std::cout << largest(names) << "\\n";\n}\n':`#include <iostream>
#include <string>
#include <vector>

// Le compilateur écrit une version de la fonction pour chaque type.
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
`,Exceptions:`Exceptions`,'#include <iostream>\n#include <stdexcept>\n#include <string>\n\ndouble divide(double a, double b)\n{\n    if (b == 0) {\n        throw std::invalid_argument("can\'t divide by zero");\n    }\n    return a / b;\n}\n\nint main()\n{\n    try {\n        std::cout << divide(10, 4) << "\\n";\n        std::cout << divide(1, 0) << "\\n";\n        std::cout << "This line never runs\\n";\n    } catch (const std::invalid_argument& error) {\n        std::cout << "Error: " << error.what() << "\\n";\n    }\n\n    // The library throws too. Catch by reference, to keep the real type.\n    try {\n        int number = std::stoi("hello");\n        std::cout << number << "\\n";\n    } catch (const std::exception& error) {\n        std::cout << "Not a number: " << error.what() << "\\n";\n    }\n}\n':`#include <iostream>
#include <stdexcept>
#include <string>

double divide(double a, double b)
{
    if (b == 0) {
        throw std::invalid_argument("division par zéro impossible");
    }
    return a / b;
}

int main()
{
    try {
        std::cout << divide(10, 4) << "\\n";
        std::cout << divide(1, 0) << "\\n";
        std::cout << "Cette ligne ne s'exécute jamais\\n";
    } catch (const std::invalid_argument& error) {
        std::cout << "Erreur\xA0: " << error.what() << "\\n";
    }

    // La bibliothèque lance aussi des exceptions. Attrapez-les par référence,
    // pour garder leur vrai type.
    try {
        int number = std::stoi("bonjour");
        std::cout << number << "\\n";
    } catch (const std::exception& error) {
        std::cout << "Pas un nombre\xA0: " << error.what() << "\\n";
    }
}
`,"Average of two numbers":`Moyenne de deux nombres`,"Write average(a, b), which returns the average of two whole numbers: average(1, 2) returns 1.5.":`Écrivez average(a, b), qui renvoie la moyenne de deux entiers\xA0: average(1, 2) renvoie 1.5.`,"In C++, 3 / 2 is 1: two whole numbers give a whole number. Divide by 2.0 instead of 2.":`En C++, 3 / 2 vaut 1\xA0: deux entiers donnent un entier. Divisez par 2.0 au lieu de 2.`,"Build a string":`Construire une chaîne`,'Write greet(name), which returns "Hello, Ada!" for the name "Ada". For an empty name, return "Hello, you!".':`Écrivez greet(name), qui renvoie "Hello, Ada!" pour le nom "Ada". Pour un nom vide, renvoyez "Hello, you!".`,"Join a std::string and a text with +. name.empty() is true when there are no letters. Two texts between quotes can't be joined with +: one of them must be a std::string.":`Assemblez une std::string et un texte avec +. name.empty() vaut true quand il n'y a aucune lettre. Deux textes entre guillemets ne s'assemblent pas avec +\xA0: l'un des deux doit être une std::string.`,"Sum of a vector":`Somme d'un vecteur`,"Write sum(values), which returns the sum of the numbers of a vector: the sum of {1, 2, 3} is 6, and the sum of an empty vector is 0.":`Écrivez sum(values), qui renvoie la somme des nombres d'un vecteur\xA0: la somme de {1, 2, 3} est 6, et celle d'un vecteur vide est 0.`,"for (int value : values) gives each number in turn. Start from a total of 0 and add each one.":`for (int value : values) donne chaque nombre à son tour. Partez d'un total de 0 et ajoutez-les un par un.`,"Change a vector by reference":`Modifier un vecteur par référence`,"Write double_all(values), which doubles each number of the vector it receives: {1, 2, 3} becomes {2, 4, 6}. It returns nothing.":`Écrivez double_all(values), qui double chaque nombre du vecteur reçu\xA0: {1, 2, 3} devient {2, 4, 6}. Elle ne renvoie rien.`,"Without &, a function gets a copy, and the caller's vector doesn't change. Look at the parameter, and at the variable of your loop: both need the &.":`Sans &, une fonction reçoit une copie, et le vecteur de l'appelant ne change pas. Regardez le paramètre, et la variable de votre boucle\xA0: les deux ont besoin du &.`,"Count words with a map":`Compter les mots avec une map`,'Write count_words(text), which returns a map with each word of a text and how many times it appears: "a b a" gives {{"a", 2}, {"b", 1}}.':`Écrivez count_words(text), qui renvoie une map avec chaque mot d'un texte et son nombre d'apparitions\xA0: "a b a" donne {{"a", 2}, {"b", 1}}.`,"std::istringstream stream(text); then while (stream >> word) reads one word at a time, and skips the spaces. counts[word]++ works for a new word too: it starts at 0.":`std::istringstream stream(text); puis while (stream >> word) lit un mot à la fois, et saute les espaces. counts[word]++ marche aussi pour un nouveau mot\xA0: il commence à 0.`,"Write a class":`Écrire une classe`,"Finish the class Counter. It starts at 0. add() adds 1, reset() goes back to 0, and value() returns the count.":`Terminez la classe Counter. Elle commence à 0. add() ajoute 1, reset() revient à 0, et value() renvoie le compte.`,"Keep the count in a private variable, like int count_ = 0;. The three functions read or change it. value() is const, since it changes nothing.":`Gardez le compte dans une variable privée, comme int count_ = 0;. Les trois fonctions la lisent ou la modifient. value() est const, car elle ne change rien.`,"Sort with a lambda":`Trier avec une lambda`,"Write ranking(players), which returns the names of the players, the best score first. Players with the same score are in alphabetical order.":`Écrivez ranking(players), qui renvoie les noms des joueurs, le meilleur score en premier. Les joueurs qui ont le même score sont dans l'ordre alphabétique.`,"std::sort takes a third argument, a lambda that says if a goes before b: [](const Player& a, const Player& b) { … }. Compare the scores with >, and when they're equal, the names with <.":`std::sort prend un troisième argument, une lambda qui dit si a passe avant b\xA0: [](const Player& a, const Player& b) { … }. Comparez les scores avec >, et quand ils sont égaux, les noms avec <.`,"Throw an exception":`Lancer une exception`,"Write divide(a, b), which returns a / b as a whole number, and throws a std::invalid_argument when b is 0.":`Écrivez divide(a, b), qui renvoie a / b sous forme d'entier, et lance une std::invalid_argument quand b vaut 0.`,'Test b first: if (b == 0) throw std::invalid_argument("…"); ends the function there. The message is yours to choose.':`Testez b d'abord\xA0: if (b == 0) throw std::invalid_argument("…"); arrête la fonction à cet endroit. À vous de choisir le message.`,"Remove duplicates":`Supprimer les doublons`,"Write unique_values(values), which returns the numbers without the repeated ones, in the order they first appear: {3, 1, 3, 2, 1} gives {3, 1, 2}.":`Écrivez unique_values(values), qui renvoie les nombres sans les répétitions, dans l'ordre de leur première apparition\xA0: {3, 1, 3, 2, 1} donne {3, 1, 2}.`,"Keep the numbers already seen in a std::set. seen.insert(value).second is true only when the value wasn't in the set yet.":`Gardez les nombres déjà vus dans un std::set. seen.insert(value).second ne vaut true que si la valeur n'était pas encore dans le set.`,"Override a virtual function":`Redéfinir une fonction virtuelle`,"Write the classes Square and Rectangle, which inherit from Shape and give their own area(). Square(3) has an area of 9, and Rectangle(2, 5) an area of 10.":`Écrivez les classes Square et Rectangle, qui héritent de Shape et donnent leur propre area(). Square(3) a une aire de 9, et Rectangle(2, 5) une aire de 10.`,"class Square : public Shape { public: explicit Square(double side) : side_(side) {} … };. Write double area() const override: with override, the compiler tells you when the function doesn't match the one of Shape.":`class Square : public Shape { public: explicit Square(double side) : side_(side) {} … };. Écrivez double area() const override\xA0: avec override, le compilateur vous prévient quand la fonction ne correspond pas à celle de Shape.`,"Overload operators":`Surcharger des opérateurs`,"Make + and == work for two points: Point{1, 2} + Point{3, 4} gives Point{4, 6}, and two points are equal when both x and y are the same.":`Faites marcher + et == pour deux points\xA0: Point{1, 2} + Point{3, 4} donne Point{4, 6}, et deux points sont égaux quand x et y sont tous les deux identiques.`,"An operator is a function with a special name: Point operator+(const Point& a, const Point& b) returns a new point, and bool operator==(…) compares them.":`Un opérateur est une fonction au nom spécial\xA0: Point operator+(const Point& a, const Point& b) renvoie un nouveau point, et bool operator==(…) les compare.`,"A class template":`Un template de classe`,"Finish the template Stack, which works for any type. push(value) puts a value on top, pop() removes the top value and returns it, and size() says how many there are. pop() on an empty stack throws a std::out_of_range.":`Terminez le template Stack, une pile qui marche pour tous les types. push(value) pose une valeur au sommet, pop() retire la valeur du sommet et la renvoie, et size() dit combien il y en a. pop() sur une pile vide lance une std::out_of_range.`,"Keep the values in a private std::vector<T>. push_back adds at the end, back() reads the last one, and pop_back() removes it without returning it: copy it first.":`Gardez les valeurs dans un std::vector<T> privé. push_back ajoute à la fin, back() lit la dernière, et pop_back() la retire sans la renvoyer\xA0: copiez-la d'abord.`},p=r();i(`fr`,{...s,...c,...f});function m(){return(0,p.jsx)(o,{children:(0,p.jsx)(a,{links:d})})}(0,u.createRoot)(document.getElementById(`root`)).render((0,p.jsx)(l.StrictMode,{children:(0,p.jsx)(t,{children:(0,p.jsx)(m,{})})}));