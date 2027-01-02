import{O as e,k as t,n}from"./LoaderHider-Bv2I8lsq.js";import{n as r}from"./cn-DPO9waqL.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{t as a}from"./translate-Bijh8J8K.js";import{t as o}from"./PageHero-n1sZbdzT.js";import{t as s}from"./AsideLayout-BYfdmxx9.js";import{t as c}from"./DisqusComments-p6BQ7-y6.js";import{t as l}from"./siteUrl-CImVMCWN.js";import{t as u}from"./PlaygroundPagesContext-B-06E6CX.js";import{n as d,t as f}from"./CPlayground-cIgKHXLn.js";var p=r(),m={storageName:`java-playground:session`,examples:[{name:`Hello, World`,code:`public class Main {
    public static void main(String[] args) {
        String name = "Ada";
        int year = 1995;
        double pi = 3.14159;

        System.out.println("Hello, World!");

        // + joins texts and values.
        System.out.println("My name is " + name + ".");
        // printf fills the gaps: %d is a whole number, %.2f has 2 decimals.
        System.out.printf("Java came out in %d. Pi is about %.2f.%n", year, pi);

        for (int i = 3; i > 0; i--) {
            System.out.print(i + "... ");
        }
        System.out.println("go!");
    }
}
`},{name:`Read the input`,code:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        // The Scanner reads the "Program input" field, below the code.
        Scanner scanner = new Scanner(System.in);

        // nextLine takes a whole line, spaces included.
        String name = scanner.nextLine();

        // nextInt takes one number, and the loop ends when there are no more.
        int total = 0;
        int count = 0;
        while (scanner.hasNextInt()) {
            total += scanner.nextInt();
            count++;
        }

        System.out.println(name + ", you pay " + total + " for " + count + " items.");
    }
}
`,input:`Ada Lovelace
12 8 10
`},{name:`Arrays`,code:`import java.util.Arrays;

public class Main {
    static double average(int[] values) {
        int sum = 0;
        for (int value : values) {
            sum += value;
        }
        // Without (double), a whole number divided by another loses its decimals.
        return (double) sum / values.length;
    }

    public static void main(String[] args) {
        // The size of an array never changes.
        int[] scores = {12, 18, 9, 15};

        for (int i = 0; i < scores.length; i++) {
            System.out.println("Score " + (i + 1) + ": " + scores[i]);
        }
        System.out.println("Average: " + average(scores));

        Arrays.sort(scores);
        System.out.println("Sorted: " + Arrays.toString(scores));
    }
}
`},{name:`Lists`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // An ArrayList grows and shrinks, unlike an array.
        List<String> tasks = new ArrayList<>();
        tasks.add("write the code");
        tasks.add("test it");
        tasks.add("ship it");
        tasks.add(0, "read the ticket");

        for (String task : tasks) {
            System.out.println("- " + task);
        }

        tasks.remove("ship it");
        System.out.println("First: " + tasks.get(0));
        System.out.println("Left to do: " + tasks.size());
        System.out.println("Ready to ship: " + tasks.contains("test it"));
    }
}
`},{name:`Maps`,code:`import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String text = "the cat and the dog and the bird";

        // A map links a key to a value: here, a word to its count.
        // A TreeMap keeps its keys in order. A HashMap has no order.
        Map<String, Integer> counts = new TreeMap<>();
        for (String word : text.split(" ")) {
            counts.put(word, counts.getOrDefault(word, 0) + 1);
        }

        for (Map.Entry<String, Integer> entry : counts.entrySet()) {
            System.out.println(entry.getKey() + " = " + entry.getValue());
        }

        // get returns null when the key isn't there.
        System.out.println("fish = " + counts.get("fish"));
    }
}
`},{name:`Classes and interfaces`,code:`interface Shape {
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
        // The loop doesn't know which shape it has: each one has its own area.
        Shape[] shapes = {new Circle(1), new Square(2)};
        for (Shape shape : shapes) {
            String name = shape.getClass().getSimpleName();
            System.out.printf("%s: %.2f%n", name, shape.area());
        }
    }
}
`},{name:`Records and switch`,code:`sealed interface Payment permits Card, Cash, Transfer {}

// A record holds data: Java writes its constructor, equals and toString.
record Card(String owner, int amount) implements Payment {}
record Cash(int amount) implements Payment {}
record Transfer(String bank, int amount) implements Payment {}

