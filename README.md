# Dauslang
### daus carmichael
#### december 2026

Dauslang is a high-level interpreted programming language designed for mathematical expressiveness. Designed to run in the browser, Dauslang provides an easy way to get started with the language itself and allows for cheap experimentation.

The syntax was designed for minimalism when writing and clarity when reading. To accomplish this, I drew upon language features from several languages, predominatly Python, but with significant contributions from Rust and Haskell. 

### Motivation

I began developing Dauslang while working as a math tutor. I wanted a language that would look like a shell language when running a script like `ls`, and also provided a very clear syntax for mathematical development. 

The language has evolved considerably since its conception as a "Python-minus-minus" clone. I have adapted the language to meet my psuedocode conventions (especially keywords) and capitalization. 

### Version

v0.1.0

### Install

Dauslang can be installed via its npm package and installed as a tool.  

```
npm i -g dauslang
```
This will install the dauslang library. To execute a file of dasl code, use the command `dasl`. A brief example is provided. 

```
$ cd /tmp
$ echo 'print "hello, world!"' > hi.dasl
$ dasl hi.dasl
```
This will print "hello, world!" if everything is configured correctly.

Currently the command line REPL for Dauslang is not yet supported and will error when run without an argument. For a REPL experience with dauslang, go to [dausbox.dev](https://dausbox.dev). 

```
$ dasl
usage: dasl <file> | --version
```

To install the Dauslang library into an npm project use the following command. 
```
npm i dauslang
```

### Developing with Dauslang
This section will go over ways to make writing Dauslang code easier and more successful. 

#### Creating a Runtime
Dauslang can also be added as a dependency to a project to create a Dauslang runtime. The interpreter pipeline (lexer, parser, interpreter) can be used to create custom Dauslang runtimes/environments. 

Implementing alternative runtimes will allow Dauslang to be run in whatever environment is necesary. which allow for the development of interactive programs which the default Dauslang CLI does not support as of December 2026. 

##### Examples
- [Dausbox Runtime](https://github.com/daus-s/dausbox/src/dausbox/dausbox.ts) - this provides a runtime in the browser with suspensions to allow rerending the screen.
- [dasl (CLI tool)](https://github.com/daus-s/dauslang/src/dasl.ts) - the dasl CLI runtime is fairly simple in comparison to the previous example. 

Setting up your own runtime requires only 2 pieces of code. The first is an execution block, handling the suspensions (`listen`/`rerender`/`tick`) and iterating until the program is done. The second is optional and only necesary if adding imports, which is a `useResolver`. 


#### Writing Code

Dauslang has an syntax highlighting extension for the Zed editor. To find out more about this checkout [dasl-zed](https://github.com/daus-s/dasl-zed).

### Examples

It is easiest to learn a programming language using examples, so I have included a few examples in a brief tour of the language.

```
# No keyword is used for declaration or assignment
n = 67
b = true
s = "blah"

# Variables can also have their type changed by
# reassignment.
s = 42

# to include code from other files use the `use` keyword.
# standard library modules are imported with no prefix as follows
#
# the standard library includes:
# - math
# - str
# - rand
# - time
# - test
#
# Ex:
use str

# for imports within the same directory, no prefix is needed either.
use mod
print mod

# to navigate through the file system the super keyword is used. to get the same module with relative import keywords we can write:

use super.dir.mod
#         ^^^
#      curr dir

# USEFUL: objects/modules are provided a default print format using whitespace indentation
# as an example of this formatting, the previous section will output the following
#
# module:
#   _name: "mod"
#   foo: foo()
# ::


# Dauslang code is organized by functions using the `fn`
# keyword. Functions may have parentheses.
fn boring:
  print "drill drill drill"

fn square n:
  n^2

# We can include as many arguments as we would like.
fn many_args a, b, c, d:
  a + b * c ^ d

# we can rewrite these functions equivalently with parentheses as
fn boring():
  print "drill drill drill"

fn square(n):
  n^2

fn many_args(a, b, c, d):
  a + b * c ^ d

# the return value of a function is the value of the last STATEMENT in its block.
# functions also can return early with the `return` keyword.
# the return keyword must always be followed by a value.
fn five:
  x = 5

fn six:
  if true:
    6
  else:
    7
    
# returns 6. the return keyword can be included without effect.
# otherwise, in cases where the statement is not the last of the 
# block, return must be specified

fn eight:
  if false:
    return null
  else:
    7
  8

# it is now time ime to introduce objects.
obj Dog:
  fn _init name:
    self.name = name

  fn greet:
    print "user: hi" + self.name
    self.bark()

  fn bark:
    print self.name + ""

# this can be instantiated as follows.
d = Dog "fido"
# equivalently
d = Dog("fido")

# objects with no arguments in their constructor (_init),
# must be invoked with parentheses, otherwise the object definition will be copied.
obj Empty:
  fn _init:
    self.set = []

e = Empty # WRONG: copies Empty ObjDef.
e = Empty() # RIGHT: invoked _init and assigns object to variable


# dauslang provides the common control flow elements
# - if, if-else, if-elif-...-else
# - for, while loops
# - break/continue/return

for i in range 5:
  print i

# outputs: 0  1  2  3  4

# an example of a while loop, with increment implmented manually
i = 0
while true:
  print i
  i = i + 1
  if i >= 5:
    break

# dauslang also supports recursion, up to the depth allowed by the javascript engine it runs in
# however, we will skip it for the examples.

# here we will print odd numbers up to 10
for i in range 10:
  if i % 2 == 0:
    continue
  else:
    print i
```

#### Worked Example: Rule 90

Below is the simple cellular automaton, *Rule 90*, implemented in Dauslang. 

```
use str

obj Rule90:
  fn _init:
    self.arr = [1]

  fn _str:
    chars = [" ", "█"]
    s = ""
    for a in self.arr:
      s = s + chars[a]
    s

  fn step:
    next = [0] + self.arr + [0]
    prev = [0] + next + [0]
    for i in range next.len:
      next[i] = (prev[i]+prev[i+2])%2
    self.arr = next

N = 96

fn run:
  sim = Rule90()
  for i in range N:
    print str.rep(" ", N-1-i) + _str sim
    sim.step

run()
```

### Limitations

Dauslang is primarily an experimental programming language. My first goal for the language was to run it in the browser, acting as a scripting language for my portfolio. Because of this, I implemented the programming language in TypeScript. Dauslang is effectively a facade over TypeScript, and accordingly cannot directly manage memory nor provide performant code. It will often run slow

Additionally, the syntax highlighting extension for Zed nearly works but fails on some ambiguous parses due to the parentheses free invocation (more specifically, optional parentheses). 

The error messaging of the interpreter stack itself, while covering most all ases is fairly incomplete. This manifests mainly through the lack of file names on error messages, as well as line/column numbers. This is discussed further in [Future Developments](### Future Developments)

### Future Developments
As it stands, Dauslang is a complete but significantly unfinished project. There are several features I plan to continue developing in Dauslang as well as features to be added. 

The main additions include adding function overloading via signatures, operator overloading on objects, and adding an `exit` and `del` keyword. 

Beyond just adding features, I also hope to improve the functionality of the language. This likely will come in the form of creating a Dauslang compiler to machine code and implementing future versions in lower-level languages such as Rust, allowing for constructs more conducive to manual memory management.

Dauslang and developing with Dauslang is a tedious exercise in debugging. I plan to address this by overhauling the error messaging system and including a way to store metadata in the interpreter pipeline. One consideration for this is to use Rust to create a error system consistent across the entire Dauslang codebase.
