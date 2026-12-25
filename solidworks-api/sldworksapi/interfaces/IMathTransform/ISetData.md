---
type: method
interface: IMathTransform
member: ISetData
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathTransform.ISetData

Sets the math vectors and data that describe the transformation matrix.

## Signature

```csharp
void ISetData(MathVector XAxisObjIn, MathVector YAxisObjIn, MathVector ZAxisObjIn, MathVector TransformObjIn, System.Double ScaleValIn)
```

## Parameters

- `XAxisObjIn` (MathVector): X rotation math vector object of the transform
- `YAxisObjIn` (MathVector): Y rotation math vector object of the transform
- `ZAxisObjIn` (MathVector): Z rotation math vector object of the transform
- `TransformObjIn` (MathVector): Translation math vector object of the transform
- `ScaleValIn` (System.Double): Scale component of the transform

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathTransform.SetData`
- `IMathTransform.GetData2`
- `IMathTransform.IGetData2`
