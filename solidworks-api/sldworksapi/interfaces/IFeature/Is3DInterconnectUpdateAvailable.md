---
type: property
interface: IFeature
member: Is3DInterconnectUpdateAvailable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: true
---

# IFeature.Is3DInterconnectUpdateAvailable

Gets whether an update is available for this 3D Interconnect part or assembly.

## Signature

```csharp
System.Boolean Is3DInterconnectUpdateAvailable {get;}
```

## Return Value

True if an update is available, false if not

## Remarks

If this property is true, use IFeature::Update3DInterconnectModel to update the imported feature or component.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IImport3DInterconnectData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IImport3DInterconnectData.html)

## See Also

- `IImport3DInterconnectData`
