---
type: method
interface: IMathVector
member: Subtract
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathVector.Subtract

Subtracts the specified math vector's magnitude from this math vector and returns a new math vector.

## Signature

```csharp
System.Object Subtract(System.Object VectorObjIn)
```

## Parameters

- `VectorObjIn` (System.Object): Math vector to subtract from this math vector

## Return Value

Newly created math vector or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathVector.ISubtract`
- `IMathVector.Add`
- `IMathVector.IAdd`