public class Main {
    // The interface is sealed: the compiler knows if a case is missing.
    static String describe(Payment payment) {
        return switch (payment) {
            case Card(String owner, int amount) when amount > 100 ->
                owner + " must enter the PIN";
            case Card card -> card.owner() + " pays by card";
            case Cash cash -> "Cash: " + cash.amount();
            case Transfer(String bank, int amount) -> "From " + bank;
        };
    }

    public static void main(String[] args) {
        System.out.println(describe(new Card("Ada", 250)));
        System.out.println(describe(new Card("Linus", 20)));
        System.out.println(describe(new Cash(15)));
        System.out.println(new Transfer("My bank", 40));
    }
}
`},{name:`Exceptions`,code:`public class Main {
    static int parseAge(String text) {
        // parseInt throws a NumberFormatException for a text like "ten".
        int age = Integer.parseInt(text);
        if (age < 0) {
            throw new IllegalArgumentException("An age can't be negative");
        }
        return age;
    }

    public static void main(String[] args) {
        for (String text : new String[] {"36", "ten", "-5"}) {
            try {
                System.out.println("Age: " + parseAge(text));
            } catch (NumberFormatException error) {
                // The more precise exception comes first.
                System.out.println("Not a number: " + text);
            } catch (IllegalArgumentException error) {
                System.out.println("Refused: " + error.getMessage());
            } finally {
                System.out.println("Checked " + text);
            }
        }

        // Nothing catches this one: it stops the program, with its line.
        parseAge("-1");
    }
}
`},{name:`Streams`,code:`import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

record Book(String title, String topic, int pages) {}

public class Main {
    public static void main(String[] args) {
        List<Book> books = List.of(
            new Book("Clean tests", "Java", 220),
            new Book("Fast queries", "SQL", 310),
            new Book("Modern Java", "Java", 450));

        // filter keeps, map changes, and toList collects the result.
        List<String> longBooks = books.stream()
            .filter(book -> book.pages() > 300)
            .map(Book::title)
            .toList();
        System.out.println("Long books: " + longBooks);

        int pages = books.stream().mapToInt(Book::pages).sum();
        System.out.println("Pages: " + pages);

        Map<String, Long> byTopic = books.stream()
            .collect(Collectors.groupingBy(
                Book::topic, TreeMap::new, Collectors.counting()));
        System.out.println("By topic: " + byTopic);
    }
}
`}],exercises:[{id:`average`,title:`Average of two numbers`,level:`Beginner`,goal:`Write average(a, b), which returns the average of two whole numbers: average(1, 2) returns 1.5.`,hint:`In Java, 3 / 2 is 1: two whole numbers give a whole number. Divide by 2.0 instead of 2.`,starter:`public class Main {
    static double average(int a, int b) {
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(average(1, 2));
    }
}
`,checks:[{call:`average(1, 2)`,expected:`1.5`},{call:`average(10, 20)`,expected:`15.0`},{call:`average(-3, 2)`,expected:`-0.5`}]},{id:`greet`,title:`Build a string`,level:`Beginner`,goal:`Write greet(name), which returns "Hello, Ada!" for the name "Ada". For an empty name, return "Hello, you!".`,hint:`Join texts with +. name.isEmpty() is true when there are no letters. Compare texts with equals, never with ==.`,starter:`public class Main {
    static String greet(String name) {
        return "";
    }

    public static void main(String[] args) {
        System.out.println(greet("Ada"));
    }
}
`,checks:[{call:`greet("Ada")`,expected:`"Hello, Ada!"`},{call:`greet("Linus")`,expected:`"Hello, Linus!"`},{call:`greet("")`,expected:`"Hello, you!"`}]},{id:`largest`,title:`Largest number of an array`,level:`Beginner`,goal:`Write largest(values), which returns the largest number of an array: for {3, 9, 2}, it returns 9. The array always has at least one number.`,hint:`Start from values[0], not from 0: all the numbers can be negative. Then keep each number that is larger.`,starter:`public class Main {
    static int largest(int[] values) {
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(largest(new int[] {3, 9, 2}));
    }
}
`,checks:[{call:`largest(new int[] {3, 9, 2})`,expected:`9`},{call:`largest(new int[] {42})`,expected:`42`},{call:`largest(new int[] {-5, -2, -8})`,expected:`-2`}]},{id:`fizzbuzz`,title:`FizzBuzz`,level:`Beginner`,goal:`Write fizzBuzz(n), which returns a text for a number: "Fizz" if 3 divides it, "Buzz" if 5 does, "FizzBuzz" if both do, and the number itself for the others, like "7".`,hint:`n % 3 is 0 when 3 divides n. Test both numbers first: after the first return, the method is over. String.valueOf(n) turns the number into a text.`,starter:`public class Main {
    static String fizzBuzz(int n) {
        return "";
    }

    public static void main(String[] args) {
        for (int i = 1; i <= 15; i++) {
            System.out.println(fizzBuzz(i));
        }
    }
}
`,checks:[{call:`fizzBuzz(9)`,expected:`"Fizz"`},{call:`fizzBuzz(10)`,expected:`"Buzz"`},{call:`fizzBuzz(30)`,expected:`"FizzBuzz"`},{call:`fizzBuzz(7)`,expected:`"7"`}]},{id:`palindrome`,title:`Palindrome`,level:`Intermediate`,goal:`Write isPalindrome(text), which says if a text reads the same in both directions, whatever its capitals: "Kayak" is one, and "Java" isn't.`,hint:`new StringBuilder(text).reverse().toString() turns a text around, and toLowerCase() removes the capitals. Compare the two texts with equals.`,starter:`public class Main {
    static boolean isPalindrome(String text) {
        return false;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("Kayak"));
    }
}
`,checks:[{call:`isPalindrome("level")`,expected:`true`},{call:`isPalindrome("Kayak")`,expected:`true`},{call:`isPalindrome("Java")`,expected:`false`},{call:`isPalindrome("abca")`,expected:`false`}]},{id:`count-words`,title:`Count words with a map`,level:`Intermediate`,goal:`Write countWords(text), which returns a map from each word to the number of times it appears. The words are separated by one space: "to be or not to be" has "to" twice.`,hint:`text.split(" ") gives the words. counts.merge(word, 1, Integer::sum) puts 1 for a new word, and adds 1 to the others.`,starter:`import java.util.HashMap;
import java.util.Map;

