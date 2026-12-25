---
type: method
interface: IModelDoc2
member: ViewRotateminusy
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ViewRotateminusy

Dynamically rotates the view around y in a negative direction with the current increment.

## Signature

```csharp
void ViewRotateminusy()
```

## Remarks

To increase the speed of dynamic view changes with hidden-edge display or hidden-grey display, use IModelView::StartDynamics and IModelView::StopDynamics.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Rotate Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Model_Example_VB.htm)
- [Rotate Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Model_Example_VBNET.htm)
- [Rotate Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Model_Example_CSharp.htm)

## See Also

- `IModelDoc2.ViewOrientationUndo`
- `IModelDoc2.ViewRotate`
- `IModelDoc2.ViewRotateminusx`
- `IModelDoc2.ViewRotateminusz`
- `IModelDoc2.ViewRotateplusx`
- `IModelDoc2.ViewRotateplusy`
- `IModelDoc2.ViewRotateplusz`
- `IModelDoc2.ViewRotXMinusNinety`
- `IModelDoc2.ViewRotXPlusNinety`
- `IModelDoc2.ViewRotYMinusNinety`
- `IModelDoc2.ViewRotYPlusNinety`
- `IModelDoc2.ViewZoomin`
- `IModelDoc2.ViewZoomout`
- `IModelDoc2.ViewZoomTo2`
- `IModelDoc2.ViewZoomtofit2`
- `IModelDoc2.ViewZoomToSelection`
- `IModelDoc2.ViewZoomto`
- `IModelDocExtension.ViewZoomToSheet`
