---
type: property
interface: ISimulation3DContactFeatureData
member: FrictionOption
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulation3DContactFeatureData.FrictionOption

Gets or sets whether contact friction is off, full (static), or dynamic in a 3D Contact feature.

## Signature

```csharp
System.Int32 FrictionOption {get; set;}
```

## Return Value

Friction as defined in swMotionContactFrictionType_e

## Availability

SOLIDWORKS 2009 SP0 and later

## Examples

- [ISimulation3DContactFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISimulation3DContactFeatureData.html)

## See Also

- `ISimulation3DContactFeatureData.DynamicFrictionCoefficient`
- `ISimulation3DContactFeatureData.DynamicFrictionVelocity`
- `ISimulation3DContactFeatureData.StaticFrictionCoefficient`
- `ISimulation3DContactFeatureData.StaticFrictionVelocity`