public class Main {
    static Map<String, Integer> countWords(String text) {
        Map<String, Integer> counts = new HashMap<>();
        return counts;
    }

    public static void main(String[] args) {
        System.out.println(countWords("to be or not to be"));
    }
}
`,checks:[{call:`countWords("java")`,expected:`Map.of("java", 1)`},{call:`countWords("a b a")`,expected:`Map.of("a", 2, "b", 1)`},{call:`countWords("to be or not to be")`,expected:`Map.of("to", 2, "be", 2, "or", 1, "not", 1)`}]},{id:`remove-duplicates`,title:`Remove duplicates`,level:`Intermediate`,goal:`Write unique(values), which returns a list with each number once, in the order they first appear: [3, 1, 3, 2, 1] gives [3, 1, 2].`,hint:`A Set refuses a value it already has. A LinkedHashSet also keeps the order, and a HashSet doesn't promise one.`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    static List<Integer> unique(List<Integer> values) {
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        System.out.println(unique(List.of(3, 1, 3, 2, 1)));
    }
}
`,checks:[{call:`unique(List.of(3, 1, 3, 2, 1))`,expected:`List.of(3, 1, 2)`},{call:`unique(List.of(900, 5, 900))`,expected:`List.of(900, 5)`},{call:`unique(List.of())`,expected:`List.of()`}]},{id:`account`,title:`Write a class`,level:`Intermediate`,goal:`Write the Account class: deposit(amount) adds to the balance, withdraw(amount) takes from it, and getBalance() returns it. A new account has 0, and each account has its own balance.`,hint:`Keep the balance in a private field, without static: a static field is shared by all the accounts.`,starter:`class Account {
    void deposit(int amount) {
    }

    void withdraw(int amount) {
    }

    int getBalance() {
        return -1;
    }
}

