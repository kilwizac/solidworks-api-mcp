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

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

See the IImport3DInterconnectData examples.

## See Also

- `IImport3DInterconnectData`
