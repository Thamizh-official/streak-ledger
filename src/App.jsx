import React, { useState, useEffect, useMemo } from 'react';

// Preloaded Flashcard Database
// 7 courses * 3 levels * 15 cards = 315 cards.
const PRELOADED_COURSES = [
  {
    id: 'c-lang',
    title: 'C Programming',
    description: 'Learn procedural programming, memory layouts, pointers, and macro preprocessors.',
    levels: {
      beginner: [
        { q: 'What function is the entry point of every C program?', a: 'main()' },
        { q: 'Which header file is needed for input/output functions like printf?', a: '<stdio.h>' },
        { q: 'What is the escape sequence for a newline character?', a: '\\n' },
        { q: 'How do you write a single-line comment in C?', a: 'Using double slashes //' },
        { q: 'What format specifier is used to print an integer in printf?', a: '%d or %i' },
        { q: 'What is the size (in bytes) of a standard char type in C?', a: '1 byte' },
        { q: 'How do you declare a constant variable in C?', a: 'Use the const keyword (or #define macro)' },
        { q: 'Which operator is used to get the address of a variable?', a: 'The address-of operator &' },
        { q: 'What is the index of the first element in any C array?', a: '0' },
        { q: 'Which loop is guaranteed to execute at least once?', a: 'do-while loop' },
        { q: 'What operator is used for logical AND in C?', a: '&&' },
        { q: 'What statement is used to exit a loop or switch block immediately?', a: 'break' },
        { q: 'What is the result of 5 / 2 in C integer division?', a: '2 (fractional part is truncated)' },
        { q: 'How do you declare an array of 5 floating-point numbers named grades?', a: 'float grades[5];' },
        { q: 'What keyword is used to define a custom alias for an existing type?', a: 'typedef' }
      ],
      intermediate: [
        { q: 'What does a pointer variable store in C?', a: 'The memory address of another variable' },
        { q: 'What operator is used to dereference a pointer (access the value at the address)?', a: 'The asterisk operator *' },
        { q: 'What operator is used to access members of a struct through a pointer?', a: 'The arrow operator ->' },
        { q: 'What is the difference between a struct and a union regarding memory?', a: 'A struct allocates separate memory for each member; a union shares the same memory space for all members (its size is that of its largest member).' },
        { q: 'What character marks the end of a standard C string?', a: 'The null terminator \\0' },
        { q: 'Which library function compares two strings alphabetically?', a: 'strcmp' },
        { q: 'What library function is used to copy one string to another?', a: 'strcpy (or the safer strncpy)' },
        { q: 'What value does fopen return if it fails to open a file?', a: 'NULL' },
        { q: 'What storage class keyword limits a global variable\'s visibility to its own file?', a: 'static' },
        { q: 'What is a dangling pointer in C?', a: 'A pointer that points to a memory location that has already been freed or deallocated.' },
        { q: 'What is the purpose of #ifndef / #define / #endif header guards?', a: 'To prevent double-inclusion of header files during compilation.' },
        { q: 'What function returns the number of characters in a string?', a: 'strlen' },
        { q: 'What library function closes an open file stream?', a: 'fclose' },
        { q: 'What keyword suggests storing a variable in a CPU register for faster access?', a: 'register' },
        { q: 'How do you pass a variable by reference in C?', a: 'Pass its memory address using a pointer (e.g. void func(int *ptr)).' }
      ],
      advanced: [
        { q: 'Which function allocates memory dynamically and initializes it all to zero?', a: 'calloc' },
        { q: 'What function changes the size of previously allocated dynamic memory?', a: 'realloc' },
        { q: 'How do you declare a function pointer named op that takes two integers and returns an integer?', a: 'int (*op)(int, int);' },
        { q: 'What memory area is used for local variables and function call frames?', a: 'The stack' },
        { q: 'What memory area is used for dynamically allocated memory (malloc/calloc)?', a: 'The heap' },
        { q: 'What qualifier tells the compiler a variable may change due to external factors, disabling optimization?', a: 'volatile' },
        { q: 'What operator is used to find the size of a type or variable in bytes at compile-time?', a: 'sizeof' },
        { q: 'What is a memory leak?', a: 'Dynamically allocated memory that is no longer needed but was never deallocated using free().' },
        { q: 'What does the preprocessor operator # do in macro definitions?', a: 'It stringifies the macro argument (converts it to a string literal).' },
        { q: 'What does the preprocessor operator ## do in macro definitions?', a: 'It concatenates two tokens together.' },
        { q: 'How do you declare a pointer to a pointer to an integer?', a: 'int **ptr;' },
        { q: 'What is the bitwise XOR operator in C?', a: '^' },
        { q: 'What does it mean for memory to be aligned?', a: 'Data is stored at memory addresses that are multiples of its size, matching the CPU word boundary for fast access.' },
        { q: 'What is the behavior of shifting a negative signed integer to the right?', a: 'Implementation-defined (usually arithmetic shift, preserving the sign bit).' },
        { q: 'What standard C function deallocates memory allocated by malloc, calloc, or realloc?', a: 'free' }
      ]
    }
  },
  {
    id: 'cpp-lang',
    title: 'C++',
    description: 'Master Object-Oriented programming, templates, smart pointers, and move semantics.',
    levels: {
      beginner: [
        { q: 'What stream object is standard for printing text to the console in C++?', a: 'std::cout' },
        { q: 'Which header file must be included to use standard input/output streams?', a: '<iostream>' },
        { q: 'What namespace contains the standard C++ library components?', a: 'std' },
        { q: 'What operator is used for console output insertion?', a: '<< (insertion operator)' },
        { q: 'What operator is used for console input extraction?', a: '>> (extraction operator)' },
        { q: 'What standard manipulator is used to insert a newline and flush the stream?', a: 'std::endl' },
        { q: 'What type represents a dynamic string in standard C++?', a: 'std::string' },
        { q: 'What keyword is used to declare a class in C++?', a: 'class' },
        { q: 'What are the three access specifiers in C++ classes?', a: 'public, private, and protected' },
        { q: 'What is the default access specifier for members of a class?', a: 'private' },
        { q: 'What is the default access specifier for members of a struct?', a: 'public' },
        { q: 'What special member function is called automatically when an object is created?', a: 'Constructor' },
        { q: 'What is a constructor with no parameters (or all default arguments) called?', a: 'Default constructor' },
        { q: 'What reference symbol & is used in parameter lists to avoid copying objects?', a: 'Reference parameter (e.g. void print(const string& s))' },
        { q: 'How do you declare a namespace called Math?', a: 'namespace Math { ... }' }
      ],
      intermediate: [
        { q: 'What special member function is called when an object goes out of scope?', a: 'Destructor' },
        { q: 'What prefix symbol is used to name a destructor?', a: 'Tilde ~ (e.g. ~MyClass())' },
        { q: 'What keyword allows a child class to inherit from a parent class?', a: ': (colon operator, e.g. class Child : public Parent)' },
        { q: 'What keyword allows a non-member function to access private members of a class?', a: 'friend' },
        { q: 'What is the C++ standard library container for a dynamic contiguous array?', a: 'std::vector' },
        { q: 'What C++ feature allows a function or class to work with generic types?', a: 'Templates' },
        { q: 'What keyword is used to declare virtual functions for dynamic polymorphism?', a: 'virtual' },
        { q: 'What does a class become when it has at least one pure virtual function?', a: 'Abstract class' },
        { q: 'How do you write a pure virtual function in C++?', a: 'Append = 0 to the declaration (e.g. virtual void draw() = 0;).' },
        { q: 'What keyword is used to handle exceptions in C++?', a: 'try / catch (and throw)' },
        { q: 'What is operator overloading in C++?', a: 'Giving custom meanings to standard operators (like +, ==, <<) for user-defined classes.' },
        { q: 'What C++ standard container implements a key-value store using a red-black tree?', a: 'std::map' },
        { q: 'How do you dynamically allocate a single integer in C++ using new?', a: 'int* ptr = new int;' },
        { q: 'How do you free memory allocated with new and new[]?', a: 'delete ptr; and delete[] ptr;' },
        { q: 'What standard container implements a double-ended queue?', a: 'std::deque' }
      ],
      advanced: [
        { q: 'What design paradigm ensures resource acquisition is tied to object lifetime?', a: 'RAII (Resource Acquisition Is Initialization)' },
        { q: 'What smart pointer owns a resource uniquely and cannot be copied?', a: 'std::unique_ptr' },
        { q: 'What smart pointer shares ownership and tracks references?', a: 'std::shared_ptr' },
        { q: 'What smart pointer holds a non-owning reference to prevent cyclic references?', a: 'std::weak_ptr' },
        { q: 'What does std::move do?', a: 'Casts an lvalue to an rvalue reference, enabling move semantics to transfer resources without copying.' },
        { q: 'What represents an rvalue reference in C++11?', a: 'Double ampersand && (e.g. T&&)' },
        { q: 'What keyword specifies that a function cannot throw exceptions?', a: 'noexcept' },
        { q: 'What is the Virtual Method Table (vtable)?', a: 'A compiler-generated table used at runtime to resolve virtual function calls for dynamic binding.' },
        { q: 'What is a lambda expression in C++?', a: 'An anonymous inline function that can capture variables from its enclosing scope.' },
        { q: 'What cast operator is used for safe downcasting in inheritance hierarchies at runtime?', a: 'dynamic_cast' },
        { q: 'What cast operator is used to bypass compile-time type checks (unsafe)?', a: 'reinterpret_cast' },
        { q: 'What does the constexpr specifier do?', a: 'Indicates that the value of the variable or function can be evaluated at compile-time.' },
        { q: 'What standard function creates a shared_ptr safely and efficiently?', a: 'std::make_shared' },
        { q: 'What is template specialization?', a: 'Providing a custom implementation of a template for a specific set of template arguments.' },
        { q: 'What does the rule of three (or rule of five in C++11) state?', a: 'If a class defines a destructor, copy constructor, or copy assignment operator, it likely needs to define all of them (plus move constructor/move assignment in C++11).' }
      ]
    }
  },
  {
    id: 'java-lang',
    title: 'Java',
    description: 'Explore JVM structures, interfaces, collection classes, multithreading, and streams.',
    levels: {
      beginner: [
        { q: 'What does JVM stand for?', a: 'Java Virtual Machine' },
        { q: 'What does JRE stand for?', a: 'Java Runtime Environment' },
        { q: 'What is the extension of a compiled Java bytecode file?', a: '.class' },
        { q: 'What keyword is used to declare a package in Java?', a: 'package' },
        { q: 'What is the entry point method signature for any Java application?', a: 'public static void main(String[] args)' },
        { q: 'What are Java\'s 8 primitive types?', a: 'byte, short, int, long, float, double, boolean, char' },
        { q: 'What class is used to print messages to the console?', a: 'System.out (specifically System.out.println)' },
        { q: 'Is a Java String mutable or immutable?', a: 'Immutable' },
        { q: 'What keyword is used to inherit a class in Java?', a: 'extends' },
        { q: 'What keyword is used to implement an interface in Java?', a: 'implements' },
        { q: 'What class is the root of the class hierarchy in Java?', a: 'java.lang.Object' },
        { q: 'What keyword is used to create an instance of a class?', a: 'new' },
        { q: 'What keyword refers to the current object instance inside a class method?', a: 'this' },
        { q: 'What keyword is used to call a superclass constructor or method?', a: 'super' },
        { q: 'How do you declare a constant variable in Java?', a: 'Use the final keyword (e.g. final int MAX = 100;).' }
      ],
      intermediate: [
        { q: 'What is the difference between an abstract class and an interface in Java (pre-Java 8)?', a: 'An abstract class can have instance variables and constructors, whereas an interface can only have constants and abstract method signatures.' },
        { q: 'What block is used to catch and handle exceptions in Java?', a: 'try-catch (and optional finally)' },
        { q: 'Which block always executes regardless of whether an exception was thrown or caught?', a: 'finally' },
        { q: 'What is the difference between checked and unchecked exceptions?', a: 'Checked exceptions must be declared or caught at compile-time; unchecked (runtime) exceptions do not.' },
        { q: 'What package contains Java\'s collections framework?', a: 'java.util' },
        { q: 'What collection class represents a dynamic resizable array?', a: 'ArrayList' },
        { q: 'What collection class stores key-value pairs?', a: 'HashMap' },
        { q: 'What collection interface guarantees no duplicate elements?', a: 'Set (e.g. HashSet)' },
        { q: 'What Java feature allows classes, interfaces, and methods to operate on generic types?', a: 'Generics (using <T>)' },
        { q: 'What is autoboxing in Java?', a: 'The automatic conversion that the Java compiler makes between primitive types and their corresponding wrapper classes (e.g. int to Integer).' },
        { q: 'What wrapper class corresponds to the char primitive type?', a: 'Character' },
        { q: 'What is the difference between == and .equals() for strings?', a: '== compares reference memory locations, while .equals() compares the actual string character values.' },
        { q: 'What class should be used to concatenate strings in a loop for better performance?', a: 'StringBuilder (or StringBuffer for thread safety)' },
        { q: 'What keyword is used to prevent a class from being inherited?', a: 'final (applied to the class declaration)' },
        { q: 'What keyword is used to prevent a method from being overridden?', a: 'final (applied to the method declaration)' }
      ],
      advanced: [
        { q: 'What interface must a class implement to run a thread of execution?', a: 'java.lang.Runnable (or inherit from java.lang.Thread)' },
        { q: 'What keyword ensures that a method or block can be accessed by only one thread at a time?', a: 'synchronized' },
        { q: 'What is the Garbage Collector (GC)?', a: 'An automatic memory management process that reclaims heap memory occupied by unreachable objects.' },
        { q: 'What are the two main memory areas in Java?', a: 'Stack (for local variables and thread execution frames) and Heap (for objects and class instances).' },
        { q: 'What feature introduced in Java 8 allows passing behavior as an argument using arrow syntax?', a: 'Lambda expressions (and Functional Interfaces)' },
        { q: 'What Java 8 API provides a declarative way to process collections of objects?', a: 'Stream API' },
        { q: 'What is Reflection in Java?', a: 'The ability of a program to inspect, modify, and instantiate its own classes, fields, and methods at runtime.' },
        { q: 'What interface must a class implement to enable object serialization?', a: 'java.io.Serializable' },
        { q: 'What keyword is used to prevent a class field from being serialized?', a: 'transient' },
        { q: 'What does volatile keyword guarantee in Java multithreading?', a: 'It guarantees that reads and writes of the variable go directly to main memory, ensuring visibility across threads.' },
        { q: 'What is a ClassLoader?', a: 'A part of the JRE that dynamically loads Java classes into the JVM at runtime.' },
        { q: 'What is the ForkJoinPool?', a: 'A thread pool designed for running parallel, divide-and-conquer tasks (used by parallel streams).' },
        { q: 'What is the purpose of the ThreadLocal class?', a: 'It provides thread-local variables, where each thread has its own independently initialized copy.' },
        { q: 'What is the difference between strong, soft, and weak references?', a: 'Strong references are never GC\'d; Soft references are GC\'d only if memory is low; Weak references are GC\'d on the next GC cycle.' },
        { q: 'What is the PhantomReference used for?', a: 'To perform pre-mortem cleanup actions before an object is removed by the GC.' }
      ]
    }
  },
  {
    id: 'python-lang',
    title: 'Python',
    description: 'Learn syntax nuances, list comprehensions, decorators, generators, and the GIL.',
    levels: {
      beginner: [
        { q: 'Does Python use static or dynamic typing?', a: 'Dynamic typing' },
        { q: 'How do you define a function in Python?', a: 'Using the def keyword (e.g. def my_func():)' },
        { q: 'What is the standard way to insert a value into a string in Python 3.6+?', a: 'F-strings (formatted string literals, e.g. f"hello {name}")' },
        { q: 'What list method adds an element to the end of a list?', a: '.append(element)' },
        { q: 'What syntax is used to get elements from index 1 up to (but not including) 4?', a: 'List slicing: my_list[1:4]' },
        { q: 'What data structure stores unordered key-value pairs?', a: 'Dictionary (dict)' },
        { q: 'What is the difference between a list and a tuple?', a: 'Lists are mutable (can be changed); tuples are immutable (cannot be changed).' },
        { q: 'How do you write a comment in Python?', a: 'Using the hash character #' },
        { q: 'What statement is used to import a module?', a: 'import (e.g. import math)' },
        { q: 'What is the result of 5 // 2 in Python?', a: '2 (floor division operator)' },
        { q: 'How do you verify if an item is present in a list?', a: 'Use the in operator (e.g. item in my_list)' },
        { q: 'What function returns the number of items in a list or dictionary?', a: 'len()' },
        { q: 'How do you handle exceptions in Python?', a: 'Using try and except blocks' },
        { q: 'What built-in function returns a sequence of numbers, starting from 0 by default?', a: 'range()' },
        { q: 'What keyword is used to create a loop that iterates over a sequence?', a: 'for (e.g. for x in sequence:)' }
      ],
      intermediate: [
        { q: 'What is a list comprehension?', a: 'A concise syntax for creating lists from existing iterables (e.g. [x*2 for x in items]).' },
        { q: 'What are *args and **kwargs in a function definition?', a: '*args collects positional arguments as a tuple; **kwargs collects keyword arguments as a dictionary.' },
        { q: 'What is a decorator in Python?', a: 'A function that takes another function as an argument, extends its behavior without modifying it, and returns a new function.' },
        { q: 'What is a generator?', a: 'A function that returns an iterator using the yield keyword instead of return, producing values lazily.' },
        { q: 'What is the difference between is and == in Python?', a: '== checks for value equality; is checks for object identity (whether they point to the same memory address).' },
        { q: 'What keyword is used to define a class?', a: 'class' },
        { q: 'What is the purpose of the __init__ method in Python classes?', a: 'It acts as the constructor, initializing a new instance of the class.' },
        { q: 'What is the first parameter of an instance method in a Python class?', a: 'self' },
        { q: 'What are dunder (double underscore) methods?', a: 'Special magic methods (like __str__, __len__, __add__) that allow classes to integrate with built-in Python behaviors.' },
        { q: 'What does the with statement do?', a: 'It simplifies exception handling by wrapping execution in context managers (e.g. automatically closing files).' },
        { q: 'What function returns a list of attributes and methods of an object?', a: 'dir()' },
        { q: 'What collection type stores unique, unordered elements?', a: 'set' },
        { q: 'What is the difference between append() and extend() in lists?', a: 'append adds its argument as a single element; extend iterates over its argument and adds each element.' },
        { q: 'How do you create an anonymous inline function in Python?', a: 'Use the lambda keyword (e.g. lambda x: x + 1).' },
        { q: 'What does sys.path store?', a: 'A list of directory paths where Python looks for modules when importing.' }
      ],
      advanced: [
        { q: 'What does GIL stand for, and what does it do?', a: 'Global Interpreter Lock; it limits execution of Python bytecodes to one thread at a time in CPython.' },
        { q: 'What are metaclasses?', a: 'Classes that define how other classes behave (a class is an instance of a metaclass, usually type).' },
        { q: 'How do you implement a custom context manager?', a: 'Define a class with __enter__ and __exit__ methods, or use contextlib.contextmanager.' },
        { q: 'What is the difference between __new__ and __init__?', a: '__new__ is the actual creator of the object instance; __init__ initializes the created instance.' },
        { q: 'How does Python manage memory for objects?', a: 'Primarily through reference counting, supplemented by a cyclic garbage collector.' },
        { q: 'What is a descriptor in Python?', a: 'An object that defines access behaviors (__get__, __set__, or __delete__) for attributes of another class.' },
        { q: 'What module provides support for asynchronous programming using async and await?', a: 'asyncio' },
        { q: 'What is method resolution order (MRO) and how is it calculated in Python 3?', a: 'The order in which Python searches for inherited methods, calculated using the C3 Linearization algorithm.' },
        { q: 'What does __slots__ do in a class?', a: 'It optimizes memory by preventing the dynamic creation of __dict__ and __weakref__ for class instances.' },
        { q: 'What is a closure in Python?', a: 'A nested function that remembers and accesses variables from its outer enclosing scope even after the outer function has finished executing.' },
        { q: 'What function returns the unique integer identifier (memory address in CPython) of an object?', a: 'id()' },
        { q: 'What is a weak reference (weakref module)?', a: 'A reference that does not prevent the referenced object from being garbage collected.' },
        { q: 'What is the difference between deepcopy and copy?', a: 'copy creates a shallow copy (references nested objects); deepcopy recursively copies all nested objects.' },
        { q: 'What does the @classmethod decorator do?', a: 'It transforms a method into a class method, passing the class (cls) as the first argument instead of self.' },
        { q: 'What does the @staticmethod decorator do?', a: 'It defines a method that doesn\'t receive any implicit first argument (neither self nor cls).' }
      ]
    }
  },
  {
    id: 'javascript-lang',
    title: 'JavaScript',
    description: 'Learn closures, scope, prototypal inheritance, promises, and the event loop.',
    levels: {
      beginner: [
        { q: 'What are the three keywords to declare a variable in JavaScript?', a: 'var, let, and const' },
        { q: 'Which variable declaration keywords are block-scoped?', a: 'let and const' },
        { q: 'What operator is used to check both value and type equality (strict equality)?', a: '===' },
        { q: 'What primitive type is returned by a variable that has been declared but not assigned?', a: 'undefined' },
        { q: 'What array method adds one or more elements to the end of an array?', a: '.push(element)' },
        { q: 'How do you write a standard function in JS?', a: 'function myFunc() { ... }' },
        { q: 'What is the syntax for an arrow function?', a: '() => { ... }' },
        { q: 'What backtick-enclosed string format allows embedding expressions with ${}?', a: 'Template literals (template strings)' },
        { q: 'What is the purpose of console.log()?', a: 'To print messages or variables to the browser console.' },
        { q: 'What object method adds an event listener to a DOM element?', a: 'addEventListener(event, callback)' },
        { q: 'What is the logical OR operator in JavaScript?', a: '||' },
        { q: 'What array method removes the last element from an array?', a: '.pop()' },
        { q: 'What type represents a list of values indexed by integers?', a: 'Array' },
        { q: 'How do you parse a string into an integer?', a: 'parseInt(string, radix)' },
        { q: 'What keyword is used to return a value from a function?', a: 'return' }
      ],
      intermediate: [
        { q: 'What is a Promise?', a: 'An object representing the eventual completion or failure of an asynchronous operation.' },
        { q: 'What keywords simplify working with Promises in a synchronous-looking style?', a: 'async and await' },
        { q: 'What array method creates a new array by applying a function to each element?', a: '.map()' },
        { q: 'What array method filters out elements based on a condition?', a: '.filter()' },
        { q: 'What array method executes a reducer function on each element, returning a single output value?', a: '.reduce()' },
        { q: 'What is destructuring assignment?', a: 'A syntax that unpacks values from arrays, or properties from objects, into distinct variables (e.g. const { x, y } = point).' },
        { q: 'What is a closure in JS?', a: 'The combination of a function bundled together with references to its surrounding state (the lexical environment).' },
        { q: 'What is hoisting?', a: 'The behavior where variable and function declarations are moved to the top of their scope before code execution.' },
        { q: 'What is the difference between null and undefined?', a: 'null is an assigned value representing "no value"; undefined means a variable has been declared but not yet assigned.' },
        { q: 'What is the purpose of the Spread operator ...?', a: 'It allows an iterable (like an array or object) to be expanded in places where zero or more arguments or elements are expected.' },
        { q: 'What is the Rest operator ...?', a: 'It collects multiple elements or function arguments into a single array.' },
        { q: 'How does JavaScript resolve object properties through inheritance?', a: 'Prototypes (Prototypal Inheritance)' },
        { q: 'What does the keyword this refer to inside an object method?', a: 'The object that invoked the method (execution context).' },
        { q: 'What method is used to convert a JavaScript object into a JSON string?', a: 'JSON.stringify(object)' },
        { q: 'What method converts a JSON string back into a JS object?', a: 'JSON.parse(string)' }
      ],
      advanced: [
        { q: 'What is the Event Loop?', a: 'The engine mechanism that coordinates execution of synchronous code, microtasks (promises), and macrotasks (setTimeout, events).' },
        { q: 'What is the difference in priority between microtasks and macrotasks?', a: 'Microtasks (e.g. Promises) are executed immediately after the current synchronous block and before any macrotasks (e.g. setTimeout).' },
        { q: 'What is the difference between call(), apply(), and bind()?', a: 'call invokes a function with a given this and separate arguments; apply does the same but takes arguments as an array; bind returns a new function with a bound this.' },
        { q: 'What is the Temporal Dead Zone (TDZ)?', a: 'The area of block scope where let and const variables are declared but cannot be accessed before their initialization line.' },
        { q: 'What is prototypal inheritance?', a: 'The mechanism where objects inherit properties directly from other objects via a hidden [[Prototype]] link.' },
        { q: 'How do you create a clean object that does not inherit any properties or methods?', a: 'Object.create(null)' },
        { q: 'What is a memory leak in JS and how do closures cause it?', a: 'Unused objects remaining in memory because nested functions hold references to variables in outer scopes, preventing GC.' },
        { q: 'What object allows you to intercept and customize operations (like property lookup, assignment) on another object?', a: 'Proxy' },
        { q: 'What is the difference between ES Modules (ESM) and CommonJS (CJS) loading?', a: 'ESM imports are static and resolved at compile-time (import/export); CJS imports are dynamic and resolved at runtime (require/module.exports).' },
        { q: 'What is the purpose of the Reflect API?', a: 'It provides methods for interceptable JS operations, matching the handlers of Proxy objects.' },
        { q: 'What is a WeakMap?', a: 'A collection of key/value pairs where keys must be objects and are held weakly, meaning they can be garbage collected if there are no other references.' },
        { q: 'What is currying?', a: 'The technique of converting a function that takes multiple arguments into a sequence of functions that each take a single argument.' },
        { q: 'What does Object.freeze() do?', a: 'It freezes an object, preventing new properties from being added, existing properties from being removed or altered.' },
        { q: 'What is debouncing?', a: 'A technique that limits the rate at which a function gets triggered by waiting a certain delay after the last event.' },
        { q: 'What is throttling?', a: 'A technique that ensures a function is called at most once in a specified time interval.' }
      ]
    }
  },
  {
    id: 'dsa-algo',
    title: 'Data Structures & Algorithms',
    description: 'Learn stacks, queues, trees, hash maps, sorting algorithms, and dynamic programming.',
    levels: {
      beginner: [
        { q: 'What is an array?', a: 'A contiguous block of memory storing elements of the same type, accessed by index.' },
        { q: 'What is a linked list?', a: 'A linear data structure where elements (nodes) point to the next node in memory, rather than being stored contiguously.' },
        { q: 'What is a stack?', a: 'A LIFO (Last-In, First-Out) data structure where elements are added and removed from the same end.' },
        { q: 'What are the primary stack operations?', a: 'push (add) and pop (remove)' },
        { q: 'What is a queue?', a: 'A FIFO (First-In, First-Out) data structure where elements are added at the rear and removed from the front.' },
        { q: 'What is Big O notation?', a: 'A mathematical notation used to describe the limiting behavior (time or space complexity) of an algorithm in the worst-case scenario.' },
        { q: 'What is the time complexity of searching in a sorted array using binary search?', a: 'O(log n)' },
        { q: 'What is the time complexity of searching in an unsorted array using linear search?', a: 'O(n)' },
        { q: 'What sorting algorithm repeatedly swaps adjacent elements if they are in the wrong order?', a: 'Bubble Sort' },
        { q: 'What is a node in a linked list?', a: 'An object containing data and a reference (pointer) to the next node.' },
        { q: 'What is a binary tree?', a: 'A tree data structure in which each node has at most two children.' },
        { q: 'How does a doubly linked list differ from a singly linked list?', a: 'A doubly linked list node contains pointers to both the next node and the previous node.' },
        { q: 'What does the term "peek" mean in stacks/queues?', a: 'Retrieving the element at the top/front without removing it.' },
        { q: 'What is recursion?', a: 'A programming technique where a function calls itself directly or indirectly to solve a problem.' },
        { q: 'What is the base case in recursion?', a: 'The terminating condition that stops recursion and prevents infinite loops.' }
      ],
      intermediate: [
        { q: 'What is a Binary Search Tree (BST)?', a: 'A binary tree where the left child of a node contains a value less than the parent, and the right child contains a value greater.' },
        { q: 'What is a hash map / hash table?', a: 'A data structure that maps keys to values using a hashing function for average O(1) operations.' },
        { q: 'What is a hash collision?', a: 'An event where two different keys yield the same index from the hashing function.' },
        { q: 'What are two common strategies for handling hash collisions?', a: 'Chaining (linked lists at each index) and Open Addressing (probing for next free slot).' },
        { q: 'What is the time complexity of Merge Sort?', a: 'O(n log n) in all cases (best, worst, average).' },
        { q: 'What is the average time complexity of Quicksort?', a: 'O(n log n)' },
        { q: 'What is the worst-case time complexity of Quicksort and when does it occur?', a: 'O(n^2), occurring when the pivot is consistently the smallest or largest element (e.g. already sorted arrays).' },
        { q: 'What is a heap?', a: 'A complete binary tree-based structure that satisfies the heap property (max-heap: parent is >= children; min-heap: parent is <= children).' },
        { q: 'What is a graph?', a: 'A non-linear data structure consisting of a finite set of vertices (nodes) and edges connecting them.' },
        { q: 'What is the difference between a directed and undirected graph?', a: 'In directed graphs, edges have a direction (one-way); in undirected graphs, edges are bidirectional.' },
        { q: 'What tree traversal visits nodes in the order: Left, Root, Right?', a: 'In-order traversal (yields sorted order in a BST)' },
        { q: 'What tree traversal visits nodes in the order: Root, Left, Right?', a: 'Pre-order traversal' },
        { q: 'What tree traversal visits nodes in the order: Left, Right, Root?', a: 'Post-order traversal' },
        { q: 'What is the space complexity of a recursive algorithm with a recursion depth of n?', a: 'O(n) (due to call stack frames)' },
        { q: 'What is a circular queue?', a: 'A queue where the last position connects back to the first position, optimizing memory utilization.' }
      ],
      advanced: [
        { q: 'What is an AVL tree?', a: 'A self-balancing binary search tree where the heights of the two child subtrees of any node differ by at most one.' },
        { q: 'What is a Red-Black Tree?', a: 'A self-balancing BST where each node is colored red or black, ensuring the longest path is at most twice as long as the shortest.' },
        { q: 'What graph traversal algorithm uses a queue to explore nodes level-by-level?', a: 'Breadth-First Search (BFS)' },
        { q: 'What graph traversal algorithm uses a stack (or recursion) to explore paths deep before backtracking?', a: 'Depth-First Search (DFS)' },
        { q: 'What algorithm is used to find the shortest path from a source node to all other nodes in a weighted graph with non-negative edge weights?', a: 'Dijkstra\'s Algorithm' },
        { q: 'What is Dynamic Programming (DP)?', a: 'An algorithmic paradigm that solves complex problems by breaking them down into overlapping subproblems, solving each once, and storing solutions.' },
        { q: 'What is Memoization in DP?', a: 'A top-down approach where recursive solutions are cached to avoid redundant calculations.' },
        { q: 'What is Tabulation in DP?', a: 'A bottom-up approach where subproblems are solved iteratively and stored in a table (usually array).' },
        { q: 'What is a Trie (prefix tree)?', a: 'A search tree used to store associative arrays where keys are usually strings, matching by prefixes.' },
        { q: 'What is a Disjoint-Set / Union-Find data structure?', a: 'A data structure that keeps track of a partition of elements into disjoint, non-overlapping sets.' },
        { q: 'What are the two optimization techniques in Union-Find?', a: 'Path compression and Union by rank/size.' },
        { q: 'What algorithm finds the Minimum Spanning Tree of a graph by repeatedly adding the cheapest edge that does not form a cycle?', a: 'Kruskal\'s Algorithm' },
        { q: 'What is the time complexity of searching for a word of length k in a Trie?', a: 'O(k)' },
        { q: 'What is a B-Tree?', a: 'A self-balancing search tree designed to work well on direct-access secondary storage devices, allowing nodes with more than two children.' },
        { q: 'What is the Floyd-Warshall algorithm?', a: 'An algorithm for finding shortest paths in a weighted graph with positive or negative edge weights (but no negative cycles) in O(V^3) time.' }
      ]
    }
  },
  {
    id: 'dbms-sql',
    title: 'DBMS / SQL',
    description: 'Learn relational database systems, queries, aggregate functions, and normalization.',
    levels: {
      beginner: [
        { q: 'What does DBMS stand for?', a: 'Database Management System' },
        { q: 'What is SQL?', a: 'Structured Query Language' },
        { q: 'What is a primary key?', a: 'A column (or set of columns) that uniquely identifies each row in a database table.' },
        { q: 'What clause is used to filter records in a SQL query?', a: 'WHERE' },
        { q: 'How do you sort query results in ascending or descending order?', a: 'Use ORDER BY (with ASC or DESC)' },
        { q: 'What command is used to add new data to a table?', a: 'INSERT INTO' },
        { q: 'What command is used to modify existing data in a table?', a: 'UPDATE' },
        { q: 'What command is used to remove records from a table?', a: 'DELETE' },
        { q: 'What keyword returns only unique values, eliminating duplicates?', a: 'DISTINCT' },
        { q: 'What is a Foreign Key?', a: 'A column that establishes a link between data in two tables, referencing the primary key of another table.' },
        { q: 'What wildcards are used with the LIKE operator?', a: '% (any string of zero or more characters) and _ (any single character).' },
        { q: 'What SQL keyword is used to create a table?', a: 'CREATE TABLE' },
        { q: 'What constraint prevents a column from having a null value?', a: 'NOT NULL' },
        { q: 'How do you select all columns from a table named Users?', a: 'SELECT * FROM Users;' },
        { q: 'What operator checks if a value falls within a range?', a: 'BETWEEN' }
      ],
      intermediate: [
        { q: 'What does an INNER JOIN do?', a: 'Returns rows from both tables that meet the join condition (matching keys).' },
        { q: 'What does a LEFT JOIN do?', a: 'Returns all rows from the left table, and matching rows from the right table (unmatched right columns return NULL).' },
        { q: 'What clause is used to group rows that have the same values in specified columns?', a: 'GROUP BY' },
        { q: 'What is the difference between WHERE and HAVING?', a: 'WHERE filters individual rows before grouping; HAVING filters groups created by GROUP BY.' },
        { q: 'What are common aggregate functions in SQL?', a: 'COUNT(), SUM(), AVG(), MIN(), MAX()' },
        { q: 'What is a database index?', a: 'A data structure that improves the speed of data retrieval operations on a table, at the cost of additional writes and storage.' },
        { q: 'What constraint ensures all values in a column are different?', a: 'UNIQUE' },
        { q: 'What is a subquery?', a: 'A query nested inside another query (e.g. inside a WHERE or FROM clause).' },
        { q: 'What is referential integrity?', a: 'A database state where all foreign key references are valid, ensuring consistency between tables.' },
        { q: 'What is the difference between DELETE and TRUNCATE?', a: 'DELETE is a logged DML operation that deletes rows matching a filter; TRUNCATE is a DDL operation that drops all rows in a table instantly and cannot be filtered.' },
        { q: 'What clause limits the number of rows returned by a query?', a: 'LIMIT (or TOP or FETCH FIRST depending on SQL dialect).' },
        { q: 'What does a UNION operator do?', a: 'Combines the result sets of two or more SELECT queries into a single result set (removing duplicates).' },
        { q: 'What does UNION ALL do?', a: 'Combines result sets of queries including duplicate rows.' },
        { q: 'How do you change a table structure, like adding a column?', a: 'ALTER TABLE' },
        { q: 'What is a schema?', a: 'The structural definition or blueprint of a database, including tables, columns, relations, and types.' }
      ],
      advanced: [
        { q: 'What does the acronym ACID stand for in transactions?', a: 'Atomicity, Consistency, Isolation, Durability' },
        { q: 'What does Atomicity mean in database transactions?', a: 'The "all or nothing" property; all operations in a transaction succeed, or the entire transaction is rolled back.' },
        { q: 'What is database Normalization?', a: 'The process of organizing data in a database to reduce redundancy and improve data integrity (1NF, 2NF, 3NF, BCNF).' },
        { q: 'What is 1st Normal Form (1NF) rule?', a: 'All column values must be atomic (no repeating groups or lists).' },
        { q: 'What is 2nd Normal Form (2NF) rule?', a: 'Must be in 1NF, and all non-key columns must be fully functionally dependent on the primary key (no partial dependencies).' },
        { q: 'What is 3rd Normal Form (3NF) rule?', a: 'Must be in 2NF, and no non-key columns can be dependent on other non-key columns (no transitive dependencies).' },
        { q: 'What are the four database transaction isolation levels?', a: 'Read Uncommitted, Read Committed, Repeatable Read, Serializable' },
        { q: 'What is a phantom read?', a: 'A situation where a transaction reads rows, another transaction inserts new rows matching the query, and the first transaction re-reads, seeing new rows.' },
        { q: 'What is query optimization?', a: 'The process of finding the most efficient way to execute a SQL query, analyzing execution plans.' },
        { q: 'What is the difference between a view and a materialized view?', a: 'A view is a virtual table running the query on-the-fly; a materialized view computes and stores the query result physically for faster access.' },
        { q: 'What is a database trigger?', a: 'A stored program that automatically executes in response to certain events (like INSERT, UPDATE, DELETE) on a table.' },
        { q: 'What is a stored procedure?', a: 'A prepared SQL code block that you can save and reuse, allowing parameters and control flow logic.' },
        { q: 'What is the CAP theorem?', a: 'A theorem stating that a distributed database can guarantee at most two of: Consistency, Availability, and Partition Tolerance.' },
        { q: 'What is a transaction rollback?', a: 'Reverting all modifications made during the current transaction, returning the database to its pre-transaction state.' },
        { q: 'What does the COMMIT statement do?', a: 'Saves all changes made during the current transaction permanently to the database.' }
      ]
    }
  }
];

