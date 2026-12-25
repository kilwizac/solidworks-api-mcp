---
type: property
interface: ISimulation3DContactFeatureData
member: StaticFrictionCoefficient
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulation3DContactFeatureData.StaticFrictionCoefficient

Gets or sets the static friction coefficent in a 3D Contact feature.

## Signature

```csharp
System.Double StaticFrictionCoefficient {get; set;}
```

## Return Value

Static friction coefficient

## Remarks

Available only when ISimulation3DContactFeatureData::FrictionOption is swMotionContactFrictionType_e.swMotionContactFrictionFull.

## Availability

SOLIDWORKS 2009 SP0 and later

## Examples

- [ISimulation3DContactFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISimulation3DContactFeatureData.html)

## See Also

- `ISimulation3DContactFeatureData.StaticFrictionVelocity`
