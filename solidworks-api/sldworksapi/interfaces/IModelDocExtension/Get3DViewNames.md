---
type: method
interface: IModelDocExtension
member: Get3DViewNames
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.Get3DViewNames

Gets names of the 3D Views in this part or assembly.

## Signature

```csharp
System.Object Get3DViewNames()
```

## Return Value

Array of the names of the 3D Views

## Remarks

This method requires that the SOLDWORKS MBD add-in be loaded. (ISldWorks::LoadAddIn)

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Capture 3D View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Capture_3DView_Example_VB.htm)
- [Capture 3D View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Capture_3DView_Example_VBNET.htm)
- [Capture 3D View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Capture_3DView_Example_CSharp.htm)

## See Also

- `IModelDocExtension.Capture3DView`
- `IModelDocExtension.Refresh3DViews`
- `IModelDocExtension.Get3DView`
- `IModelDocExtension.Get3DViewCount`
- `IModelDocExtension.Get3DViews`
