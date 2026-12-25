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

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

See the IImport3DInterconnectData examples.

## See Also

- `IFeature.GetImportedFeatureParameters`
- `IFeature.SetImportedFeatureParameters`
- `IImport3DInterconnectData`
