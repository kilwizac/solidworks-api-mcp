---
type: property
interface: ISimulation3DContactFeatureData
member: Stiffness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulation3DContactFeatureData.Stiffness

Gets or sets the stiffness at the boundary of interaction between the two parts in a 3D Contact feature.

## Signature

```csharp
System.Double Stiffness {get; set;}
```

## Return Value

Stiffness at the boundary of interaction

## Remarks

Available only when ISimulation3DContactFeatureData::UseRestitutionCoefficient and ISimulation3DContactFeatureData::SpecifyMaterial are both false.

## Availability

SOLIDWORKS 2009 SP0 and later

## Examples

- [ISimulation3DContactFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISimulation3DContactFeatureData.html)
