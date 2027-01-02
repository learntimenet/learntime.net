import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./addPageText-CYYUB7Zn.js";import{t as a}from"./JavaPlaygroundPage-6DCubGDW.js";import{t as o}from"./FrenchPlaygroundPage-B-Vec4gp.js";import{t as s}from"./frenchJavaScriptPlaygroundText-CCnIPl-W.js";import{t as c}from"./frenchCPlaygroundText-DuE7-OZw.js";var l=n(),u=e(),d=[{href:`/fr/quiz/java/`,label:`Quiz Java`},{href:`/fr/interview/java/`,label:`Questions d'entretien Java`},{href:`/fr/learning-paths/java/`,label:`Parcours Java`},{href:`/fr/blog/java/java-collections-explained/`,label:`Les collections Java`},{href:`/fr/blog/java/java-streams-and-lambdas-explained/`,label:`Les streams et les lambdas`},{href:`/fr/blog/java/java-exceptions-explained/`,label:`Les exceptions Java`}],f={"Java playground":`Bac à sable Java`,"Run Java,":`Exécutez du Java,`,"Write Java, compile it and run it, with nothing to install and no account. Try your own code, or solve exercises that check your answer.":`Écrivez du Java, compilez-le et exécutez-le, sans rien installer et sans compte. Essayez votre propre code, ou résolvez des exercices qui vérifient votre réponse.`,"A real Java compiler, on your device":`Un vrai compilateur Java, sur votre appareil`,"This is javac from OpenJDK 25, compiled to WebAssembly: records, sealed types, pattern matching and text blocks all work. Your code isn't sent to a server. The first run downloads about 8 megabytes, then your browser keeps them.":`C'est le javac d'OpenJDK 25, compilé en WebAssembly\xA0: les records, les types sealed, le pattern matching et les blocs de texte fonctionnent. Votre code n'est pas envoyé à un serveur. La première exécution télécharge environ 8 mégaoctets, que votre navigateur garde ensuite.`,"Read the stack trace":`Lisez la stack trace`,'When the program crashes, the first line says what went wrong, and the ones that start with "at" say where: the method, the file and the line. The first of them is where it happened.':`Quand le programme plante, la première ligne dit ce qui s'est passé, et celles qui commencent par «\xA0at\xA0» disent où\xA0: la méthode, le fichier et la ligne. La première d'entre elles est l'endroit de l'erreur.`,"What is different here":`Ce qui change ici`,"The program reads all its input from the field, so fill it before you run. Part of Java's library is missing, like files, the network, thread pools and System.exit. An index outside an array, a null or a wrong cast always stops the program here, even inside a try: in real Java, catch can catch them.":`Le programme lit toute son entrée dans le champ\xA0: remplissez-le avant d'exécuter. Il manque une partie de la bibliothèque de Java, comme les fichiers, le réseau, les pools de threads et System.exit. Un indice hors d'un tableau, un null ou un mauvais cast arrête toujours le programme ici, même dans un try\xA0: dans le vrai Java, catch peut les attraper.`,"Learn more about Java":`En savoir plus sur Java`,"Your Java code":`Votre code Java`,"What Scanner and System.in read. Type it before you run.":`Ce que lisent Scanner et System.in. Saisissez-la avant d'exécuter.`,"Loading the Java compiler… It's large, so the first time can take a while.":`Chargement du compilateur Java… Il est volumineux\xA0: la première fois peut être longue.`,"Loading the Java compiler… {percent}%":`Chargement du compilateur Java… {percent}\xA0%`,"The Java compiler couldn't be loaded, or it stopped working. Check your connection and that your browser is up to date, then run again.":`Impossible de charger le compilateur Java, ou il s'est arrêté. Vérifiez votre connexion et que votre navigateur est à jour, puis exécutez à nouveau.`,"A Java program starts in main, and there's none here. Add: public static void main(String[] args) { }":`Un programme Java commence dans main, et il n'y en a pas ici. Ajoutez\xA0: public static void main(String[] args) { }`,"The program crashed: nothing caught this exception. {exception}":`Le programme a planté\xA0: rien n'a attrapé cette exception. {exception}`,"The program crashed: a method called itself too many times (StackOverflowError). Check the case that ends the recursion.":`Le programme a planté\xA0: une méthode s'est appelée elle-même trop de fois (StackOverflowError). Vérifiez le cas qui arrête la récursivité.`,"The program crashed: it used an index outside an array (ArrayIndexOutOfBoundsException). The first index is 0, and the last one is length - 1.":`Le programme a planté\xA0: il a utilisé un indice hors d'un tableau (ArrayIndexOutOfBoundsException). Le premier indice est 0, et le dernier est length - 1.`,"The program crashed: it used a value that is null (NullPointerException), or a cast to the wrong type (ClassCastException).":`Le programme a planté\xA0: il a utilisé une valeur null (NullPointerException), ou un cast vers le mauvais type (ClassCastException).`,"System.exit doesn't exist in this playground: end main with return, or throw an exception.":`System.exit n'existe pas dans ce bac à sable\xA0: terminez main avec return, ou levez une exception.`,"Hello, World":`Hello, World`,'public class Main {\n    public static void main(String[] args) {\n        String name = "Ada";\n        int year = 1995;\n        double pi = 3.14159;\n\n        System.out.println("Hello, World!");\n\n        // + joins texts and values.\n        System.out.println("My name is " + name + ".");\n        // printf fills the gaps: %d is a whole number, %.2f has 2 decimals.\n        System.out.printf("Java came out in %d. Pi is about %.2f.%n", year, pi);\n\n        for (int i = 3; i > 0; i--) {\n            System.out.print(i + "... ");\n        }\n        System.out.println("go!");\n    }\n}\n':`public class Main {
    public static void main(String[] args) {
        String name = "Ada";
        int year = 1995;
        double pi = 3.14159;

        System.out.println("Bonjour, le monde\xA0!");

        // + assemble des textes et des valeurs.
        System.out.println("Je m'appelle " + name + ".");
        // printf remplit les trous\xA0: %d est un entier, %.2f a 2 décimales.
        System.out.printf("Java est sorti en %d. Pi vaut environ %.2f.%n", year, pi);

        for (int i = 3; i > 0; i--) {
            System.out.print(i + "... ");
        }
        System.out.println("partez\xA0!");
    }
}
`,"Read the input":`Lire l'entrée`,'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        // The Scanner reads the "Program input" field, below the code.\n        Scanner scanner = new Scanner(System.in);\n\n        // nextLine takes a whole line, spaces included.\n        String name = scanner.nextLine();\n\n        // nextInt takes one number, and the loop ends when there are no more.\n        int total = 0;\n        int count = 0;\n        while (scanner.hasNextInt()) {\n            total += scanner.nextInt();\n            count++;\n        }\n\n        System.out.println(name + ", you pay " + total + " for " + count + " items.");\n    }\n}\n':`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        // Le Scanner lit le champ «\xA0Entrée du programme\xA0», sous le code.
        Scanner scanner = new Scanner(System.in);

        // nextLine prend une ligne entière, espaces compris.
        String name = scanner.nextLine();

        // nextInt prend un nombre, et la boucle s'arrête quand il n'y en a plus.
        int total = 0;
        int count = 0;
        while (scanner.hasNextInt()) {
            total += scanner.nextInt();
            count++;
        }

        System.out.println(name + ", vous payez " + total + " pour " + count + " articles.");
    }
}
`,Arrays:`Tableaux`,'import java.util.Arrays;\n\npublic class Main {\n    static double average(int[] values) {\n        int sum = 0;\n        for (int value : values) {\n            sum += value;\n        }\n        // Without (double), a whole number divided by another loses its decimals.\n        return (double) sum / values.length;\n    }\n\n    public static void main(String[] args) {\n        // The size of an array never changes.\n        int[] scores = {12, 18, 9, 15};\n\n        for (int i = 0; i < scores.length; i++) {\n            System.out.println("Score " + (i + 1) + ": " + scores[i]);\n        }\n        System.out.println("Average: " + average(scores));\n\n        Arrays.sort(scores);\n        System.out.println("Sorted: " + Arrays.toString(scores));\n    }\n}\n':`import java.util.Arrays;

