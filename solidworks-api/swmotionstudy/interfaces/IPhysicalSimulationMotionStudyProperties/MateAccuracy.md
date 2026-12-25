---
type: property
interface: IPhysicalSimulationMotionStudyProperties
member: MateAccuracy
returns: System.Int32
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# IPhysicalSimulationMotionStudyProperties.MateAccuracy

Gets or sets the mate accuracy for this Physical Simulation motion study.

## Signature

```csharp
System.Int32 MateAccuracy {get; set;}
```

## Return Value

Mate accuracy

## Remarks

This property controls the amount of interpenetration of geometric meshes. A lower value for Accuracy allows more mesh interpenetration. This allows for smother motion, especially in tight-fit situations; for example, a ball rolling in a channel with very little clearance.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
