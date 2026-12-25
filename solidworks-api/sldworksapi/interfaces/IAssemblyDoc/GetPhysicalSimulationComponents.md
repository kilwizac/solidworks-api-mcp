---
type: method
interface: IAssemblyDoc
member: GetPhysicalSimulationComponents
returns: void
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetPhysicalSimulationComponents

Obsolete. Not superseded.

## Signature

```csharp
void GetPhysicalSimulationComponents(System.Double InDuration, out System.Int32 OutCount, out System.Object OutComponents, out System.Object OutTransforms, out System.Object OutStepStartTimes, out System.Object OutStepDurations, out System.Double OutTotalPhysSimDuration)
```

## Parameters

- `InDuration` (System.Double): Total elapsed time for Physical Simulation
- `OutCount` (System.Int32): Size for all returned arrays
- `OutComponents` (System.Object): Array of the IComponent2 objects
- `OutTransforms` (System.Object): Array of the IMathTransform objects
- `OutStepStartTimes` (System.Object): Array of doubles of size outCount; when each step in the Physical Simulation should happen
- `OutStepDurations` (System.Object): Array of doubles of size outCount; how long each step in the Physical Simulation should take
- `OutTotalPhysSimDuration` (System.Double): Total elapsed time Physical Simulation should have taken

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## See Also

- `ISimulation`
- `ISimulationGravityFeatureData`
- `ISimulationLinearSpringFeatureData`
- `ISimulationMotorFeatureData`
