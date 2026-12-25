---
type: property
interface: IPhysicalSimulationMotionStudyProperties
member: GeometricAccuracy
returns: System.Int32
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# IPhysicalSimulationMotionStudyProperties.GeometricAccuracy

Gets or sets the geometric accuracy of this Physical Simulation motion study.

## Signature

```csharp
System.Int32 GeometricAccuracy {get; set;}
```

## Return Value

Geometric accuracy

## Remarks

Physical Simulation creates meshes from curved geometry. The higher the value for Accuracy, the closer to actual geometry the mesh becomes. This makes collision simulation more accurate, but requires more time to compute.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
