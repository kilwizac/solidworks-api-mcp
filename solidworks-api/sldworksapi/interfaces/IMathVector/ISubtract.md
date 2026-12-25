---
type: method
interface: IMathVector
member: ISubtract
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathVector.ISubtract

Subtracts the specified math vector's magnitude from this math vector and returns a new math vector.

## Signature

```csharp
MathVector ISubtract(MathVector VectorObjIn)
```

## Parameters

- `VectorObjIn` (MathVector): Math vector to subtract from this math vector

## Return Value

Newly created math vector or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathVector.Subtract`
- `IMathVector.Add`
- `IMathVector.IAdd`