public class Main {
    static double average(int[] values) {
        int sum = 0;
        for (int value : values) {
            sum += value;
        }
        // Sans (double), un entier divisé par un autre perd ses décimales.
        return (double) sum / values.length;
    }

    public static void main(String[] args) {
        // La taille d'un tableau ne change jamais.
        int[] scores = {12, 18, 9, 15};

        for (int i = 0; i < scores.length; i++) {
            System.out.println("Score " + (i + 1) + "\xA0: " + scores[i]);
        }
        System.out.println("Moyenne\xA0: " + average(scores));

        Arrays.sort(scores);
        System.out.println("Triés\xA0: " + Arrays.toString(scores));
    }
}
`,Lists:`Listes`,'import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        // An ArrayList grows and shrinks, unlike an array.\n        List<String> tasks = new ArrayList<>();\n        tasks.add("write the code");\n        tasks.add("test it");\n        tasks.add("ship it");\n        tasks.add(0, "read the ticket");\n\n        for (String task : tasks) {\n            System.out.println("- " + task);\n        }\n\n        tasks.remove("ship it");\n        System.out.println("First: " + tasks.get(0));\n        System.out.println("Left to do: " + tasks.size());\n        System.out.println("Ready to ship: " + tasks.contains("test it"));\n    }\n}\n':`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Une ArrayList grandit et rétrécit, contrairement à un tableau.
        List<String> tasks = new ArrayList<>();
        tasks.add("écrire le code");
        tasks.add("le tester");
        tasks.add("le livrer");
        tasks.add(0, "lire le ticket");

        for (String task : tasks) {
            System.out.println("- " + task);
        }

        tasks.remove("le livrer");
        System.out.println("Première\xA0: " + tasks.get(0));
        System.out.println("Reste à faire\xA0: " + tasks.size());
        System.out.println("Prêt à livrer\xA0: " + tasks.contains("le tester"));
    }
}
`,Maps:`Maps`,'import java.util.Map;\nimport java.util.TreeMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = "the cat and the dog and the bird";\n\n        // A map links a key to a value: here, a word to its count.\n        // A TreeMap keeps its keys in order. A HashMap has no order.\n        Map<String, Integer> counts = new TreeMap<>();\n        for (String word : text.split(" ")) {\n            counts.put(word, counts.getOrDefault(word, 0) + 1);\n        }\n\n        for (Map.Entry<String, Integer> entry : counts.entrySet()) {\n            System.out.println(entry.getKey() + " = " + entry.getValue());\n        }\n\n        // get returns null when the key isn\'t there.\n        System.out.println("fish = " + counts.get("fish"));\n    }\n}\n':`import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String text = "le chat et le chien et le canari";

        // Une map relie une clé à une valeur\xA0: ici, un mot à son nombre.
        // Une TreeMap garde ses clés dans l'ordre. Une HashMap n'a pas d'ordre.
        Map<String, Integer> counts = new TreeMap<>();
        for (String word : text.split(" ")) {
            counts.put(word, counts.getOrDefault(word, 0) + 1);
        }

        for (Map.Entry<String, Integer> entry : counts.entrySet()) {
            System.out.println(entry.getKey() + " = " + entry.getValue());
        }

        // get renvoie null quand la clé n'est pas là.
        System.out.println("poisson = " + counts.get("poisson"));
    }
}
`,"Classes and interfaces":`Classes et interfaces`,'interface Shape {\n    double area();\n}\n\nclass Circle implements Shape {\n    private final double radius;\n\n    Circle(double radius) {\n        this.radius = radius;\n    }\n\n    @Override\n    public double area() {\n        return Math.PI * radius * radius;\n    }\n}\n\nclass Square implements Shape {\n    private final double side;\n\n    Square(double side) {\n        this.side = side;\n    }\n\n    @Override\n    public double area() {\n        return side * side;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        // The loop doesn\'t know which shape it has: each one has its own area.\n        Shape[] shapes = {new Circle(1), new Square(2)};\n        for (Shape shape : shapes) {\n            String name = shape.getClass().getSimpleName();\n            System.out.printf("%s: %.2f%n", name, shape.area());\n        }\n    }\n}\n':`interface Shape {
    double area();
}

