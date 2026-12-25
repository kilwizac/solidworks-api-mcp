---
type: pattern
title: Passing SafeArrays in C++
categories: [documents]
---

# Passing SafeArrays in C++

Be careful when managing SafeArray memory. If you receive a SafeArray from SOLIDWORKS, you are responsible for destroying it. Also, if you pass a SafeArray to SOLIDWORKS, then SOLIDWORKS does not destroy the SafeArray. You are responsible for destroying the SafeArray.

See:
- Return Values for information and examples of handling SafeArray and Variant return values.
- STL Container Classes and Smart Pointers for information about using smart pointers with container classes.
- ISafeArrayUtility Interface Overview for an overview of this interface.

## See Also

- Return Values
- STL Container Classes and Smart Pointers
- ISafeArrayUtility Interface Overview
