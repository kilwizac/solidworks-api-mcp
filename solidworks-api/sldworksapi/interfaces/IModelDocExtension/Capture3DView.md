---
type: method
interface: IModelDocExtension
member: Capture3DView
returns: View3D
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.Capture3DView

Captures the 3D View of this part or assembly.

## Signature

```csharp
View3D Capture3DView()
```

## Return Value

IView3D

## Remarks

This method requires that the SOLDWORKS MBD add-in be loaded. (ISldWorks::LoadAddIn)

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Capture 3D View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Capture_3DView_Example_VB.htm)
- [Capture 3D View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Capture_3DView_Example_VBNET.htm)
- [Capture 3D View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Capture_3DView_Example_CSharp.htm)

## See Also

- `IModelDocExtension.Get3DView`
- `IModelDocExtension.Get3DViews`
- `IModelDocExtension.Refresh3DViews`
- `IModelDocExtension.Get3DViewCount`
- `IModelDocExtension.Get3DViewNames`
