---
type: method
interface: IMathPoint
member: IAddVector
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathPoint.IAddVector

Translates a math point by a math vector to create a new math point.

## Signature

```csharp
MathPoint IAddVector(MathVector VectorObjIn)
```

## Parameters

- `VectorObjIn` (MathVector): Math vector by which to translate this math point

## Return Value

Newly created translated math point or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathPoint.AddVector`
- `IMathPoint.SubtractVector`
- `IMathPoint.ISubtractVector`
