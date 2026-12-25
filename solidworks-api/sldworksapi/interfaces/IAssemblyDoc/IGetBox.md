---
type: method
interface: IAssemblyDoc
member: IGetBox
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.IGetBox

Gets the bounding box.

## Signature

```csharp
System.Double IGetBox(System.Int32 Options)
```

## Parameters

- `Options` (System.Int32): Type of bounding box as defined by swBoundingBoxOptions_e

## Return Value

Two diagonal points that bound the object; the format is a pointer to an array of 6 doubles (see Remarks)

## Remarks

IMPORTANT: The values returned are approximate and should not be used for comparison or calculation purposes. Furthermore, the bounding box may vary after rebuilding the model.The resulting box encloses the object, but it might not be the tightest box.

The X, Y, Z points returned by SOLIDWORKS are the lower- and upper-diagonal corners that bound the component with the box sides parallel to the X, Y and Z axes. SOLIDWORKS returns box dimensions that enclose the object and are typically close to the minimum possible size.

The return value is an array of doubles as follows:

[ XCorner1, YCorner1, ZCorner1, XCorner2, YCorner2, ZCorner2 ]

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IAssemblyDoc.GetBox`
- `IComponent2.GetBox`
- `IModelDocExtension.GetVisibleBox`
- `IModelDocExtension.RemoveVisibleBox`
- `IModelDocExtension.SetVisibleBox`
- `IAssemblyDoc.UpdateBox`
- `IFeature.GetBox`
- `IFeature.IGetBox`
- `IFace.GetBox`
- `IFace.IGetBox`
- `IComponent2.IGetBox`
- `IBody2.GetBodyBox`
- `IBody2.IGetBodyBox`