// Available badge configurations
const BADGES = [
  { id: 'first_stamp', name: 'First Stamp', desc: 'Study on any day to log your first ledger stamp.' },
  { id: 'one_week', name: 'One Week Strong', desc: 'Maintain a study streak of 7 consecutive days.' },
  { id: 'two_weeks', name: 'Two-Week Scholar', desc: 'Maintain a study streak of 14 consecutive days.' },
  { id: 'honor_roll', name: 'Honor Roll', desc: 'Level up your CS knowledge and reach Level 5.' },
  { id: 'century_club', name: 'Century Club', desc: 'Review 100 flashcards in total (known or missed).' },
  { id: 'well_rounded', name: 'Well-Rounded', desc: 'Complete at least one quiz level in all 7 default courses.' }
];

// Helper to get YYYY-MM-DD formatted string in local time
function getLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Helper to parse date parts locally
function parseDateParts(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// Function to calculate the current streak from unique study date strings
function getStreak(dates) {
  if (!dates || dates.length === 0) return 0;
  
  // Remove duplicates and sort descending
  const uniqueDates = Array.from(new Set(dates)).sort((a, b) => b.localeCompare(a));
  
  const todayStr = getLocalDateString(new Date());
  const yesterdayStr = getLocalDateString(new Date(Date.now() - 86400000));
  
  const latestDate = uniqueDates[0];
  
  // If the latest study date is older than yesterday, the streak is broken
  if (latestDate !== todayStr && latestDate !== yesterdayStr) {
    return 0;
  }
  
  let currentStreak = 1;
  for (let i = 0; i < uniqueDates.length - 1; i++) {
    const d1 = parseDateParts(uniqueDates[i]);
    const d2 = parseDateParts(uniqueDates[i+1]);
    const diffTime = Math.abs(d1 - d2);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      currentStreak++;
    } else {
      break;
    }
  }
  return currentStreak;
}

