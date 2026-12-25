---
type: method
interface: IMathVector
member: IAdd
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathVector.IAdd

Adds this math vector with the specified math vector.

## Signature

```csharp
MathVector IAdd(MathVector VectorObjIn)
```

## Parameters

- `VectorObjIn` (MathVector): Math vector object to add to this math vector

## Return Value

Newly created math vector object or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathVector.Add`
- `IMathVector.ISubtract`
- `IMathVector.Subtract`
