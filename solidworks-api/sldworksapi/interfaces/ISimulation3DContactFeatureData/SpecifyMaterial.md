---
type: property
interface: ISimulation3DContactFeatureData
member: SpecifyMaterial
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulation3DContactFeatureData.SpecifyMaterial

Gets or sets whether to use materials in a 3D Contact feature.

## Signature

```csharp
System.Boolean SpecifyMaterial {get; set;}
```

## Return Value

True to use materials, false to not

## Remarks

Set to false to modify elastic properties:
- ISimulation3DContactFeatureData::Stiffness
- ISimulation3DContactFeatureData::Exponent
- ISimulation3DContactFeatureData::MaxDamping
- ISimulation3DContactFeatureData::Penetration

## Availability

SOLIDWORKS 2009 SP0 and later

## Examples

- [ISimulation3DContactFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISimulation3DContactFeatureData.html)

## See Also

- `ISimulation3DContactFeatureData.MaterialID`
