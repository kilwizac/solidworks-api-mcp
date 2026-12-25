---
type: method
interface: IFeature
member: SetImportedFeatureParameters
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, file-io]
---

# IFeature.SetImportedFeatureParameters

Sets the data object for this 3D Interconnect part or assembly.

## Signature

```csharp
System.Int32 SetImportedFeatureParameters(System.Object DataObj)
```

## Parameters

- `DataObj` (System.Object): IImport3DInterconnectData

## Return Value

Error codes as defined in sw3DInterconnectImportErrors_e

## Remarks

Before calling this method, use IFeature::Is3DInterconnectFeature to ensure that this is a 3D Interconnect feature.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IImport3DInterconnectData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IImport3DInterconnectData.html)
