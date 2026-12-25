---
type: method
interface: IMathTransform
member: SetData
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathTransform.SetData

Sets the math vectors and data that describe the transformation matrix.

## Signature

```csharp
void SetData(System.Object XAxisObjIn, System.Object YAxisObjIn, System.Object ZAxisObjIn, System.Object TransformObjIn, System.Double ScaleValIn)
```

## Parameters

- `XAxisObjIn` (System.Object): X rotation math vector object of the transform
- `YAxisObjIn` (System.Object): Y rotation math vector object of the transform
- `ZAxisObjIn` (System.Object): Z rotation math vector object of the transform
- `TransformObjIn` (System.Object): Translation math vector object of the transform
- `ScaleValIn` (System.Double): Scale component of the transform

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathTransform.ISetData`
- `IMathTransform.GetData2`
- `IMathTransform.IGetData2`
