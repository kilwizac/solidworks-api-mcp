---
type: method
interface: IMathUtility
member: ComposeTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IMathUtility.ComposeTransform

Creates a new transform matrix.

## Signature

```csharp
MathTransform ComposeTransform(MathVector XVec, MathVector YVec, MathVector ZVec, MathVector TransVec, System.Double Scale)
```

## Parameters

- `XVec` (MathVector): X-axis of the transform origin
- `YVec` (MathVector): Y-axis of the transform origin
- `ZVec` (MathVector): Z-axis of the transform origin
- `TransVec` (MathVector): Translation of the origin in space
- `Scale` (System.Double): Scale factor (typically 1; must be > 0)

## Return Value

New transform

## Remarks

XVec, YVec and ZVec are expected to be mutually orthogonal. These three vectors can be non-unit vectors and are unitized during the construction of the IMathTransform.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IMathUtility.CreateTransform`
- `IMathUtility.CreateTransformRotateAxis`
- `IMathUtility.ICreateTransform`
- `IMathUtility.ICreateTransformRotateAxis`
