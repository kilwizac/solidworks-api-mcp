---
type: method
interface: IFeature
member: GetImportedFeatureParameters
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, file-io]
---

# IFeature.GetImportedFeatureParameters

Gets the data object for this 3D Interconnect part or assembly.

## Signature

```csharp
System.Int32 GetImportedFeatureParameters(out System.Object DataObj)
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
