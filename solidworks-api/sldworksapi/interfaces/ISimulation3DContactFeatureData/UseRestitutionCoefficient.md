---
type: property
interface: ISimulation3DContactFeatureData
member: UseRestitutionCoefficient
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulation3DContactFeatureData.UseRestitutionCoefficient

Gets or sets whether to use the restitution coefficient instead of impact force in a 3D Contact feature.

## Signature

```csharp
System.Boolean UseRestitutionCoefficient {get; set;}
```

## Return Value

True to use the restitution coefficient, false to use impact force

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

See the ISimulation3DContactFeatureData examples.

## See Also

- `ISimulation3DContactFeatureData.MaxDamping`
- `ISimulation3DContactFeatureData.Exponent`
- `ISimulation3DContactFeatureData.Penetration`
- `ISimulation3DContactFeatureData.RestitutionCoefficient`
- `ISimulation3DContactFeatureData.Stiffness`
