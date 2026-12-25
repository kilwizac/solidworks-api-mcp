---
type: property
interface: ISimulation3DContactFeatureData
member: MaxDamping
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulation3DContactFeatureData.MaxDamping

Gets or sets the maximum damping coefficient of the boundary of interaction in a 3D Contact feature.

## Signature

```csharp
System.Double MaxDamping {get; set;}
```

## Return Value

Maximum damping coefficient of the boundary of interaction

## Remarks

Available only when ISimulation3DContactFeatureData::UseRestitutionCoefficient and ISimulation3DContactFeatureData::SpecifyMaterial are both false.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

See the ISimulation3DContactFeatureData examples.
