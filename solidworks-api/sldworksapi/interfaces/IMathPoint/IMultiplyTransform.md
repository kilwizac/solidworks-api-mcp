---
type: method
interface: IMathPoint
member: IMultiplyTransform
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathPoint.IMultiplyTransform

Multiplies a math point with a math transform; the point is rotated, scaled, and then translated.

## Signature

```csharp
MathPoint IMultiplyTransform(MathTransform TransformObjIn)
```

## Parameters

- `TransformObjIn` (MathTransform): Math transform by which to multiply this math point

## Return Value

Newly created translated math point or null if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathPoint.MultiplyTransform`
