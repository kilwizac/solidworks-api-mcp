---
type: method
interface: IMathUtility
member: ICreateTransformRotateAxis
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathUtility.ICreateTransformRotateAxis

Creates a new math transform matrix that represents the rotation by an angle about a vector positioned at a point.

## Signature

```csharp
MathTransform ICreateTransformRotateAxis(MathPoint PointObjIn, MathVector VectorObjIn, System.Double Angle)
```

## Parameters

- `PointObjIn` (MathPoint): Center point of the axis of the transform
- `VectorObjIn` (MathVector): Axis vector of the transform
- `Angle` (System.Double): Angle of rotation about the X axis vector

## Return Value

Newly created math transform or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathUtility.CreateTransformRotateAxis`
- `IMathUtility.ComposeTransform`
- `IMathUtility.CreateTransform`
- `IMathUtility.ICreateTransform`
