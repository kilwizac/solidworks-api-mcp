---
type: method
interface: IModelDocExtension
member: Get3DViews
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.Get3DViews

Gets the 3D Views for this part or assembly.

## Signature

```csharp
System.Object Get3DViews()
```

## Return Value

Array of IView3Ds

## Remarks

This method requires that the SOLDWORKS MBD add-in be loaded. (ISldWorks::LoadAddIn)

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IModelDocExtension.Refresh3DViews`
- `IModelDocExtension.Capture3DView`
- `IModelDocExtension.Get3DView`
- `IModelDocExtension.Get3DViewCount`
- `IModelDocExtension.Get3DViewNames`
