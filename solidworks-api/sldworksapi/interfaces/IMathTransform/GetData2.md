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
void GetData2(out System.Object XAxisObjOut, out System.Object YAxisObjOut, out System.Object ZAxisObjOut, out System.Object TransformObjOut, out System.Double ScaleOut)
```

## Parameters

- `XAxisObjOut` (System.Object): Rotation about the x axis
- `YAxisObjOut` (System.Object): Rotation about the y axis
- `ZAxisObjOut` (System.Object): Rotation about the z axis
- `TransformObjOut` (System.Object): Transformation vector
- `ScaleOut` (System.Double): Scale

## Return Value

The previous version of this method, IMathTransform::GetData, returned inversed x, y, z axes. This version of this method returns the actual x, y, z axes.

## Availability

SOLIDWORKS 2005 SP2 and later

## See Also

- `IMathTransform.IGetData2`
- `IMathTransform.ISetData`
- `IMathTransform.SetData`