class Circle implements Shape {
    private final double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    @Override
    public double area() {
        return Math.PI * radius * radius;
    }
}

class Square implements Shape {
    private final double side;

    Square(double side) {
        this.side = side;
    }

    @Override
    public double area() {
        return side * side;
    }
}

public class Main {
    public static void main(String[] args) {
        // La boucle ne sait pas quelle forme elle a\xA0: chacune a sa propre aire.
        Shape[] shapes = {new Circle(1), new Square(2)};
        for (Shape shape : shapes) {
            String name = shape.getClass().getSimpleName();
            System.out.printf("%s\xA0: %.2f%n", name, shape.area());
        }
    }
}
`,"Records and switch":`Records et switch`,'sealed interface Payment permits Card, Cash, Transfer {}\n\n// A record holds data: Java writes its constructor, equals and toString.\nrecord Card(String owner, int amount) implements Payment {}\nrecord Cash(int amount) implements Payment {}\nrecord Transfer(String bank, int amount) implements Payment {}\n\npublic class Main {\n    // The interface is sealed: the compiler knows if a case is missing.\n    static String describe(Payment payment) {\n        return switch (payment) {\n            case Card(String owner, int amount) when amount > 100 ->\n                owner + " must enter the PIN";\n            case Card card -> card.owner() + " pays by card";\n            case Cash cash -> "Cash: " + cash.amount();\n            case Transfer(String bank, int amount) -> "From " + bank;\n        };\n    }\n\n    public static void main(String[] args) {\n        System.out.println(describe(new Card("Ada", 250)));\n        System.out.println(describe(new Card("Linus", 20)));\n        System.out.println(describe(new Cash(15)));\n        System.out.println(new Transfer("My bank", 40));\n    }\n}\n':`sealed interface Payment permits Card, Cash, Transfer {}

