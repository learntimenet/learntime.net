import{r as e}from"./rolldown-runtime-DAXXjFlN.js";var t=e({frenchNumpyPlaygroundText:()=>n}),n={"NumPy playground":`Bac à sable NumPy`,"Run NumPy,":`Exécutez NumPy,`,"Create arrays, reshape them and do math on them without a loop, with nothing to install and no account. Try your own code, or solve exercises that check your answer.":`Créez des tableaux, changez leur forme et faites des calculs dessus sans boucle, sans rien installer et sans compte. Essayez votre propre code, ou résolvez des exercices qui vérifient votre réponse.`,"The real NumPy, on your device":`Le vrai NumPy, sur votre appareil`,"This is NumPy 2 and Python 3, compiled to WebAssembly. Your code isn't sent to a server. The first run downloads about 12 megabytes, then your browser keeps them.":`C'est NumPy 2 et Python 3, compilés en WebAssembly. Votre code n'est pas envoyé à un serveur. La première exécution télécharge environ 12 mégaoctets, que votre navigateur garde ensuite.`,"Check the shape first":`Vérifiez d'abord la forme`,"Most NumPy errors come from a shape you didn't expect. Print array.shape: (3, 4) means 3 rows and 4 columns. axis=0 goes down the rows, and axis=1 goes across the columns.":`La plupart des erreurs NumPy viennent d'une forme inattendue. Affichez array.shape\xA0: (3, 4) veut dire 3 lignes et 4 colonnes. axis=0 descend le long des lignes, et axis=1 parcourt les colonnes.`,"A slice is not a copy":`Une slice n'est pas une copie`,"array[1:3] is a view: change it, and the original array changes too. Call .copy() when you need your own version. A mask, like array[array > 0], always gives a copy.":`array[1:3] est une vue\xA0: modifiez-la, et le tableau d'origine change aussi. Appelez .copy() quand il vous faut votre propre version. Un masque, comme array[array > 0], donne toujours une copie.`,"Learn more about NumPy and Python":`En savoir plus sur NumPy et Python`,"Loading Python and NumPy… The first time takes a few seconds.":`Chargement de Python et de NumPy… La première fois prend quelques secondes.`,"Math without a loop":`Calculer sans boucle`,'import numpy as np\n\nprices = np.array([3.5, 2.5, 4.5])\nquantities = np.array([2, 1, 3])\n\n# Each price is multiplied by the quantity at the same position.\ntotals = prices * quantities\nprint(totals)\nprint("Total:", totals.sum())\nprint("Average price:", prices.mean())\n':`import numpy as np

prices = np.array([3.5, 2.5, 4.5])
quantities = np.array([2, 1, 3])

# Chaque prix est multiplié par la quantité à la même position.
totals = prices * quantities
print(totals)
print("Total\xA0:", totals.sum())
print("Prix moyen\xA0:", prices.mean())
`,"Shape and reshape":`Forme et reshape`,'import numpy as np\n\nnumbers = np.arange(12)\nprint(numbers, numbers.shape)\n\n# 3 rows. With -1, NumPy finds the number of columns.\ngrid = numbers.reshape(3, -1)\nprint(grid, grid.shape)\n\nprint("Row 1:", grid[1])\nprint("Column 2:", grid[:, 2])\nprint("Top left corner:")\nprint(grid[0:2, 0:2])\n':`import numpy as np

numbers = np.arange(12)
print(numbers, numbers.shape)

# 3 lignes. Avec -1, NumPy trouve le nombre de colonnes.
grid = numbers.reshape(3, -1)
print(grid, grid.shape)

print("Ligne 1\xA0:", grid[1])
print("Colonne 2\xA0:", grid[:, 2])
print("Coin en haut à gauche\xA0:")
print(grid[0:2, 0:2])
`,"Filter with a mask":`Filtrer avec un masque`,'import numpy as np\n\ntemperatures = np.array([18, 25, 31, 22, 35])\n\n# The comparison gives one True or False for each value.\nhot = temperatures > 24\nprint(hot)\nprint("Hot days:", temperatures[hot])\nprint("How many:", hot.sum())\nprint(np.where(hot, "hot", "mild"))\n':`import numpy as np

temperatures = np.array([18, 25, 31, 22, 35])

# La comparaison donne un True ou un False pour chaque valeur.
hot = temperatures > 24
print(hot)
print("Jours de chaleur\xA0:", temperatures[hot])
print("Combien\xA0:", hot.sum())
print(np.where(hot, "chaud", "doux"))
`,Broadcasting:`Broadcasting`,"import numpy as np\n\n# 3 students, 2 exams\nscores = np.array([[12, 15], [8, 11], [16, 10]])\n\n# The shape (2,) is repeated on each of the 3 rows.\nbonus = np.array([1, 2])\nprint(scores + bonus)\n\n# Distance to the average of each exam\nprint(scores - scores.mean(axis=0))\n":`import numpy as np

# 3 élèves, 2 examens
scores = np.array([[12, 15], [8, 11], [16, 10]])

# La forme (2,) est répétée sur chacune des 3 lignes.
bonus = np.array([1, 2])
print(scores + bonus)

# Écart à la moyenne de chaque examen
print(scores - scores.mean(axis=0))
`,"Random numbers":`Nombres aléatoires`,'import numpy as np\n\n# The same seed always gives the same numbers.\nrng = np.random.default_rng(seed=42)\n\nrolls = rng.integers(1, 7, size=10_000)\nfaces, counts = np.unique(rolls, return_counts=True)\nfor face, count in zip(faces, counts):\n    print(face, "#" * (count // 50), count)\n\nprint("Average:", rolls.mean())\n':`import numpy as np

# La même graine (seed) donne toujours les mêmes nombres.
rng = np.random.default_rng(seed=42)

rolls = rng.integers(1, 7, size=10_000)
faces, counts = np.unique(rolls, return_counts=True)
for face, count in zip(faces, counts):
    print(face, "#" * (count // 50), count)

print("Moyenne\xA0:", rolls.mean())
`,"Solve equations":`Résoudre des équations`,'import numpy as np\n\n# 2x + y = 8\n#  x - y = 1\na = np.array([[2, 1], [1, -1]])\nb = np.array([8, 1])\n\nx, y = np.linalg.solve(a, b)\nprint(f"x = {x:.2f}, y = {y:.2f}")\n\n# @ multiplies matrices: this gives b again.\nprint(a @ np.array([x, y]))\n':`import numpy as np

# 2x + y = 8
#  x - y = 1
a = np.array([[2, 1], [1, -1]])
b = np.array([8, 1])

x, y = np.linalg.solve(a, b)
print(f"x = {x:.2f}, y = {y:.2f}")

# @ multiplie des matrices\xA0: on retrouve b.
print(a @ np.array([x, y]))
`,"Faster than a loop":`Plus rapide qu'une boucle`,'import time\nimport numpy as np\n\nvalues = list(range(1_000_000))\narray = np.arange(1_000_000)\n\nstart = time.perf_counter()\nsum(value * value for value in values)\nloop_time = time.perf_counter() - start\n\nstart = time.perf_counter()\n(array * array).sum()\nnumpy_time = time.perf_counter() - start\n\nprint(f"Loop:  {loop_time * 1000:.1f} ms")\nprint(f"NumPy: {numpy_time * 1000:.1f} ms")\n':`import time
import numpy as np

values = list(range(1_000_000))
array = np.arange(1_000_000)

start = time.perf_counter()
sum(value * value for value in values)
loop_time = time.perf_counter() - start

start = time.perf_counter()
(array * array).sum()
numpy_time = time.perf_counter() - start

print(f"Boucle\xA0: {loop_time * 1000:.1f} ms")
print(f"NumPy\xA0:  {numpy_time * 1000:.1f} ms")
`,"A first array":`Un premier tableau`,"Write even_numbers(n), which returns an array with the first n even numbers, starting from 2: even_numbers(4) returns 2, 4, 6 and 8.":`Écrivez even_numbers(n), qui renvoie un tableau avec les n premiers nombres pairs, à partir de 2\xA0: even_numbers(4) renvoie 2, 4, 6 et 8.`,"np.arange(1, n + 1) gives the numbers 1 to n. Multiply the array by 2: NumPy multiplies every value.":`np.arange(1, n + 1) donne les nombres de 1 à n. Multipliez le tableau par 2\xA0: NumPy multiplie chaque valeur.`,"Celsius to Fahrenheit":`De Celsius à Fahrenheit`,"Write to_fahrenheit(celsius), which converts an array of temperatures: multiply by 9, divide by 5, then add 32. It must work for an array of any shape.":`Écrivez to_fahrenheit(celsius), qui convertit un tableau de températures\xA0: multipliez par 9, divisez par 5, puis ajoutez 32. La fonction doit marcher avec un tableau de n'importe quelle forme.`,"You don't need a loop. Write the formula as if celsius was one number: NumPy applies it to every value.":`Pas besoin de boucle. Écrivez la formule comme si celsius était un seul nombre\xA0: NumPy l'applique à chaque valeur.`,"A grid of numbers":`Une grille de nombres`,"Write number_grid(rows, columns), which returns a 2D array filled with 1, 2, 3 and so on, row by row: the first row of number_grid(2, 3) is 1, 2, 3.":`Écrivez number_grid(rows, columns), qui renvoie un tableau 2D rempli avec 1, 2, 3 et ainsi de suite, ligne par ligne\xA0: la première ligne de number_grid(2, 3) est 1, 2, 3.`,"Create all the numbers in one line with np.arange(1, rows * columns + 1), then give them a shape with .reshape(rows, columns).":`Créez tous les nombres sur une seule ligne avec np.arange(1, rows * columns + 1), puis donnez-leur une forme avec .reshape(rows, columns).`,"Above the average":`Au-dessus de la moyenne`,"Write above_average(values), which returns the values that are greater than the average of the array, in the same order.":`Écrivez above_average(values), qui renvoie les valeurs plus grandes que la moyenne du tableau, dans le même ordre.`,"values > values.mean() gives an array of True and False. Put it between square brackets after values to keep only the True positions.":`values > values.mean() donne un tableau de True et de False. Mettez-le entre crochets après values pour ne garder que les positions à True.`,"Average of each column":`Moyenne de chaque colonne`,"Write column_means(table), which returns the average of each column of a 2D array.":`Écrivez column_means(table), qui renvoie la moyenne de chaque colonne d'un tableau 2D.`,"table.mean() gives one number for the whole table. With axis=0, it goes down the rows and gives one number per column.":`table.mean() donne un seul nombre pour tout le tableau. Avec axis=0, le calcul descend le long des lignes et donne un nombre par colonne.`,"Replace negative values":`Remplacer les valeurs négatives`,"Write no_negatives(values), which returns a new array where each negative value is replaced by 0. The array it receives must not change.":`Écrivez no_negatives(values), qui renvoie un nouveau tableau où chaque valeur négative est remplacée par 0. Le tableau reçu ne doit pas changer.`,"np.where(condition, a, b) takes a where the condition is true, and b elsewhere. If you change values with a mask instead, work on values.copy().":`np.where(condition, a, b) prend a là où la condition est vraie, et b ailleurs. Si vous modifiez plutôt values avec un masque, travaillez sur values.copy().`,"Best score of each row":`Meilleur score de chaque ligne`,"Write best_column(scores), which returns, for each row, the position of the column with the highest score. Positions start at 0, and no row has two highest scores.":`Écrivez best_column(scores), qui renvoie, pour chaque ligne, la position de la colonne qui a le score le plus élevé. Les positions commencent à 0, et aucune ligne n'a deux meilleurs scores.`,"max gives the highest value, and argmax gives its position. Use axis=1 to look across the columns of each row.":`max donne la valeur la plus élevée, et argmax donne sa position. Utilisez axis=1 pour parcourir les colonnes de chaque ligne.`,Checkerboard:`Damier`,"Write checkerboard(n), which returns an n by n array of 0 and 1 that alternate in both directions, like a chessboard. The top left corner is 0.":`Écrivez checkerboard(n), qui renvoie un tableau de n lignes et n colonnes où les 0 et les 1 alternent dans les deux sens, comme sur un échiquier. Le coin en haut à gauche vaut 0.`,"Start from np.zeros((n, n), dtype=int). A slice can have a step: board[::2, 1::2] takes the rows 0, 2, 4… and the columns 1, 3, 5… You need two assignments.":`Partez de np.zeros((n, n), dtype=int). Une slice peut avoir un pas\xA0: board[::2, 1::2] prend les lignes 0, 2, 4… et les colonnes 1, 3, 5… Il vous faut deux affectations.`,"Share of each row":`Part dans chaque ligne`,"Write row_shares(table), which divides each value by the total of its row, so that every row adds up to 1. No row has a total of 0.":`Écrivez row_shares(table), qui divise chaque valeur par le total de sa ligne, pour que la somme de chaque ligne soit 1. Aucune ligne n'a un total de 0.`,"table.sum(axis=1) has the shape (rows,), which NumPy would line up with the columns. Add keepdims=True to get the shape (rows, 1): one total in front of each row.":`table.sum(axis=1) a la forme (rows,), que NumPy alignerait avec les colonnes. Ajoutez keepdims=True pour obtenir la forme (rows, 1)\xA0: un total en face de chaque ligne.`,"Most common value":`Valeur la plus fréquente`,"Write most_common(values), which returns the value that appears most often in a 1D array. If several values appear as often, return the smallest.":`Écrivez most_common(values), qui renvoie la valeur la plus fréquente d'un tableau 1D. Si plusieurs valeurs sont aussi fréquentes, renvoyez la plus petite.`,"np.unique(values, return_counts=True) gives two arrays: the different values, sorted, and how many times each one appears. argmax returns the first position of the highest count.":`np.unique(values, return_counts=True) donne deux tableaux\xA0: les différentes valeurs, triées, et le nombre d'apparitions de chacune. argmax renvoie la première position du plus grand nombre.`,"Moving average":`Moyenne mobile`,"Write moving_average(values, size), which returns the average of each group of size values that follow each other. For 1, 2, 3, 4 and a size of 2, the groups are (1, 2), (2, 3) and (3, 4).":`Écrivez moving_average(values, size), qui renvoie la moyenne de chaque groupe de size valeurs qui se suivent. Pour 1, 2, 3, 4 et une taille de 2, les groupes sont (1, 2), (2, 3) et (3, 4).`,'np.convolve(values, np.ones(size), "valid") gives the sum of each full group. You can also subtract two cumulative sums, from np.cumsum.':`np.convolve(values, np.ones(size), "valid") donne la somme de chaque groupe complet. Vous pouvez aussi soustraire deux sommes cumulées, obtenues avec np.cumsum.`,"Distances between points":`Distances entre des points`,"Write distances(points), which takes one point (x, y) per row and returns a 2D array: the value at row i and column j is the straight-line distance between the points i and j.":`Écrivez distances(points), qui prend un point (x, y) par ligne et renvoie un tableau 2D\xA0: la valeur à la ligne i et à la colonne j est la distance en ligne droite entre les points i et j.`,"points[:, None] has the shape (n, 1, 2). Subtract points from it, and broadcasting gives every pair, with the shape (n, n, 2). Then square, add up the last axis, and take np.sqrt.":`points[:, None] a la forme (n, 1, 2). Soustrayez-lui points, et le broadcasting donne toutes les paires, avec la forme (n, n, 2). Mettez ensuite au carré, additionnez le long du dernier axe, et prenez np.sqrt.`};export{t as n,n as t};