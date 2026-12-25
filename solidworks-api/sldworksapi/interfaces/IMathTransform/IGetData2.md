---
type: method
interface: IMathTransform
member: IGetData2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP2
categories: [documents]
---

# IMathTransform.IGetData2

Gets the math vectors and data that describe the transformation matrix.

## Signature

```csharp
void IGetData2(ref MathVector XAxisObjOut, ref MathVector YAxisObjOut, ref MathVector ZAxisObjOut, ref MathVector TransformObjOut, ref System.Double ScaleOut)
```

The help page gives `ScaleOut`, `TransformObjOut`, `XAxisObjOut`, `YAxisObjOut` and `ZAxisObjOut` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `XAxisObjOut` (MathVector): Rotation about the x axis
- `YAxisObjOut` (MathVector): Rotation about the y axis
- `ZAxisObjOut` (MathVector): Rotation about the z axis
- `TransformObjOut` (MathVector): Transformation vector
- `ScaleOut` (System.Double): Scale

## Return Value

The previous version of this method, IMathTransform::IGetData, returned inversed x, y, z axes. This version of this method returns the actual x, y, z axes.

## Availability

SOLIDWORKS 2005 SP2, Revision 13.2

## See Also

- `IMathTransform.GetData2`
- `IMathTransform.ISetData`
- `IMathTransform.SetData`