// Un record contient des données\xA0: Java écrit son constructeur, equals et toString.
record Card(String owner, int amount) implements Payment {}
record Cash(int amount) implements Payment {}
record Transfer(String bank, int amount) implements Payment {}

public class Main {
    // L'interface est sealed\xA0: le compilateur sait s'il manque un cas.
    static String describe(Payment payment) {
        return switch (payment) {
            case Card(String owner, int amount) when amount > 100 ->
                owner + " doit saisir le code";
            case Card card -> card.owner() + " paie par carte";
            case Cash cash -> "Espèces\xA0: " + cash.amount();
            case Transfer(String bank, int amount) -> "Depuis " + bank;
        };
    }

    public static void main(String[] args) {
        System.out.println(describe(new Card("Ada", 250)));
        System.out.println(describe(new Card("Linus", 20)));
        System.out.println(describe(new Cash(15)));
        System.out.println(new Transfer("Ma banque", 40));
    }
}
`,Exceptions:`Exceptions`,'public class Main {\n    static int parseAge(String text) {\n        // parseInt throws a NumberFormatException for a text like "ten".\n        int age = Integer.parseInt(text);\n        if (age < 0) {\n            throw new IllegalArgumentException("An age can\'t be negative");\n        }\n        return age;\n    }\n\n    public static void main(String[] args) {\n        for (String text : new String[] {"36", "ten", "-5"}) {\n            try {\n                System.out.println("Age: " + parseAge(text));\n            } catch (NumberFormatException error) {\n                // The more precise exception comes first.\n                System.out.println("Not a number: " + text);\n            } catch (IllegalArgumentException error) {\n                System.out.println("Refused: " + error.getMessage());\n            } finally {\n                System.out.println("Checked " + text);\n            }\n        }\n\n        // Nothing catches this one: it stops the program, with its line.\n        parseAge("-1");\n    }\n}\n':`public class Main {
    static int parseAge(String text) {
        // parseInt lève une NumberFormatException pour un texte comme "dix".
        int age = Integer.parseInt(text);
        if (age < 0) {
            throw new IllegalArgumentException("Un âge ne peut pas être négatif");
        }
        return age;
    }

    public static void main(String[] args) {
        for (String text : new String[] {"36", "dix", "-5"}) {
            try {
                System.out.println("Âge\xA0: " + parseAge(text));
            } catch (NumberFormatException error) {
                // L'exception la plus précise vient d'abord.
                System.out.println("Pas un nombre\xA0: " + text);
            } catch (IllegalArgumentException error) {
                System.out.println("Refusé\xA0: " + error.getMessage());
            } finally {
                System.out.println("Vérifié\xA0: " + text);
            }
        }

        // Rien n'attrape celle-ci\xA0: elle arrête le programme, avec sa ligne.
        parseAge("-1");
    }
}
`,Streams:`Streams`,'import java.util.List;\nimport java.util.Map;\nimport java.util.TreeMap;\nimport java.util.stream.Collectors;\n\nrecord Book(String title, String topic, int pages) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Book> books = List.of(\n            new Book("Clean tests", "Java", 220),\n            new Book("Fast queries", "SQL", 310),\n            new Book("Modern Java", "Java", 450));\n\n        // filter keeps, map changes, and toList collects the result.\n        List<String> longBooks = books.stream()\n            .filter(book -> book.pages() > 300)\n            .map(Book::title)\n            .toList();\n        System.out.println("Long books: " + longBooks);\n\n        int pages = books.stream().mapToInt(Book::pages).sum();\n        System.out.println("Pages: " + pages);\n\n        Map<String, Long> byTopic = books.stream()\n            .collect(Collectors.groupingBy(\n                Book::topic, TreeMap::new, Collectors.counting()));\n        System.out.println("By topic: " + byTopic);\n    }\n}\n':`import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

