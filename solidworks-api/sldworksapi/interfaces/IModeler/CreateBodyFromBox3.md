---
type: method
interface: IModeler
member: CreateBodyFromBox3
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, geometry]
---

# IModeler.CreateBodyFromBox3

Creates a temporary body from the specified box dimensions.

## Signature

```csharp
Body2 CreateBodyFromBox3(System.Object BoxDimArray)
```

## Parameters

- `BoxDimArray` (System.Object): Array of 9 doubles (see Remarks)

## Return Value

Body

## Remarks

The input parameter is the following array of doubles:

[ boxFaceCenter[3], boxAxis[3], boxWidth, boxLength, boxHeight ]

where:

| boxFaceCenter[3] | XYZ location that represents the center of one of the box faces. |
|---|---|
| boxAxis[3] | XYZ direction. The box will be extruded along this vector from the boxFaceCenter location, a distance of boxHeight. |
| boxWidth | Box width. If boxAxis is parallel to the Z axis (0,0,1), then this value represents the dimension that is parallel to the X-axis; the new body is rotated to the input boxAxis direction and translates it to the boxFaceCenter. |
| boxLength | Box length. If boxAxis is parallel to the Z axis (0,0,1), then this value represents the dimension that is parallel to the Y axis; the new body is rotated to the input boxAxis direction and translates it to the boxFaceCenter. |
| boxHeight | Height to extrude along the boxAxis direction. If boxHeight is 0, a sheet body and whose normal is defined by boxAxis. |

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Multibody Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multibody_Macro_Feature_Example_VB.htm)
- [Create Multibody Macro Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multibody_Macro_Feature_Example_VBNET.htm)
- [Create Multibody Macro Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multibody_Macro_Feature_Example_CSharp.htm)

## See Also

- `IFeature.ISetBody3`
- `IFeature.SetBody2`
