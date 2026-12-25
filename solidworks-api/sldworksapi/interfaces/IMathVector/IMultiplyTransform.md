---
type: method
interface: IMathVector
member: IMultiplyTransform
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathVector.IMultiplyTransform

Multiplies this math vector by the specified math transform.

## Signature

```csharp
MathVector IMultiplyTransform(MathTransform TransformObjIn)
```

## Parameters

- `TransformObjIn` (MathTransform): Math transform by which to multiply the math vector

## Return Value

Newly created math vector or NULL if the operation fails

## Remarks

The matrix is rotated and then scaled. It is not transformed because the math vector is assumed to be positionless.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathVector.MultiplyTransform`
