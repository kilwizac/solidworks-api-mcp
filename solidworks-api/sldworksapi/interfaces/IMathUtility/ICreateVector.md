---
type: method
interface: IMathUtility
member: ICreateVector
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathUtility.ICreateVector

Creates a math vector.

## Signature

```csharp
MathVector ICreateVector(ref System.Double ArrayDataIn)
```

## Parameters

- `ArrayDataIn` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of doubles representing the x,y,z components of the vector

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

Newly created math vector or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathUtility.CreateVector`
