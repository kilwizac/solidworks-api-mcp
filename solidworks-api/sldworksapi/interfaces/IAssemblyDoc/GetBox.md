---
type: method
interface: IAssemblyDoc
member: GetBox
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetBox

Gets the bounding box.

## Signature

```csharp
System.Object GetBox(System.Int32 Options)
```

## Parameters

- `Options` (System.Int32): Type of bounding box as defined by swBoundingBoxOptions_e

## Return Value

Object containing the two diagonal points that bound the component; the array contains 6 doubles (see Remarks)

## Remarks

IMPORTANT: The values returned are approximate and should not be used for comparison
or calculation purposes. Furthermore, the bounding box may vary after rebuilding the model.The resulting box encloses the object, but it might not be the tightest box.

The X, Y, Z points returned by SOLIDWORKS are the lower- and upper-diagonal corners that bound the component with the box sides parallel to the X, Y and Z axes. SOLIDWORKS returns box dimensions that enclose the object and are typically close to the minimum possible size.

The return value is an array of doubles as follows:

[ XCorner1, YCorner1, ZCorner1, XCorner2, YCorner2, ZCorner2 ]

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Assembly Bounding Box Using Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Assembly_Bounding_Box_Using_Assembly_Example_CSharp.htm)
- [Get Assembly Bounding Box Using Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Assembly_Bounding_Box_Using_Assembly_Example_VBNET.htm)
- [Get Assembly Bounding Box Using Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Assembly_Bounding_Box_using_Assembly_Example_VB.htm)
- [Recalculate Bounding Box (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Recalculate_Bounding_Box_Example_CSharp.htm)
- [Recalculate Bounding Box (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Recalculate_Bounding_Box_Example_VBNET.htm)
- [Recalculate Bounding Box (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Recalculate_Bounding_Box_Example_VB.htm)

## See Also

- `IModelDocExtension.GetVisibleBox`
- `IModelDocExtension.RemoveVisibleBox`
- `IModelDocExtension.SetVisibleBox`
- `IAssemblyDoc.IGetBox`
- `IAssemblyDoc.UpdateBox`
- `IBody2.GetBodyBox`
- `IBody2.IGetBodyBox`
- `IComponent2.GetBox`
- `IComponent2.IGetBox`
- `IFace2.GetBox`
- `IFace2.IGetBox`
- `IFeature.GetBox`
- `IFeature.IGetBox`
