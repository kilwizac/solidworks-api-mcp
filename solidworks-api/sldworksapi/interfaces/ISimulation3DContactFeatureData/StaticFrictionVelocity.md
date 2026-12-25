---
type: property
interface: ISimulation3DContactFeatureData
member: StaticFrictionVelocity
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulation3DContactFeatureData.StaticFrictionVelocity

Gets or sets the static friction velocity in a 3D Contact feature.

## Signature

```csharp
System.Double StaticFrictionVelocity {get; set;}
```

## Return Value

Static friction velocity

## Remarks

Available only when ISimulation3DContactFeatureData::FrictionOption is swMotionContactFrictionType_e.swMotionContactFrictionFull.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

See the ISimulation3DContactFeatureData examples.

## See Also

- `ISimulation3DContactFeatureData.StaticFrictionCoefficient`
