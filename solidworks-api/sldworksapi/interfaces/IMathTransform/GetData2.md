---
type: method
interface: IMathTransform
member: GetData2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP2
categories: [documents]
---

# IMathTransform.GetData2

Gets the math vectors and data that describe the transformation matrix.

## Signature

```csharp
void GetData2(ref System.Object XAxisObjOut, ref System.Object YAxisObjOut, ref System.Object ZAxisObjOut, ref System.Object TransformObjOut, ref System.Double ScaleOut)
```

The help page gives `ScaleOut`, `TransformObjOut`, `XAxisObjOut`, `YAxisObjOut` and `ZAxisObjOut` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `XAxisObjOut` (System.Object): Rotation about the x axis
- `YAxisObjOut` (System.Object): Rotation about the y axis
- `ZAxisObjOut` (System.Object): Rotation about the z axis
- `TransformObjOut` (System.Object): Transformation vector
- `ScaleOut` (System.Double): Scale

## Return Value

The previous version of this method, IMathTransform::GetData, returned inversed x, y, z axes. This version of this method returns the actual x, y, z axes.

## Availability

SOLIDWORKS 2005 SP2, Revision Number 13.2

## See Also

- `IMathTransform.IGetData2`
- `IMathTransform.ISetData`
- `IMathTransform.SetData`
