---
type: property
interface: ISimulation3DContactFeatureData
member: DynamicFrictionVelocity
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulation3DContactFeatureData.DynamicFrictionVelocity

Gets or sets the dynamic friction velocity in a 3D Contact feature.

## Signature

```csharp
System.Double DynamicFrictionVelocity {get; set;}
```

## Return Value

Dynamic friction velocity

## Remarks

Available only when ISimulation3DContactFeatureData::FrictionOption is swMotionContactFrictionType_e.swMotionContactFrictionDynamic.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

See the ISimulation3DContactFeatureData examples.

## See Also

- `ISimulation3DContactFeatureData.DynamicFrictionCoefficient`
