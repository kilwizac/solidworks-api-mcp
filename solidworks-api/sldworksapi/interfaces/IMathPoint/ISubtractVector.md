---
type: method
interface: IMathPoint
member: ISubtractVector
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathPoint.ISubtractVector

Gets a math point that describes the difference between a math vector's magnitude from the calling math point

## Signature

```csharp
MathPoint ISubtractVector(MathVector VectorObjIn)
```

## Parameters

- `VectorObjIn` (MathVector): Math vector by which to subtract this math point

## Return Value

Newly created math point or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathPoint.SubtractVector`
