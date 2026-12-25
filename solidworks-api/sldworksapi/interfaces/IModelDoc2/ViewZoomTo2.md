---
type: method
interface: IModelDoc2
member: ViewZoomTo2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ViewZoomTo2

Zooms to the specified region.

## Signature

```csharp
void ViewZoomTo2(System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2)
```

## Parameters

- `X1` (System.Double): X value for the lower-left point of the zoom area
- `Y1` (System.Double): Y value for the lower- left point of the zoom area
- `Z1` (System.Double): Z value for the lower-left point of the zoom area
- `X2` (System.Double): X value for the upper-right point of the zoom area
- `Y2` (System.Double): Y value for the upper-right point of the zoom area
- `Z2` (System.Double): Z value for the upper-right point of the zoom area

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Zoom To Region (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Zoom_to_Region_Example_VB.htm)

## See Also

- `IModelDoc2.ViewZoomin`
- `IModelDoc2.ViewZoomout`
- `IModelDoc2.ViewZoomto`
- `IModelDoc2.ViewZoomtofit2`
- `IModelDoc2.ViewZoomToSelection`
- `IModelDoc2.ViewOrientationUndo`
- `IModelDoc2.ViewRotate`
- `IModelDoc2.ViewRotateminusx`
- `IModelDoc2.ViewRotateminusy`
- `IModelDoc2.ViewRotateminusz`
- `IModelDoc2.ViewRotateplusx`
- `IModelDoc2.ViewRotateplusy`
- `IModelDoc2.ViewRotateplusz`
- `IModelDoc2.ViewRotXMinusNinety`
- `IModelDoc2.ViewRotXPlusNinety`
- `IModelDoc2.ViewRotYMinusNinety`
- `IModelDoc2.ViewRotYPlusNinety`
- `IModelDocExtension.ViewZoomToSheet`
