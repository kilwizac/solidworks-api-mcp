---
type: property
interface: ISimulation3DContactFeatureData
member: RestitutionCoefficient
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulation3DContactFeatureData.RestitutionCoefficient

Gets or sets the coefficient of restitution in a 3D Contact feature.

## Signature

```csharp
System.Double RestitutionCoefficient {get; set;}
```

## Return Value

Coefficient of restitution

## Remarks

Available only when ISimulation3DContactFeatureData::UseRestitutionCoefficient is true.

The restitution coefficient is the ratio of relative velocities of two elastic spheres before and after impact.

## Availability

SOLIDWORKS 2009 SP0 and later

## Examples

- [ISimulation3DContactFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISimulation3DContactFeatureData.html)
