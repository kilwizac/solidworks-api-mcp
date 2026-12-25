---
type: interface
interface: ISimulationSpringFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, features]
---

# ISimulationSpringFeatureData

Allows access to the data that defines a simulation spring feature in SOLIDWORKS Motion studies.

## Remarks

Motion due to motors supersedes motion due to springs. If you have a motor moving a component to the left and a spring pulling a component to the right, the component moves to the left, and the power consumption of the motor increases.

## Examples

- [Add Spring to Motion Study (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spring_to_Motion_Study_Example_CSharp.htm)
- [Add Spring to Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spring_to_Motion_Study_Example_VBNET.htm)
- [Add Spring to Motion Study (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spring_to_Motion_Study_Example_VB.htm)

## See Also

- `ISimulation3DContactFeatureData`
- `ISimulationDamperFeatureData`
- `ISimulationForceFeatureData`
- `ISimulationGravityFeatureData`
- `ISimulationMotorFeatureData`

## Accessors

- `IFeature.GetDefinition`
- `IFeature.IGetDefinition`
- `IMotionStudy.CreateFeature`
