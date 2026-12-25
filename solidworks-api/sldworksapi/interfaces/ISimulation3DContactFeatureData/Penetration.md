---
type: property
interface: ISimulation3DContactFeatureData
member: Penetration
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulation3DContactFeatureData.Penetration

Gets or sets the interaction boundary penetration at which the maximum damping value is applied when calculating the impact force in a 3D Contact feature.

## Signature

```csharp
System.Double Penetration {get; set;}
```

## Return Value

Penetration in mechanism's length unit

## Remarks

Available only when ISimulation3DContactFeatureData::UseRestitutionCoefficient and ISimulation3DContactFeatureData::SpecifyMaterial are both false.

## Availability

SOLIDWORKS 2009 SP0 and later

## Examples

- [ISimulation3DContactFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISimulation3DContactFeatureData.html)
