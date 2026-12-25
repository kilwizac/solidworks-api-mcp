---
type: method
interface: IModelView
member: GetViewPlaneDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IModelView.GetViewPlaneDistance

Gets the model view plane distance for perspective viewing.

## Signature

```csharp
System.Double GetViewPlaneDistance()
```

## Return Value

Distance from the eye point to the view plane

## Remarks

The value returned is in pixels and represents the distance from the eye point to the view plane (the front of the object). The view plane distance is affected by the view scale.

## See Also

- `IModelView.AddPerspective`
- `IModelView.GetEyePoint`
- `IModelView.GetIsoPlaneDistance`
- `IModelView.HasPerspective`
- `IModelView.IGetEyePoint`
- `IModelView.ISetEyePoint`
- `IModelView.SetEyePoint`
- `IModelView.RemovePerspective`
- `IModelView.Scale2`
