---
type: method
interface: IComponent2
member: IGetBox
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.IGetBox

Gets the bounding box for component.

## Signature

```csharp
System.Double IGetBox(System.Boolean IncludeRefPlanes, System.Boolean IncludeSketches)
```

## Parameters

- `IncludeRefPlanes` (System.Boolean): True includes reference planes with the returned bounding box, false does not
- `IncludeSketches` (System.Boolean): True includes sketches with the returned bounding box, false does not

## Return Value

Two diagonal points that bound the component; the format is a pointer to an array of 6 doubles

## Remarks

The resulting box encloses the object, but it might not be the tightest box.

The X, Y, Z points returned by SOLIDWORKS are the lower- and upper-diagonal corners that bound the component with the box sides parallel to the X, Y and Z axes. SOLIDWORKS returns box dimensions that enclose the component and are typically close to the minimum possible size.

The return value is an array of doubles as follows:

[ XCorner1, YCorner1, ZCorner1, XCorner2, YCorner2, ZCorner2 ]

It is possible for this method to return S_false for COM or a NULL VARIANT for Dispatch. This occurs if your application calls IComponent2::IGetBox with a component that represented a subassembly and that subassembly is not loaded. Once the subassembly is loaded, SOLIDWORKS returns the correct bounds and IComponent2::IGetBox returns S_OK.

The user interface behavior is the same. When the user selects a subassembly that is not loaded, there is no selection box around the subassembly. However, once the subassembly is loaded, there is a selection box.

IMPORTANT: The values returned are approximate and should not be used for comparison or calculation purposes. Furthermore, the bounding box may vary after rebuilding the model.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IComponent2.GetBox`
- `IModelDocExtension.SetVisibleBox`
- `IModelDocExtension.RemoveVisibleBox`
- `IModelDocExtension.GetVisibleBox`
- `IFeature.GetBox`
- `IFeature.IGetBox`
- `IFace2.GetBox`
- `IFace2.IGetBox`
- `IBody2.GetBodyBox`
- `IBody2.IGetBodyBox`
- `IAssemblyDoc.GetBox`
- `IAssemblyDoc.IGetBox`
