---
type: method
interface: IFace2
member: IGetBox
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IGetBox

Gets the box boundaries for this face.

## Signature

```csharp
System.Double IGetBox()
```

## Return Value

Two diagonal points that bound the component in the form of a pointer to an array of 6 doubles

## Remarks

IMPORTANT: The values returned are approximate and should not be used for comparison or calculation purposes. Furthermore, the bounding box may vary after rebuilding the model.

The resulting box encloses the object, but it might not be the tightest box.

This method returns X,Y,Z points that are the lower and upper diagonal corners that bound the face with the box sides parallel to the X, Y and Z axes. The box dimensions enclose the face and are typically close to the minimum possible size, but this is not guaranteed.

The return value is an array of doubles as follows:

```
[ XCorner1, YCorner1, ZCorner1, XCorner2, YCorner2, ZCorner2 ]
```

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.GetBox`
- `IAssemblyDoc.GetBox`
- `IAssemblyDoc.IGetBox`
- `IBody2.GetBodyBox`
- `IBody2.IGetBodyBox`
- `IComponent2.GetBox`
- `IComponent2.IGetBox`
- `IFeature.GetBox`
- `IFeature.IGetBox`
- `IModelDocExtension.SetVisibleBox`
- `IModelDocExtension.RemoveVisibleBox`
- `IModelDocExtension.GetVisibleBox`
