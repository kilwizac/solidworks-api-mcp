---
type: method
interface: IModelView
member: GetVisibleBox
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# IModelView.GetVisibleBox

Gets the boundaries of the visible model view window.

## Signature

```csharp
System.Object GetVisibleBox()
```

## Return Value

Array of four longs (win_x_min, win-y_min, win_x_max, and win_y_max) in screen pixels indicating the boundaries of the visible model view window; any part of the model view window blocked by the FeatureManager design tree is excluded

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IModelView.IGetVisibleBox`
