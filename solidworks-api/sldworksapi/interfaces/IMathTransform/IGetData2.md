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
void IGetData2(out MathVector XAxisObjOut, out MathVector YAxisObjOut, out MathVector ZAxisObjOut, out MathVector TransformObjOut, out System.Double ScaleOut)
```

## Parameters

- `XAxisObjOut` (MathVector): Rotation about the x axis
- `YAxisObjOut` (MathVector): Rotation about the y axis
- `ZAxisObjOut` (MathVector): Rotation about the z axis
- `TransformObjOut` (MathVector): Transformation vector
- `ScaleOut` (System.Double): Scale

## Return Value

The previous version of this method, IMathTransform::IGetData, returned inversed x, y, z axes. This version of this method returns the actual x, y, z axes.

## Availability

SOLIDWORKS 2005 SP2 and later

## See Also

- `IMathTransform.GetData2`
- `IMathTransform.ISetData`
- `IMathTransform.SetData`