public class Main {
    public static void main(String[] args) {
        Account account = new Account();
        account.deposit(50);
        account.withdraw(20);
        System.out.println(account.getBalance());
    }
}
`,checks:[{call:`new Account().getBalance()`,expected:`0`},{call:`var a = new Account(); a.deposit(50); a.withdraw(20); a.getBalance()`,expected:`30`},{call:`var a = new Account(); var b = new Account(); a.deposit(50); b.deposit(5); a.getBalance()`,expected:`50`}]},{id:`exception`,title:`Throw an exception`,level:`Intermediate`,goal:`Write discount(price, percent), which returns the price after the discount: discount(200, 10) returns 180. When percent is under 0 or over 100, throw an IllegalArgumentException.`,hint:`Check the value first: throw new IllegalArgumentException("…") stops the method there. Multiply before you divide: percent / 100 is 0 for whole numbers.`,starter:`public class Main {
    static int discount(int price, int percent) {
        return price;
    }

    public static void main(String[] args) {
        System.out.println(discount(200, 10));
    }
}
`,checks:[{call:`discount(200, 10)`,expected:`180`},{call:`discount(80, 100)`,expected:`0`},{call:`thrownBy(() -> discount(200, 101))`,expected:`"IllegalArgumentException"`},{call:`thrownBy(() -> discount(200, -1))`,expected:`"IllegalArgumentException"`}]},{id:`interface`,title:`Implement an interface`,level:`Advanced`,goal:`Write Square and Rectangle, two classes that implement Shape: new Square(3).area() returns 9, and new Rectangle(2, 5).area() returns 10. Then write totalArea(shapes), the sum of the areas.`,hint:`class Square implements Shape needs a public double area(), a field for its side, and a constructor that fills it. A record does the last two for you. totalArea only needs area(), whatever the shape.`,starter:`import java.util.List;

interface Shape {
    double area();
}

class Square implements Shape {
    Square(double side) {
    }

    public double area() {
        return 0;
    }
}

class Rectangle implements Shape {
    Rectangle(double width, double height) {
    }

    public double area() {
        return 0;
    }
}

public class Main {
    static double totalArea(List<Shape> shapes) {
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(totalArea(List.of(new Square(3), new Rectangle(2, 5))));
    }
}
`,checks:[{call:`new Square(3).area()`,expected:`9.0`},{call:`new Rectangle(2, 5).area()`,expected:`10.0`},{call:`totalArea(List.of(new Square(3), new Rectangle(2, 5)))`,expected:`19.0`},{call:`totalArea(List.of())`,expected:`0.0`}]},{id:`sort-players`,title:`Sort records`,level:`Advanced`,goal:`Write ranking(players), which returns the names of the players, the best score first. Players with the same score are in the order of the alphabet.`,hint:`List.of(…) can't change: sort a copy, or a stream with sorted(…). Comparator.comparing(Player::score).reversed().thenComparing(Player::name) compares by score, then by name.`,starter:`import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

record Player(String name, int score) {}

public class Main {
    static List<String> ranking(List<Player> players) {
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        System.out.println(ranking(List.of(
            new Player("Linus", 7), new Player("Ada", 9), new Player("Grace", 7))));
    }
}
`,checks:[{call:`ranking(List.of(new Player("Linus", 7), new Player("Ada", 9)))`,expected:`List.of("Ada", "Linus")`},{call:`ranking(List.of(new Player("Linus", 7), new Player("Ada", 9), new Player("Grace", 7)))`,expected:`List.of("Ada", "Grace", "Linus")`},{call:`ranking(List.of())`,expected:`List.of()`}]},{id:`stream`,title:`Filter with a stream`,level:`Advanced`,goal:`Write shortNames(names), which keeps the names of 4 letters or fewer, puts them in capitals, and joins them with a comma and a space: [Ada, Linus, Ken] gives "ADA, KEN".`,hint:`names.stream() starts, then filter(name -> …) keeps, map(String::toUpperCase) changes, and collect(Collectors.joining(", ")) joins.`,starter:`import java.util.List;
import java.util.stream.Collectors;

public class Main {
    static String shortNames(List<String> names) {
        return "";
    }

