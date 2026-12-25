---
type: method
interface: IFeature
member: GetBox
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
---

# IFeature.GetBox

Gets the bounding box for this feature.

## Signature

```csharp
System.Boolean GetBox(ref System.Object BBox)
```

The help page gives `BBox` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `BBox` (System.Object): Array containing the two diagonal points

## Return Value

True if the operation was successful, false if not

## Remarks

IMPORTANT: The values returned are approximate and should not be used for comparison or calculation purposes. Furthermore, the bounding box may vary after rebuilding the model.

The resulting box encloses the object, but it might not be the tightest box.

The two X, Y, Z points returned are the lower- and upper-diagonal corners that bound the feature. The box is aligned with the model coordinate system. The box dimensions enclose the feature. However, the box might not be the minimum bounding box for the model.

The return value is an array of 6 doubles as follows:

[ XCorner1, YCorner1, ZCorner1, XCorner2, YCorner2, ZCorner2 ]

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Bounding Box (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bounding_Box_Example_CSharp.htm)
- [Get Bounding Box (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bounding_Box_Example_VBNET.htm)
- [Get Bounding Box (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bounding_Box_Example_VB.htm)

## See Also

- `IFace2.IGetBox`
- `IBody2.GetBodyBox`
- `IBody2.IGetBodyBox`
- `IAssemblyDoc.GetBox`
- `IAssemblyDoc.IGetBox`
- `IModelDocExtension.GetVisibleBox`
- `IModelDocExtension.RemoveVisibleBox`
- `IModelDocExtension.SetVisibleBox`
- `IFace2.GetBox`
- `IComponent2.GetBox`
- `IComponent2.IGetBox`
