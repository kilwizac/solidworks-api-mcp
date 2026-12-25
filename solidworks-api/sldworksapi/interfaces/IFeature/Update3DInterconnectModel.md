---
type: method
interface: IFeature
member: Update3DInterconnectModel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
---

# IFeature.Update3DInterconnectModel

Updates the model for this 3D Interconnect part or assembly.

## Signature

```csharp
System.Boolean Update3DInterconnectModel()
```

## Return Value

True if model updated successfully, false if not

## Remarks

Before calling this method, use IFeature::Is3DInterconnectUpdateAvailable to determine whether an update is available.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IImport3DInterconnectData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IImport3DInterconnectData.html)

## See Also

- `IImport3DInterconnectData`
