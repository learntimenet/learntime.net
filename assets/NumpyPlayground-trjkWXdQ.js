import{n as e}from"./rolldown-runtime-QTnfLwEv.js";import{t}from"./jsx-runtime-By8HlURe.js";import{t as n}from"./PythonPlayground-Dx4ZxX4y.js";var r={storageKey:`numpy-playground:session`,examples:[{name:`Math without a loop`,code:`import numpy as np

prices = np.array([3.5, 2.5, 4.5])
quantities = np.array([2, 1, 3])

# Each price is multiplied by the quantity at the same position.
totals = prices * quantities
print(totals)
print("Total:", totals.sum())
print("Average price:", prices.mean())
`},{name:`Shape and reshape`,code:`import numpy as np

numbers = np.arange(12)
print(numbers, numbers.shape)

# 3 rows. With -1, NumPy finds the number of columns.
grid = numbers.reshape(3, -1)
print(grid, grid.shape)

print("Row 1:", grid[1])
print("Column 2:", grid[:, 2])
print("Top left corner:")
print(grid[0:2, 0:2])
`},{name:`Filter with a mask`,code:`import numpy as np

temperatures = np.array([18, 25, 31, 22, 35])

# The comparison gives one True or False for each value.
hot = temperatures > 24
print(hot)
print("Hot days:", temperatures[hot])
print("How many:", hot.sum())
print(np.where(hot, "hot", "mild"))
`},{name:`Broadcasting`,code:`import numpy as np

# 3 students, 2 exams
scores = np.array([[12, 15], [8, 11], [16, 10]])

# The shape (2,) is repeated on each of the 3 rows.
bonus = np.array([1, 2])
print(scores + bonus)

# Distance to the average of each exam
print(scores - scores.mean(axis=0))
`},{name:`Random numbers`,code:`import numpy as np

# The same seed always gives the same numbers.
rng = np.random.default_rng(seed=42)

rolls = rng.integers(1, 7, size=10_000)
faces, counts = np.unique(rolls, return_counts=True)
for face, count in zip(faces, counts):
    print(face, "#" * (count // 50), count)

print("Average:", rolls.mean())
`},{name:`Solve equations`,code:`import numpy as np

# 2x + y = 8
#  x - y = 1
a = np.array([[2, 1], [1, -1]])
b = np.array([8, 1])

x, y = np.linalg.solve(a, b)
print(f"x = {x:.2f}, y = {y:.2f}")

# @ multiplies matrices: this gives b again.
print(a @ np.array([x, y]))
`},{name:`Faster than a loop`,code:`import time
import numpy as np

values = list(range(1_000_000))
array = np.arange(1_000_000)

start = time.perf_counter()
sum(value * value for value in values)
loop_time = time.perf_counter() - start

start = time.perf_counter()
(array * array).sum()
numpy_time = time.perf_counter() - start

print(f"Loop:  {loop_time * 1000:.1f} ms")
print(f"NumPy: {numpy_time * 1000:.1f} ms")
`}],exercises:[{id:`even-numbers`,title:`A first array`,level:`Beginner`,goal:`Write even_numbers(n), which returns an array with the first n even numbers, starting from 2: even_numbers(4) returns 2, 4, 6 and 8.`,hint:`np.arange(1, n + 1) gives the numbers 1 to n. Multiply the array by 2: NumPy multiplies every value.`,starter:`import numpy as np


def even_numbers(n):
    `,checks:[{call:`even_numbers(4)`,expected:`np.array([2, 4, 6, 8])`},{call:`even_numbers(1)`,expected:`np.array([2])`},{call:`even_numbers(0)`,expected:`np.array([])`}]},{id:`to-fahrenheit`,title:`Celsius to Fahrenheit`,level:`Beginner`,goal:`Write to_fahrenheit(celsius), which converts an array of temperatures: multiply by 9, divide by 5, then add 32. It must work for an array of any shape.`,hint:`You don't need a loop. Write the formula as if celsius was one number: NumPy applies it to every value.`,starter:`import numpy as np


def to_fahrenheit(celsius):
    `,checks:[{call:`to_fahrenheit(np.array([0, 100, -40]))`,expected:`np.array([32, 212, -40])`},{call:`to_fahrenheit(np.array([[20, 25], [30, 35]]))`,expected:`np.array([[68, 77], [86, 95]])`}]},{id:`number-grid`,title:`A grid of numbers`,level:`Beginner`,goal:`Write number_grid(rows, columns), which returns a 2D array filled with 1, 2, 3 and so on, row by row: the first row of number_grid(2, 3) is 1, 2, 3.`,hint:`Create all the numbers in one line with np.arange(1, rows * columns + 1), then give them a shape with .reshape(rows, columns).`,starter:`import numpy as np


def number_grid(rows, columns):
    `,checks:[{call:`number_grid(2, 3)`,expected:`np.array([[1, 2, 3], [4, 5, 6]])`},{call:`number_grid(3, 1)`,expected:`np.array([[1], [2], [3]])`},{call:`number_grid(1, 4).shape`,expected:`(1, 4)`}]},{id:`above-average`,title:`Above the average`,level:`Beginner`,goal:`Write above_average(values), which returns the values that are greater than the average of the array, in the same order.`,hint:`values > values.mean() gives an array of True and False. Put it between square brackets after values to keep only the True positions.`,starter:`import numpy as np


def above_average(values):
    `,checks:[{call:`above_average(np.array([1, 2, 3, 10]))`,expected:`np.array([10])`},{call:`above_average(np.array([9, 4, 8, 6]))`,expected:`np.array([9, 8])`},{call:`above_average(np.array([5, 5]))`,expected:`np.array([])`}]},{id:`column-means`,title:`Average of each column`,level:`Beginner`,goal:`Write column_means(table), which returns the average of each column of a 2D array.`,hint:`table.mean() gives one number for the whole table. With axis=0, it goes down the rows and gives one number per column.`,starter:`import numpy as np


def column_means(table):
    `,checks:[{call:`column_means(np.array([[1, 2], [3, 4], [5, 9]]))`,expected:`np.array([3, 5])`},{call:`column_means(np.array([[4, 6, 8]]))`,expected:`np.array([4, 6, 8])`}]},{id:`no-negatives`,title:`Replace negative values`,level:`Intermediate`,goal:`Write no_negatives(values), which returns a new array where each negative value is replaced by 0. The array it receives must not change.`,hint:`np.where(condition, a, b) takes a where the condition is true, and b elsewhere. If you change values with a mask instead, work on values.copy().`,starter:`import numpy as np


def no_negatives(values):
    `,checks:[{call:`no_negatives(np.array([3, -1, 0, -7]))`,expected:`np.array([3, 0, 0, 0])`},{call:`no_negatives(np.array([[-2, 5], [1, -4]]))`,expected:`np.array([[0, 5], [1, 0]])`},{call:`(lambda values: (no_negatives(values), values))(np.array([-1, 2]))`,expected:`(np.array([0, 2]), np.array([-1, 2]))`}]},{id:`best-column`,title:`Best score of each row`,level:`Intermediate`,goal:`Write best_column(scores), which returns, for each row, the position of the column with the highest score. Positions start at 0, and no row has two highest scores.`,hint:`max gives the highest value, and argmax gives its position. Use axis=1 to look across the columns of each row.`,starter:`import numpy as np


def best_column(scores):
    `,checks:[{call:`best_column(np.array([[7, 9, 8], [6, 2, 5]]))`,expected:`np.array([1, 0])`},{call:`best_column(np.array([[1, 2], [4, 3], [0, 5]]))`,expected:`np.array([1, 0, 1])`}]},{id:`checkerboard`,title:`Checkerboard`,level:`Intermediate`,goal:`Write checkerboard(n), which returns an n by n array of 0 and 1 that alternate in both directions, like a chessboard. The top left corner is 0.`,hint:`Start from np.zeros((n, n), dtype=int). A slice can have a step: board[::2, 1::2] takes the rows 0, 2, 4… and the columns 1, 3, 5… You need two assignments.`,starter:`import numpy as np


def checkerboard(n):
    `,checks:[{call:`checkerboard(2)`,expected:`np.array([[0, 1], [1, 0]])`},{call:`checkerboard(3)`,expected:`np.array([[0, 1, 0], [1, 0, 1], [0, 1, 0]])`},{call:`checkerboard(4)[2:]`,expected:`np.array([[0, 1, 0, 1], [1, 0, 1, 0]])`}]},{id:`row-shares`,title:`Share of each row`,level:`Intermediate`,goal:`Write row_shares(table), which divides each value by the total of its row, so that every row adds up to 1. No row has a total of 0.`,hint:`table.sum(axis=1) has the shape (rows,), which NumPy would line up with the columns. Add keepdims=True to get the shape (rows, 1): one total in front of each row.`,starter:`import numpy as np


def row_shares(table):
    `,checks:[{call:`row_shares(np.array([[1, 3], [2, 2]]))`,expected:`np.array([[0.25, 0.75], [0.5, 0.5]])`},{call:`row_shares(np.array([[1, 1, 2], [5, 0, 5]]))`,expected:`np.array([[0.25, 0.25, 0.5], [0.5, 0, 0.5]])`}]},{id:`most-common`,title:`Most common value`,level:`Advanced`,goal:`Write most_common(values), which returns the value that appears most often in a 1D array. If several values appear as often, return the smallest.`,hint:`np.unique(values, return_counts=True) gives two arrays: the different values, sorted, and how many times each one appears. argmax returns the first position of the highest count.`,starter:`import numpy as np


def most_common(values):
    `,checks:[{call:`most_common(np.array([3, 1, 3, 2]))`,expected:`3`},{call:`most_common(np.array([4, -1, 4, -1]))`,expected:`-1`},{call:`most_common(np.array(["b", "a", "b"]))`,expected:`"b"`}]},{id:`moving-average`,title:`Moving average`,level:`Advanced`,goal:`Write moving_average(values, size), which returns the average of each group of size values that follow each other. For 1, 2, 3, 4 and a size of 2, the groups are (1, 2), (2, 3) and (3, 4).`,hint:`np.convolve(values, np.ones(size), "valid") gives the sum of each full group. You can also subtract two cumulative sums, from np.cumsum.`,starter:`import numpy as np


def moving_average(values, size):
    `,checks:[{call:`moving_average(np.array([1, 2, 3, 4]), 2)`,expected:`np.array([1.5, 2.5, 3.5])`},{call:`moving_average(np.array([3, 6, 9, 0, 3]), 3)`,expected:`np.array([6, 5, 4])`},{call:`moving_average(np.array([5, 7]), 1)`,expected:`np.array([5, 7])`}]},{id:`distances`,title:`Distances between points`,level:`Advanced`,goal:`Write distances(points), which takes one point (x, y) per row and returns a 2D array: the value at row i and column j is the straight-line distance between the points i and j.`,hint:`points[:, None] has the shape (n, 1, 2). Subtract points from it, and broadcasting gives every pair, with the shape (n, n, 2). Then square, add up the last axis, and take np.sqrt.`,starter:`import numpy as np


def distances(points):
    `,checks:[{call:`distances(np.array([[0, 0], [3, 4]]))`,expected:`np.array([[0, 5], [5, 0]])`},{call:`distances(np.array([[1, 1], [1, 3], [1, 8]]))`,expected:`np.array([[0, 2, 7], [2, 0, 5], [7, 5, 0]])`}]}],packages:[`/assets/python-packages/numpy-2.6.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl`],hasInput:!1,loadingText:`Loading Python and NumPy… The first time takes a few seconds.`},i=e({NumpyPlayground:()=>o}),a=t();function o({buttonClassName:e}){return(0,a.jsx)(n,{buttonClassName:e,setup:r})}export{i as n,o as t};