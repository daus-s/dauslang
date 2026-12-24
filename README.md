# dauslang
## daus carmichael
### december 2026

Dauslang is a high-level interpreted programming language designed for mathematical expressiveness. Designed based on my psuedocode and mathematical syntax, I created a programming language with optional, functional evaluation and a generator based runtime, allowing for real time. 

### Examples

It is easiest to learn a programming language using examples, so I have included a few examples and a brief tour of the language.

#### Hello World!

Dauslang was designed first with simplicity in mind and this is reflected by the "hello world!" program.

```
# dasl
print "hello, world!"
#outputs: "hello, world!"
```

`print` also allows for multiple arguments so the following code outputs the same

```
print "hello", "world!"
#outputs: "hello, world!"
```
This function takes as many arguments as provided.
#### Types
Dauslang is a strong, dynamically typed language. No type coercions are ever applied and instead when and illegal operation is performed, the program will error out. Variables can, however, be changed between types easily. 

**A list of the types provided by the standard library**
- number **primitive**
- string **primitive**
- bool **primitive**
- array **primitive**
- map **primitve**
- func **primitive**

Additionally, objects exist and are not primitives, but are defined by an Object Definition. Their type name is inherited from the object definition when invoked with the special `_type` function.

```
x = 5
print _type x
# outputs: number
```
An example of a custom type.
```
obj Dog:
  fn _init name:
    self.name = name

  fn bark:
    print "woof"

d = Dog "fido" 
print _type d
# outputs: "Dog"
```
Dauslang does not perform any type checking, but it can be done with the `_type` function primitve and checking the equality is as expected. 


#### Operators

I designed Dauslang while working as a math tutor, accordingly, much of the language was designed to write short programs to verify or demonstrate certain mathematical principles. This includes a complete math library and random number generator. 

#### Assignment and Instantiation
Variable instantiation and assignment uses no specific keyword and is denoted only with the single equals sign. 

```
x = 67
```
To update the value of a variable (ex: iteration in a while loop) use:

```
x = x + 1
# x = 68
```
as no increment or decrement operator is defined.

##### Numeric Operations
1. *Addition* addition is defined. This operation is defined only between like objects. The default implemeentation is only defined for number and number addition and string and string addition.
```
x = 1 + 5
```

String addition is simply concatonation, and many of the kernel functions seen in [Dausbox](https://dausbox.dev) use this pattern. This pattern is horrendous for performance and will be addressed if build a Dauslang compiler.  

```
s = "..."
s = "  .  \n " + s + " \n....."

# s = 
#  .  
# ... 
#.....
```

2. *Subtraction* subtraction is only defined for numeric types. The subtraction symbol my also be used as a unray negation operator.