record Book(String title, String topic, int pages) {}

public class Main {
    public static void main(String[] args) {
        List<Book> books = List.of(
            new Book("Des tests propres", "Java", 220),
            new Book("Des requêtes rapides", "SQL", 310),
            new Book("Java moderne", "Java", 450));

        // filter garde, map transforme, et toList rassemble le résultat.
        List<String> longBooks = books.stream()
            .filter(book -> book.pages() > 300)
            .map(Book::title)
            .toList();
        System.out.println("Livres longs\xA0: " + longBooks);

        int pages = books.stream().mapToInt(Book::pages).sum();
        System.out.println("Pages\xA0: " + pages);

        Map<String, Long> byTopic = books.stream()
            .collect(Collectors.groupingBy(
                Book::topic, TreeMap::new, Collectors.counting()));
        System.out.println("Par sujet\xA0: " + byTopic);
    }
}
`,"Average of two numbers":`Moyenne de deux nombres`,"Write average(a, b), which returns the average of two whole numbers: average(1, 2) returns 1.5.":`Écrivez average(a, b), qui renvoie la moyenne de deux entiers\xA0: average(1, 2) renvoie 1.5.`,"In Java, 3 / 2 is 1: two whole numbers give a whole number. Divide by 2.0 instead of 2.":`En Java, 3 / 2 vaut 1\xA0: deux entiers donnent un entier. Divisez par 2.0 au lieu de 2.`,"Build a string":`Construire une chaîne`,'Write greet(name), which returns "Hello, Ada!" for the name "Ada". For an empty name, return "Hello, you!".':`Écrivez greet(name), qui renvoie "Hello, Ada!" pour le nom "Ada". Pour un nom vide, renvoyez "Hello, you!".`,"Join texts with +. name.isEmpty() is true when there are no letters. Compare texts with equals, never with ==.":`Assemblez des textes avec +. name.isEmpty() vaut true quand il n'y a aucune lettre. Comparez des textes avec equals, jamais avec ==.`,"Largest number of an array":`Le plus grand nombre d'un tableau`,"Write largest(values), which returns the largest number of an array: for {3, 9, 2}, it returns 9. The array always has at least one number.":`Écrivez largest(values), qui renvoie le plus grand nombre d'un tableau\xA0: pour {3, 9, 2}, elle renvoie 9. Le tableau a toujours au moins un nombre.`,"Start from values[0], not from 0: all the numbers can be negative. Then keep each number that is larger.":`Partez de values[0], pas de 0\xA0: tous les nombres peuvent être négatifs. Gardez ensuite chaque nombre plus grand.`,FizzBuzz:`FizzBuzz`,'Write fizzBuzz(n), which returns a text for a number: "Fizz" if 3 divides it, "Buzz" if 5 does, "FizzBuzz" if both do, and the number itself for the others, like "7".':`Écrivez fizzBuzz(n), qui renvoie un texte pour un nombre\xA0: "Fizz" si 3 le divise, "Buzz" si 5 le divise, "FizzBuzz" si les deux le divisent, et le nombre lui-même pour les autres, comme "7".`,"n % 3 is 0 when 3 divides n. Test both numbers first: after the first return, the method is over. String.valueOf(n) turns the number into a text.":`n%3 vaut 0 quand 3 divise n. Testez d'abord les deux nombres ensemble\xA0: après le premier return, la méthode est finie. String.valueOf(n) transforme le nombre en texte.`,Palindrome:`Palindrome`,'Write isPalindrome(text), which says if a text reads the same in both directions, whatever its capitals: "Kayak" is one, and "Java" isn\'t.':`Écrivez isPalindrome(text), qui dit si un texte se lit pareil dans les deux sens, quelles que soient ses majuscules\xA0: "Kayak" en est un, et "Java" non.`,"new StringBuilder(text).reverse().toString() turns a text around, and toLowerCase() removes the capitals. Compare the two texts with equals.":`new StringBuilder(text).reverse().toString() retourne un texte, et toLowerCase() enlève les majuscules. Comparez les deux textes avec equals.`,"Count words with a map":`Compter les mots avec une map`,'Write countWords(text), which returns a map from each word to the number of times it appears. The words are separated by one space: "to be or not to be" has "to" twice.':`Écrivez countWords(text), qui renvoie une map de chaque mot vers le nombre de fois où il apparaît. Les mots sont séparés par une espace\xA0: "to be or not to be" contient "to" deux fois.`,'text.split(" ") gives the words. counts.merge(word, 1, Integer::sum) puts 1 for a new word, and adds 1 to the others.':`text.split(" ") donne les mots. counts.merge(word, 1, Integer::sum) met 1 pour un nouveau mot, et ajoute 1 aux autres.`,"Remove duplicates":`Enlever les doublons`,"Write unique(values), which returns a list with each number once, in the order they first appear: [3, 1, 3, 2, 1] gives [3, 1, 2].":`Écrivez unique(values), qui renvoie une liste avec chaque nombre une seule fois, dans l'ordre de leur première apparition\xA0: [3, 1, 3, 2, 1] donne [3, 1, 2].`,"A Set refuses a value it already has. A LinkedHashSet also keeps the order, and a HashSet doesn't promise one.":`Un Set refuse une valeur qu'il a déjà. Un LinkedHashSet garde aussi l'ordre, et un HashSet n'en promet aucun.`,"Write a class":`Écrire une classe`,"Write the Account class: deposit(amount) adds to the balance, withdraw(amount) takes from it, and getBalance() returns it. A new account has 0, and each account has its own balance.":`Écrivez la classe Account\xA0: deposit(amount) ajoute au solde, withdraw(amount) en retire, et getBalance() le renvoie. Un nouveau compte a 0, et chaque compte a son propre solde.`,"Keep the balance in a private field, without static: a static field is shared by all the accounts.":`Gardez le solde dans un champ private, sans static\xA0: un champ static est partagé par tous les comptes.`,"Throw an exception":`Lever une exception`,"Write discount(price, percent), which returns the price after the discount: discount(200, 10) returns 180. When percent is under 0 or over 100, throw an IllegalArgumentException.":`Écrivez discount(price, percent), qui renvoie le prix après la remise\xA0: discount(200, 10) renvoie 180. Quand percent est inférieur à 0 ou supérieur à 100, levez une IllegalArgumentException.`,'Check the value first: throw new IllegalArgumentException("…") stops the method there. Multiply before you divide: percent / 100 is 0 for whole numbers.':`Vérifiez d'abord la valeur\xA0: throw new IllegalArgumentException("…") arrête la méthode à cet endroit. Multipliez avant de diviser\xA0: percent / 100 vaut 0 avec des entiers.`,"Implement an interface":`Implémenter une interface`,"Write Square and Rectangle, two classes that implement Shape: new Square(3).area() returns 9, and new Rectangle(2, 5).area() returns 10. Then write totalArea(shapes), the sum of the areas.":`Écrivez Square et Rectangle, deux classes qui implémentent Shape\xA0: new Square(3).area() renvoie 9, et new Rectangle(2, 5).area() renvoie 10. Écrivez ensuite totalArea(shapes), la somme des aires.`,"class Square implements Shape needs a public double area(), a field for its side, and a constructor that fills it. A record does the last two for you. totalArea only needs area(), whatever the shape.":`class Square implements Shape a besoin d'un public double area(), d'un champ pour son côté, et d'un constructeur qui le remplit. Un record fait les deux derniers pour vous. totalArea n'a besoin que de area(), quelle que soit la forme.`,"Sort records":`Trier des records`,"Write ranking(players), which returns the names of the players, the best score first. Players with the same score are in the order of the alphabet.":`Écrivez ranking(players), qui renvoie les noms des joueurs, le meilleur score en premier. Les joueurs qui ont le même score sont dans l'ordre alphabétique.`,"List.of(…) can't change: sort a copy, or a stream with sorted(…). Comparator.comparing(Player::score).reversed().thenComparing(Player::name) compares by score, then by name.":`List.of(…) ne peut pas changer\xA0: triez une copie, ou un stream avec sorted(…). Comparator.comparing(Player::score).reversed().thenComparing(Player::name) compare par score, puis par nom.`,"Filter with a stream":`Filtrer avec un stream`,'Write shortNames(names), which keeps the names of 4 letters or fewer, puts them in capitals, and joins them with a comma and a space: [Ada, Linus, Ken] gives "ADA, KEN".':`Écrivez shortNames(names), qui garde les noms de 4 lettres ou moins, les met en majuscules, et les joint avec une virgule et une espace\xA0: [Ada, Linus, Ken] donne "ADA, KEN".`,'names.stream() starts, then filter(name -> …) keeps, map(String::toUpperCase) changes, and collect(Collectors.joining(", ")) joins.':`names.stream() commence, puis filter(name -> …) garde, map(String::toUpperCase) transforme, et collect(Collectors.joining(", ")) joint.`},p=r();i(`fr`,{...s,...c,...f});function m(){return(0,p.jsx)(o,{children:(0,p.jsx)(a,{links:d})})}(0,u.createRoot)(document.getElementById(`root`)).render((0,p.jsx)(l.StrictMode,{children:(0,p.jsx)(t,{children:(0,p.jsx)(m,{})})}));