// Function to generate and shuffle multiple choice options for a card
function generateMcOptions(card, allCards) {
  // Gather other answers from the same deck
  const otherAnswers = Array.from(new Set(
    allCards.filter(c => c.a !== card.a).map(c => c.a)
  ));
  
  // Pick 3 random distractors
  const shuffledOthers = [...otherAnswers].sort(() => Math.random() - 0.5);
  const distractors = shuffledOthers.slice(0, 3);
  
  // Fill up with dummies if needed
  while (distractors.length < 3) {
    const fillers = [
      "None of the options apply.",
      "Syntax Error / Undefined behavior.",
      "Compilation fails at this line.",
      "Garbage value returned.",
      "Null reference exception."
    ];
    const unusedFiller = fillers.find(f => !distractors.includes(f) && f !== card.a);
    distractors.push(unusedFiller || "N/A");
  }
  
  // Mix correct answer with distractors and shuffle
  const options = [card.a, ...distractors].sort(() => Math.random() - 0.5);
  return options;
}

export default function App() {
  // Welcome Screen states
  const [showWelcome, setShowWelcome] = useState(true);
  const [welcomeClosing, setWelcomeClosing] = useState(false);

  // Core State variables, loaded from localStorage
  const [xp, setXp] = useState(() => Number(localStorage.getItem('sl_xp')) || 0);
  const [reviewedCount, setReviewedCount] = useState(() => Number(localStorage.getItem('sl_reviewed_count')) || 0);
  const [unlockedBadges, setUnlockedBadges] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sl_badges')) || [];
    } catch {
      return [];
    }
  });
  const [studyDates, setStudyDates] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sl_study_dates')) || [];
    } catch {
      return [];
    }
  });
  const [longestStreak, setLongestStreak] = useState(() => Number(localStorage.getItem('sl_longest_streak')) || 0);
  const [customCourses, setCustomCourses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sl_custom_courses')) || [];
    } catch {
      return [];
    }
  });
  const [completedCourseLevels, setCompletedCourseLevels] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sl_completed_levels')) || {};
    } catch {
      return {};
    }
  });

  // Navigation and active UI state
  const [activeTab, setActiveTab] = useState('gradebook'); // 'gradebook', 'calendar', 'badges', 'custom', 'backup'
  const [selectedCourse, setSelectedCourse] = useState(null); // Course object (preloaded or custom)
  const [selectedLevel, setSelectedLevel] = useState('beginner'); // 'beginner', 'intermediate', 'advanced'
  
  // Quiz flow state
  const [quizState, setQuizState] = useState(null); 
  // { cards: [], currentIndex: 0, showAnswer: false, scoreKnew: 0, scoreMissed: 0, finished: false }

  // Notifications state
  const [newBadgeNotification, setNewBadgeNotification] = useState(null);

  // Custom Course Form state
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseDesc, setNewCourseDesc] = useState('');
  const [newCourseLevel, setNewCourseLevel] = useState('beginner');
  const [newCourseCards, setNewCourseCards] = useState([{ q: '', a: '' }]);

  // Derived state values
  const currentLevel = Math.floor(xp / 100) + 1;
  const xpInCurrentLevel = xp % 100;
  const currentStreak = getStreak(studyDates);

  // Synchronize state with localStorage on changes
  useEffect(() => {
    localStorage.setItem('sl_xp', xp);
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('sl_reviewed_count', reviewedCount);
  }, [reviewedCount]);

  useEffect(() => {
    localStorage.setItem('sl_badges', JSON.stringify(unlockedBadges));
  }, [unlockedBadges]);

  useEffect(() => {
    localStorage.setItem('sl_study_dates', JSON.stringify(studyDates));
  }, [studyDates]);

  useEffect(() => {
    localStorage.setItem('sl_longest_streak', longestStreak);
  }, [longestStreak]);

  useEffect(() => {
    localStorage.setItem('sl_custom_courses', JSON.stringify(customCourses));
  }, [customCourses]);

  useEffect(() => {
    localStorage.setItem('sl_completed_levels', JSON.stringify(completedCourseLevels));
  }, [completedCourseLevels]);

  // Adjust longest streak when current streak updates
  useEffect(() => {
    if (currentStreak > longestStreak) {
      setLongestStreak(currentStreak);
    }
  }, [currentStreak, longestStreak]);

  // Auto-Badge Check Trigger
  useEffect(() => {
    const newlyUnlocked = [];
    
    // 1. First Stamp
    if (studyDates.length >= 1 && !unlockedBadges.includes('first_stamp')) {
      newlyUnlocked.push('first_stamp');
    }
    // 2. One Week Strong
    if (longestStreak >= 7 && !unlockedBadges.includes('one_week')) {
      newlyUnlocked.push('one_week');
    }
    // 3. Two Week Scholar
    if (longestStreak >= 14 && !unlockedBadges.includes('two_weeks')) {
      newlyUnlocked.push('two_weeks');
    }
    // 4. Honor Roll (Level 5)
    if (currentLevel >= 5 && !unlockedBadges.includes('honor_roll')) {
      newlyUnlocked.push('honor_roll');
    }
    // 5. Century Club (100 reviewed)
    if (reviewedCount >= 100 && !unlockedBadges.includes('century_club')) {
      newlyUnlocked.push('century_club');
    }
    // 6. Well-Rounded (Completed at least one level in all 7 default courses)
    const allDefaults = PRELOADED_COURSES.map(c => c.id);
    const hasStudiedAll = allDefaults.every(courseId => {
      return (
        completedCourseLevels[`${courseId}-beginner`] ||
        completedCourseLevels[`${courseId}-intermediate`] ||
        completedCourseLevels[`${courseId}-advanced`]
      );
    });
    if (hasStudiedAll && !unlockedBadges.includes('well_rounded')) {
      newlyUnlocked.push('well_rounded');
    }

    if (newlyUnlocked.length > 0) {
      setUnlockedBadges(prev => [...prev, ...newlyUnlocked]);
      // Show stamp notification for the last unlocked badge in the list
      const latestBadge = BADGES.find(b => b.id === newlyUnlocked[newlyUnlocked.length - 1]);
      setNewBadgeNotification(latestBadge);
      const timer = setTimeout(() => {
        setNewBadgeNotification(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [studyDates, longestStreak, currentLevel, reviewedCount, completedCourseLevels, unlockedBadges]);

  // Combine default courses and custom courses
  const allCourses = [...PRELOADED_COURSES, ...customCourses];

  // Start a Quiz for a selected course and level
  const handleStartQuiz = (course, level) => {
    let cards = [];
    if (course.levels) {
      cards = course.levels[level] || [];
    } else {
      // Custom courses might only have cards in their specified level
      cards = course.cards || [];
    }

    if (cards.length === 0) {
      alert("This course has no flashcards for this level.");
      return;
    }

    // Shuffle the cards before starting
    const shuffledCards = [...cards].sort(() => Math.random() - 0.5);

    const quizCards = shuffledCards.map(c => ({
      ...c,
      options: generateMcOptions(c, cards),
      selectedIndex: null,
      answered: false
    }));

    setQuizState({
      cards: quizCards,
      currentIndex: 0,
      showAnswer: false,
      scoreKnew: 0,
      scoreMissed: 0,
      finished: false,
      courseId: course.id,
      courseTitle: course.title,
      level: level,
      mode: 'multiple-choice'
    });
  };

  // MCQ selection handler with 1.2-second auto-advance timeout
  const handleSelectMcOption = (optionIdx) => {
    if (!quizState || quizState.finished) return;
    const currentCard = quizState.cards[quizState.currentIndex];
    if (currentCard.answered) return;

    const isCorrect = currentCard.options[optionIdx] === currentCard.a;
    const xpGained = isCorrect ? 10 : 5;
    
    setReviewedCount(prev => prev + 1);
    setXp(prev => prev + xpGained);

    // Update the card's state to mark as answered
    setQuizState(prev => {
      const updatedCards = prev.cards.map((c, i) => {
        if (i === prev.currentIndex) {
          return { ...c, answered: true, selectedIndex: optionIdx };
        }
        return c;
      });

      return {
        ...prev,
        cards: updatedCards,
        scoreKnew: isCorrect ? prev.scoreKnew + 1 : prev.scoreKnew,
        scoreMissed: !isCorrect ? prev.scoreMissed + 1 : prev.scoreMissed
      };
    });

    // Auto-advance to the next card after 1.2 seconds (1200ms)
    setTimeout(() => {
      setQuizState(prev => {
        if (!prev) return null;
        const isLastCard = prev.currentIndex === prev.cards.length - 1;

        if (isLastCard) {
          // Mark level as completed
          const completionKey = `${prev.courseId}-${prev.level}`;
          setCompletedCourseLevels(levels => ({
            ...levels,
            [completionKey]: true
          }));

          // Add to study logs (today's date)
          const todayStr = getLocalDateString(new Date());
          setStudyDates(dates => {
            if (!dates.includes(todayStr)) {
               return [...dates, todayStr];
            }
            return dates;
          });

          // Bonus XP for finishing a deck
          setXp(x => x + 50);

          return {
            ...prev,
            finished: true
          };
        } else {
          return {
            ...prev,
            currentIndex: prev.currentIndex + 1
          };
        }
      });
    }, 1200);
  };

  // Back to gradebook / close quiz
  const handleCloseQuiz = () => {
    setQuizState(null);
  };

  // Custom Course Card handlers
  const handleAddCardInput = () => {
    setNewCourseCards(prev => [...prev, { q: '', a: '' }]);
  };

  const handleRemoveCardInput = (index) => {
    setNewCourseCards(prev => prev.filter((_, i) => i !== index));
  };

  const handleCardInputChange = (index, field, value) => {
    setNewCourseCards(prev => {
      const copy = [...prev];
      copy[index][field] = value;
      return copy;
    });
  };

  const handleSubmitCustomCourse = (e) => {
    e.preventDefault();

    if (!newCourseName.trim()) {
      alert("Please provide a course name.");
      return;
    }

    const validCards = newCourseCards.filter(c => c.q.trim() && c.a.trim());
    if (validCards.length === 0) {
      alert("Please add at least one complete flashcard (question + answer).");
      return;
    }

    // Custom courses are stored in customCourses state.
    // To make them fit the multi-level layout easily, we create standard level structure.
    // We place the cards into the selected level, and leave the others empty.
    const customCourseId = `custom-${Date.now()}`;
    const newCourseObj = {
      id: customCourseId,
      title: newCourseName,
      description: newCourseDesc || 'Custom study course created by the user.',
      isCustom: true,
      levels: {
        beginner: newCourseLevel === 'beginner' ? validCards : [],
        intermediate: newCourseLevel === 'intermediate' ? validCards : [],
        advanced: newCourseLevel === 'advanced' ? validCards : []
      }
    };

    setCustomCourses(prev => [...prev, newCourseObj]);
    alert(`Successfully added course: ${newCourseName}`);
    
    // Reset Form
    setNewCourseName('');
    setNewCourseDesc('');
    setNewCourseLevel('beginner');
    setNewCourseCards([{ q: '', a: '' }]);
    setActiveTab('gradebook');
  };

  // Export Progress / Backup
  const handleExportData = () => {
    const backupData = {
      xp,
      reviewedCount,
      unlockedBadges,
      studyDates,
      longestStreak,
      customCourses,
      completedCourseLevels
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `streak_ledger_backup_${getLocalDateString(new Date())}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import Progress / Restore
  const handleImportData = (e) => {
    const fileReader = new FileReader();
    const file = e.target.files[0];
    if (!file) return;

    fileReader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        
        if (parsed.xp !== undefined) setXp(parsed.xp);
        if (parsed.reviewedCount !== undefined) setReviewedCount(parsed.reviewedCount);
        if (parsed.unlockedBadges !== undefined) setUnlockedBadges(parsed.unlockedBadges);
        if (parsed.studyDates !== undefined) setStudyDates(parsed.studyDates);
        if (parsed.longestStreak !== undefined) setLongestStreak(parsed.longestStreak);
        if (parsed.customCourses !== undefined) setCustomCourses(parsed.customCourses);
        if (parsed.completedCourseLevels !== undefined) setCompletedCourseLevels(parsed.completedCourseLevels);

        alert("Data successfully restored from backup!");
        setActiveTab('gradebook');
      } catch (err) {
        alert("Error parsing backup file. Please ensure it is a valid Streak Ledger JSON file.");
      }
    };
    fileReader.readAsText(file);
  };

  return (
    <>
      {showWelcome && (
        <div className={`welcome-overlay ${welcomeClosing ? 'closing' : ''}`}>
          {/* Fire Rain Background Particles */}
          <div className="fire-rain-container">
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i} className={`flame-particle fp-${i}`}>🔥</span>
            ))}
          </div>
          
          <div className="welcome-content-container" style={{ padding: '60px 40px' }}>
            <h1 className="welcome-app-name-large">STREAK LEDGER</h1>
            
            <button 
              className="decrypt-btn enter-btn"
              onClick={() => {
                setWelcomeClosing(true);
                setTimeout(() => {
                  setShowWelcome(false);
                }, 600);
              }}
            >
              ENTER WORKSPACE
            </button>
          </div>
        </div>
      )}

      <div className="ledger-container">

      {/* Retro Gradebook Header */}
      <header className="ledger-header">
        <div className="ledger-title-group">
          <h1 className="ledger-title">Streak Ledger</h1>
          <span className="ledger-subtitle">COMPUTER SCIENCE GRADEBOOK & HABIT LOG</span>
        </div>

        <div className="header-stats">
          {/* Streak Indicator */}
          <div className="stat-card-retro">
            <span className="stat-label-retro">CONSECUTIVE STREAK</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
              <div className="ink-stamp" style={{ transform: 'rotate(-2deg)' }}>
                {currentStreak} DAYS
              </div>
            </div>
          </div>

          {/* Level Progress */}
          <div className="level-ruler-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <span className="stat-label-retro">KNOWLEDGE LEVEL</span>
              <span className="stat-value-retro" style={{ fontSize: '1.1rem' }}>LVL {currentLevel}</span>
            </div>
            <div className="ruler-progress-outer" title={`${xpInCurrentLevel} / 100 XP to next level`}>
              <div className="ruler-progress-inner" style={{ width: `${xpInCurrentLevel}%` }}></div>
            </div>
            <div className="ruler-ticks"></div>
          </div>
        </div>
      </header>

      {/* Navigation tabs */}
      <nav className="ledger-tabs">
        <button 
          className={`ledger-tab-btn ${activeTab === 'gradebook' ? 'active' : ''}`}
          onClick={() => { setActiveTab('gradebook'); setSelectedCourse(null); }}
        >
          🗂️ GRADEBOOK
        </button>
        <button 
          className={`ledger-tab-btn ${activeTab === 'calendar' ? 'active' : ''}`}
          onClick={() => setActiveTab('calendar')}
        >
          📅 DUE-DATE LEDGER
        </button>
        <button 
          className={`ledger-tab-btn ${activeTab === 'badges' ? 'active' : ''}`}
          onClick={() => setActiveTab('badges')}
        >
          🏅 BADGE SHELF
        </button>
        <button 
          className={`ledger-tab-btn ${activeTab === 'custom' ? 'active' : ''}`}
          onClick={() => setActiveTab('custom')}
        >
          ✏️ CREATE COURSE
        </button>
        <button 
          className={`ledger-tab-btn ${activeTab === 'backup' ? 'active' : ''}`}
          onClick={() => setActiveTab('backup')}
        >
          💾 BACKUP DATA
        </button>
      </nav>

      {/* Main ledger grid */}
      <div className="ledger-workspace">
        {/* Left Column / Main Space */}
        <main className="workspace-main">
          {/* Active Quiz Overlay */}
          {quizState ? (
            <div className="quiz-workspace">
              <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button className="back-btn-gradebook" onClick={handleCloseQuiz}>
                  ← CANCEL QUIZ
                </button>
                <div className="ink-stamp stamp-success" style={{ textTransform: 'uppercase', fontSize: '0.8rem' }}>
                  STUDYING: {quizState.level}
                </div>
              </div>

              <h2 style={{ fontSize: '1.4rem', textAlign: 'center', marginBottom: '5px' }}>
                {quizState.courseTitle}
              </h2>

              {/* Progress */}
              <div className="quiz-progress-bar-container">
                <div className="quiz-progress-meta">
                  <span>Card {quizState.currentIndex + 1} of {quizState.cards.length}</span>
                  <span>Accuracy: {quizState.scoreKnew} Knew / {quizState.scoreMissed} Missed</span>
                </div>
                <div className="quiz-bar-outer">
                  <div 
                    className="quiz-bar-inner" 
                    style={{ width: `${((quizState.currentIndex + 1) / quizState.cards.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {!quizState.finished ? (
                (() => {
                  const currentCard = quizState.cards[quizState.currentIndex];
                  const isMcMode = quizState.mode === 'multiple-choice';

                  return (
                    <>
                      {/* Flat Question Index Card */}
                      <div className="flashcard-container" style={{ cursor: 'default' }}>
                        <div className="flashcard">
                          <div className="flashcard-side flashcard-front">
                            <div className="card-metadata">
                              <span>QUESTION CARD</span>
                              <span>#{quizState.currentIndex + 1}</span>
                            </div>
                            <div className="card-body">
                              {currentCard.q}
                            </div>
                            
                            {/* MCQ Stamp Overlay */}
                            {currentCard.answered && (
                              currentCard.options[currentCard.selectedIndex] === currentCard.a ? (
                                <div className="card-stamp-overlay stamp-approved">APPROVED</div>
                              ) : (
                                <div className="card-stamp-overlay stamp-denied">DENIED</div>
                              )
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Multiple Choice Options */}
                      <div className="mc-options-grid">
                        {currentCard.options.map((option, idx) => {
                          let btnClass = 'mc-option-btn';
                          if (currentCard.answered) {
                            if (option === currentCard.a) {
                              btnClass += ' correct';
                            } else if (idx === currentCard.selectedIndex) {
                              btnClass += ' incorrect';
                            }
                          }
                          return (
                            <button
                              key={idx}
                              className={btnClass}
                              onClick={() => handleSelectMcOption(idx)}
                              disabled={currentCard.answered}
                            >
                              <span className="ink-stamp" style={{ borderStyle: 'solid', borderWidth: '1px', borderRadius: '50%', width: '22px', height: '22px', padding: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transform: 'none', fontSize: '0.75rem', color: 'inherit', borderColor: 'inherit' }}>
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <span>{option}</span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  );
                })()
              ) : (
                /* Completed Decks Screen */
                <div className="quiz-completion-card">
                  {/* Celebration Sparkles Rain */}
                  <div className="celebration-particles">
                    {Array.from({ length: 15 }).map((_, i) => (
                      <span key={i} className={`particle p-${i}`}>✨</span>
                    ))}
                  </div>

                  <div className="ink-stamp stamp-large">
                    PASSED
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginTop: '10px' }}>SESSION COMPLETED!</h3>
                  <p style={{ fontStyle: 'italic', fontSize: '0.9rem' }}>
                    This level has been stamped. Keep reviewing to maintain your streak!
                  </p>

                  <div className="meta-stats-row">
                    <div className="meta-stat-item">
                      <span className="meta-stat-val">+{quizState.cards.length * 10} XP</span>
                      <span className="meta-stat-lbl">BASE XP</span>
                    </div>
                    <div className="meta-stat-item">
                      <span className="meta-stat-val">+50 XP</span>
                      <span className="meta-stat-lbl">DECK BONUS</span>
                    </div>
                    <div className="meta-stat-item">
                      <span className="meta-stat-val">+{quizState.scoreKnew * 10 + quizState.scoreMissed * 5 + 50} XP</span>
                      <span className="meta-stat-lbl">TOTAL EARNED</span>
                    </div>
                  </div>

                  <button className="start-quiz-btn" style={{ width: '100%' }} onClick={handleCloseQuiz}>
                    RETURN TO GRADEBOOK
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Standard tab displays */
            <div>
              {activeTab === 'gradebook' && (
                <div>
                  {!selectedCourse ? (
                    <div>
                      <h2 style={{ marginBottom: '20px', fontSize: '1.4rem' }}>SELECT A COURSE TO STUDY</h2>
                      <div className="courses-grid">
                        {allCourses.map((course) => {
                          // Check if any level is completed
                          const begComp = completedCourseLevels[`${course.id}-beginner`];
                          const intComp = completedCourseLevels[`${course.id}-intermediate`];
                          const advComp = completedCourseLevels[`${course.id}-advanced`];

                          return (
                            <div 
                              key={course.id} 
                              className="course-ledger-row"
                              onClick={() => setSelectedCourse(course)}
                            >
                              <div className="course-card-header">
                                <h3 className="course-title">{course.title}</h3>
                                {course.isCustom && (
                                  <div className="ink-stamp stamp-success" style={{ fontSize: '0.6rem', padding: '2px 6px' }}>
                                    CUSTOM
                                  </div>
                                )}
                              </div>
                              <p className="course-desc">{course.description}</p>
                              
                              <div className="course-level-stats">
                                <span>Beg: {begComp ? '✅' : '⭕'}</span>
                                <span>Int: {intComp ? '✅' : '⭕'}</span>
                                <span>Adv: {advComp ? '✅' : '⭕'}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    /* Detailed course view with levels */
                    <div className="level-tabs-container">
                      <button className="back-btn-gradebook" onClick={() => setSelectedCourse(null)}>
                        ← BACK TO GRADEBOOK
                      </button>

                      <div className="course-detail-card">
                        <div className="course-detail-header">
                          <h3 className="course-detail-title">{selectedCourse.title}</h3>
                          {selectedCourse.isCustom && <span className="ink-stamp stamp-success" style={{ fontSize: '0.7rem' }}>CUSTOM</span>}
                        </div>

                        {/* Level Tab Switcher */}
                        <div className="level-navigation-tabs">
                          <button 
                            className={`level-nav-btn ${selectedLevel === 'beginner' ? 'active' : ''}`}
                            onClick={() => setSelectedLevel('beginner')}
                          >
                            BEGINNER
                          </button>
                          <button 
                            className={`level-nav-btn ${selectedLevel === 'intermediate' ? 'active' : ''}`}
                            onClick={() => setSelectedLevel('intermediate')}
                          >
                            INTERMEDIATE
                          </button>
                          <button 
                            className={`level-nav-btn ${selectedLevel === 'advanced' ? 'active' : ''}`}
                            onClick={() => setSelectedLevel('advanced')}
                          >
                            ADVANCED
                          </button>
                        </div>

                        <div className="level-content-body">
                          {/* Determine if selected level has cards */}
                          {(() => {
                            const levelCards = selectedCourse.levels ? selectedCourse.levels[selectedLevel] : [];
                            const isCompleted = completedCourseLevels[`${selectedCourse.id}-${selectedLevel}`];

                            return (
                              <div>
                                <div className="level-summary-row">
                                  <div className="level-stats-info">
                                    <div style={{ marginBottom: '4px' }}>
                                      <strong>Cards in deck:</strong> {levelCards.length}
                                    </div>
                                    <div>
                                      <strong>Completion Status:</strong> {isCompleted ? (
                                        <span style={{ color: 'var(--success-accent)', fontWeight: 'bold' }}>STAMPED (PASSED)</span>
                                      ) : (
                                        <span>UNFINISHED</span>
                                      )}
                                    </div>
                                  </div>

                                  {isCompleted && (
                                    <div className="ink-stamp" style={{ transform: 'rotate(-8deg)' }}>
                                      APPROVED
                                    </div>
                                  )}
                                </div>

                                {levelCards.length > 0 ? (
                                  <button 
                                    className="start-quiz-btn"
                                    onClick={() => handleStartQuiz(selectedCourse, selectedLevel)}
                                  >
                                    {isCompleted ? 'REVIEW DECK AGAIN' : 'START REVIEWS'}
                                  </button>
                                ) : (
                                  <p style={{ fontStyle: 'italic', opacity: 0.7 }}>
                                    This custom course has no flashcards loaded in the {selectedLevel} tier. 
                                    (Custom courses only populate the tier chosen during creation).
                                  </p>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'calendar' && (
                <div className="library-card-ledger">
                  <div className="library-card-header">
                    <div>
                      <h2 className="library-card-title">Library Study Ledger</h2>
                      <p className="library-card-desc">Every study session stamps a due date on this card.</p>
                    </div>
                    <div className="ink-stamp" style={{ transform: 'rotate(2deg)' }}>
                      STREAK: {currentStreak}
                    </div>
                  </div>

                  <div className="library-ledger-grid">
                    {/* Render the last 16 days (to keep ledger visual compact and clean) */}
                    {Array.from({ length: 16 }).map((_, index) => {
                      // Calculate dates backwards: index = 0 is 15 days ago, index = 15 is today
                      const dayOffset = 15 - index;
                      const dateObj = new Date(Date.now() - dayOffset * 86400000);
                      const dateStr = getLocalDateString(dateObj);
                      const isStamped = studyDates.includes(dateStr);

                      // Display short date format (e.g. OCT 15)
                      const displayDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: '2-digit' }).toUpperCase();
                      const displayYear = dateObj.getFullYear();

                      // Generate a fixed pseudo-random angle rotation for the stamp so it stays consistent
                      const rotationSeed = (dateObj.getDate() * 7) % 15 - 7; // yields -7 to +7 deg

                      return (
                        <div key={dateStr} className={`due-stamp-slot ${isStamped ? 'active-stamp' : ''}`}>
                          <span>{displayDate}, {displayYear}</span>
                          {isStamped && (
                            <div 
                              className="date-stamp-ink" 
                              style={{ transform: `rotate(${rotationSeed}deg)` }}
                            >
                              STUDIED
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'badges' && (
                <div className="creator-container">
                  <h2 className="badge-shelf-title">LEDGER HONOR BAR</h2>
                  <div className="badge-grid">
                    {BADGES.map((badge) => {
                      const isUnlocked = unlockedBadges.includes(badge.id);
                      return (
                        <div 
                          key={badge.id} 
                          className={`badge-box-retro ${isUnlocked ? 'unlocked' : 'locked'}`}
                        >
                          <div className="badge-stamp-icon">
                            {isUnlocked ? '★' : '🔒'}
                          </div>
                          <div className="badge-meta">
                            <span className="badge-name">{badge.name}</span>
                            <span className="badge-desc">{badge.desc}</span>
                          </div>
                          {isUnlocked && (
                            <div className="ink-stamp stamp-success" style={{ position: 'absolute', right: '15px', fontSize: '0.65rem', transform: 'rotate(5deg)' }}>
                              UNLOCKED
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'custom' && (
                <div className="creator-container">
                  <h2 style={{ fontSize: '1.4rem' }}>CREATE A NEW FLASHCARD COURSE</h2>
                  
                  <form onSubmit={handleSubmitCustomCourse} className="creator-form-card">
                    <div className="form-group-ledger">
                      <label className="form-label-ledger">Course Title</label>
                      <input 
                        type="text" 
                        className="form-input-ledger" 
                        value={newCourseName}
                        onChange={(e) => setNewCourseName(e.target.value)}
                        placeholder="e.g. System Design Basics" 
                        required
                      />
                    </div>

                    <div className="form-group-ledger">
                      <label className="form-label-ledger">Course Description</label>
                      <input 
                        type="text" 
                        className="form-input-ledger" 
                        value={newCourseDesc}
                        onChange={(e) => setNewCourseDesc(e.target.value)}
                        placeholder="e.g. Core architectural patterns, microservices, and databases."
                      />
                    </div>

                    <div className="form-group-ledger">
                      <label className="form-label-ledger">Target Level Tier</label>
                      <select 
                        className="form-select-ledger"
                        value={newCourseLevel}
                        onChange={(e) => setNewCourseLevel(e.target.value)}
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>

                    <div style={{ marginTop: '25px' }}>
                      <h4 className="form-label-ledger">Flashcards (Question & Answer list)</h4>
                      
                      <div className="card-inputs-list">
                        {newCourseCards.map((card, idx) => (
                          <div key={idx} className="card-input-row-ledger">
                            <div className="form-group-ledger" style={{ marginBottom: 0 }}>
                              <input 
                                type="text"
                                className="form-input-ledger"
                                value={card.q}
                                onChange={(e) => handleCardInputChange(idx, 'q', e.target.value)}
                                placeholder={`Question #${idx + 1}`}
                                required
                              />
                            </div>
                            <div className="form-group-ledger" style={{ marginBottom: 0 }}>
                              <input 
                                type="text"
                                className="form-input-ledger"
                                value={card.a}
                                onChange={(e) => handleCardInputChange(idx, 'a', e.target.value)}
                                placeholder={`Answer #${idx + 1}`}
                                required
                              />
                            </div>
                            {newCourseCards.length > 1 && (
                              <button 
                                type="button" 
                                className="remove-card-btn-ledger"
                                onClick={() => handleRemoveCardInput(idx)}
                              >
                                REMOVE
                              </button>
                            )}
                          </div>
                        ))}
                      </div>

                      <button 
                        type="button" 
                        className="add-card-btn-ledger"
                        onClick={handleAddCardInput}
                      >
                        ➕ ADD ANOTHER CARD
                      </button>
                    </div>

                    <button type="submit" className="submit-course-btn">
                      REGISTER COURSE IN LEDGER
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'backup' && (
                <div className="creator-container">
                  <h2 style={{ fontSize: '1.4rem' }}>BACKUP & RESTORE DATA</h2>
                  
                  <div className="creator-form-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <p style={{ fontStyle: 'italic', fontSize: '0.9rem' }}>
                      Since Streak Ledger runs entirely in your local browser storage, resetting your browser data or 
                      using a different computer will clear your stats. Use these options to backup or restore your progress.
                    </p>

                    <div className="utility-drawer-card">
                      <h4 className="form-label-ledger">EXPORT DATA</h4>
                      <p style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: '8px' }}>
                        Download your current XP, streak history, badges, and custom courses as a JSON backup.
                      </p>
                      <button className="utility-btn-retro" onClick={handleExportData}>
                        DOWNLOAD BACKUP FILE
                      </button>
                    </div>

                    <div className="utility-drawer-card">
                      <h4 className="form-label-ledger">RESTORE DATA</h4>
                      <p style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: '8px' }}>
                        Load a previously exported backup file to overwrite your current browser stats.
                      </p>
                      <input 
                        type="file" 
                        accept=".json"
                        onChange={handleImportData}
                        style={{ display: 'none' }}
                        id="import-file-selector"
                      />
                      <button 
                        className="utility-btn-retro"
                        onClick={() => document.getElementById('import-file-selector').click()}
                      >
                        UPLOAD BACKUP FILE
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>

        {/* Right Column / Sidebar Info */}
        <aside className="workspace-sidebar">
          {/* Quick Ledger Overview Card */}
          <div className="index-card-ruled">
            <h3 style={{ textTransform: 'uppercase', marginBottom: '8px', fontSize: '1.05rem' }}>LEADER RECORD</h3>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', lineHeight: '28px' }}>
              <div><strong>REVIEWS RUN:</strong> {reviewedCount} cards</div>
              <div><strong>MAX STREAK:</strong> {longestStreak} days</div>
              <div><strong>LEVEL MILESTONE:</strong> Level {currentLevel}</div>
              <div><strong>STAMPS EARNED:</strong> {studyDates.length} days</div>
              <div><strong>BADGES EARNED:</strong> {unlockedBadges.length} / {BADGES.length}</div>
            </div>
          </div>

          {/* Quick Badge List */}
          <div>
            <h3 style={{ textTransform: 'uppercase', fontSize: '1.05rem', marginBottom: '10px' }}>RECENT BADGES</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {BADGES.slice(0, 3).map((badge) => {
                const isUnlocked = unlockedBadges.includes(badge.id);
                return (
                  <div 
                    key={badge.id}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '10px',
                      opacity: isUnlocked ? 1 : 0.4 
                    }}
                  >
                    <div 
                      style={{ 
                        border: '1.5px dashed var(--stamp-accent)',
                        borderRadius: '50%',
                        width: '28px',
                        height: '28px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        fontSize: '0.8rem',
                        color: 'var(--stamp-accent)',
                        flexShrink: 0
                      }}
                    >
                      {isUnlocked ? '★' : '🔒'}
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: isUnlocked ? 'bold' : 'normal' }}>
                      {badge.name}
                    </span>
                  </div>
                );
              })}
              {unlockedBadges.length > 3 && (
                <span 
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', cursor: 'pointer', textDecoration: 'underline' }}
                  onClick={() => setActiveTab('badges')}
                >
                  +{unlockedBadges.length - 3} more on Badge Shelf
                </span>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Decorative metal rivets / footer element */}
      <footer className="ledger-footer">
        STREAK LEDGER v1.0.0 • ALL DATA PERSISTED CLIENT-SIDE VIA LOCALSTORAGE
      </footer>

      {/* Retro Ink-Stamp Badge Unlock Toast Notification */}
      {newBadgeNotification && (
        <div className="stamp-notification">
          <div className="notification-stamp-label">BADGE UNLOCKED</div>
          <div className="notification-body">
            You have earned the <strong>{newBadgeNotification.name}</strong> stamp badge!
          </div>
        </div>
      )}
    </div>
    </>
  );
}
