---
type: property
interface: IFeature
member: Is3DInterconnectFeature
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: true
---

# IFeature.Is3DInterconnectFeature

Gets whether this is a 3D Interconnect feature.

## Signature

```csharp
System.Boolean Is3DInterconnectFeature {get;}
```

## Return Value

True if this is a 3D Interconnect feature, false if not

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IImport3DInterconnectData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IImport3DInterconnectData.html)

## See Also

- `IFeature.GetImportedFeatureParameters`
- `IFeature.SetImportedFeatureParameters`
- `IImport3DInterconnectData`