    public static void main(String[] args) {
        System.out.println(shortNames(List.of("Ada", "Linus", "Ken")));
    }
}
`,checks:[{call:`shortNames(List.of("Ada", "Linus", "Ken"))`,expected:`"ADA, KEN"`},{call:`shortNames(List.of("Alan", "Barbara"))`,expected:`"ALAN"`},{call:`shortNames(List.of("Margaret"))`,expected:`""`}]}],createRunner:()=>d(()=>new Worker(new URL(`/assets/javaWorker-CTNDnPbb.js`,``+import.meta.url),{type:`module`}),{noMain:a(`A Java program starts in main, and there's none here. Add: public static void main(String[] args) { }`),exception:a(`The program crashed: nothing caught this exception. {exception}`),recursion:a(`The program crashed: a method called itself too many times (StackOverflowError). Check the case that ends the recursion.`),index:a(`The program crashed: it used an index outside an array (ArrayIndexOutOfBoundsException). The first index is 0, and the last one is length - 1.`),nullValue:a(`The program crashed: it used a value that is null (NullPointerException), or a cast to the wrong type (ClassCastException).`),noExit:a(`System.exit doesn't exist in this playground: end main with return, or throw an exception.`)}),editorLabel:`Your Java code`,inputHelp:`What Scanner and System.in read. Type it before you run.`,loading:`Loading the Java compiler… It's large, so the first time can take a while.`,loadingPercent:`Loading the Java compiler… {percent}%`,loadError:`The Java compiler couldn't be loaded, or it stopped working. Check your connection and that your browser is up to date, then run again.`},h=i(),g=`inline-flex min-h-10 cursor-pointer items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:bg-surface disabled:hover:text-ink-soft`,_=[{title:`A real Java compiler, on your device`,description:`This is javac from OpenJDK 25, compiled to WebAssembly: records, sealed types, pattern matching and text blocks all work. Your code isn't sent to a server. The first run downloads about 8 megabytes, then your browser keeps them.`},{title:`Read the stack trace`,description:`When the program crashes, the first line says what went wrong, and the ones that start with "at" say where: the method, the file and the line. The first of them is where it happened.`},{title:`What is different here`,description:`The program reads all its input from the field, so fill it before you run. Part of Java's library is missing, like files, the network, thread pools and System.exit. An index outside an array, a null or a wrong cast always stops the program here, even inside a try: in real Java, catch can catch them.`}],v=[{href:`/quiz/java/`,label:`Java quiz`},{href:`/interview/java/`,label:`Java interview questions`},{href:`/learning-paths/java/`,label:`Java path`},{href:`/blog/java/java-collections-explained/`,label:`Java collections explained`},{href:`/blog/java/java-streams-and-lambdas-explained/`,label:`Java streams and lambdas explained`},{href:`/blog/java/java-exceptions-explained/`,label:`Java exceptions explained`}];function y({links:r=v}){let i=(0,p.use)(u),d=t(`/playgrounds/`),y=`${d}java/`;return(0,h.jsxs)(n,{children:[(0,h.jsx)(o,{id:`java-playground-title`,breadcrumbs:[{label:a(`Home`),href:t(`/`)},{label:a(`Playgrounds`),href:d},{label:a(`Java playground`)}],title:(0,h.jsxs)(h.Fragment,{children:[a(`Run Java,`),` `,(0,h.jsx)(`span`,{className:`bg-linear-to-r from-brand to-accent-coral bg-clip-text text-transparent`,children:a(`right in your browser.`)})]}),description:a(`Write Java, compile it and run it, with nothing to install and no account. Try your own code, or solve exercises that check your answer.`)}),(0,h.jsx)(`div`,{className:`bg-paper pt-10 pb-24 max-md:pt-6 max-md:pb-16`,children:(0,h.jsxs)(s,{linksTitle:a(`More playgrounds`),listing:{title:a(`Playgrounds`),url:d,items:i,current:y,total:e(`{count} playgrounds`,{count:i.length})},links:i.filter(e=>e.url!==y),allLink:{label:a(`All playgrounds`),url:d},comments:(0,h.jsx)(c,{identifier:y,url:`${l}${y}`,title:a(`Java playground`)}),children:[(0,h.jsx)(f,{buttonClassName:g,settings:m}),(0,h.jsxs)(`section`,{className:`mt-16`,"aria-labelledby":`java-tips-title`,children:[(0,h.jsx)(`h2`,{id:`java-tips-title`,className:`m-0 mb-6 text-2xl font-bold tracking-tight`,children:a(`Good to know`)}),(0,h.jsx)(`ul`,{className:`m-0 grid list-none grid-cols-3 gap-6 p-0 max-md:grid-cols-1 max-md:gap-4`,children:_.map(({title:e,description:t})=>(0,h.jsxs)(`li`,{children:[(0,h.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold tracking-tight text-ink-soft`,children:a(e)}),(0,h.jsx)(`p`,{className:`m-0 text-sm leading-relaxed text-text-muted`,children:a(t)})]},e))})]}),(0,h.jsxs)(`section`,{className:`mt-12`,"aria-labelledby":`java-more-title`,children:[(0,h.jsx)(`h2`,{id:`java-more-title`,className:`m-0 mb-4 text-lg font-bold tracking-tight`,children:a(`Learn more about Java`)}),(0,h.jsx)(`ul`,{className:`m-0 flex list-none flex-wrap gap-2 p-0`,children:r.map(({href:e,label:t})=>(0,h.jsx)(`li`,{children:(0,h.jsx)(`a`,{href:e,className:`inline-flex min-h-9 items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold text-ink-soft no-underline transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand`,children:t})},e))})]})]})})]})}export{y as t};