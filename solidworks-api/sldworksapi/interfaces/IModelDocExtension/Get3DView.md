---
type: method
interface: IModelDocExtension
member: Get3DView
returns: View3D
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.Get3DView

Gets the 3D View with the specified name for this part or assembly.

## Signature

```csharp
View3D Get3DView(System.String Name)
```

## Parameters

- `Name` (System.String): Name of 3D View to get

## Return Value

IView3D

## Remarks

This method requires that the SOLDWORKS MBD add-in be loaded. (ISldWorks::LoadAddIn)

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IModelDocExtension.Get3DViews`
- `IModelDocExtension.Capture3DView`
- `IModelDocExtension.Refresh3DViews`
- `IModelDocExtension.Get3DViewCount`
- `IModelDocExtension.Get3DViewNames`
