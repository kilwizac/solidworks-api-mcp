---
type: method
interface: IMotionStudy
member: CreateDefinition
returns: System.Object
docset: swmotionstudy
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# IMotionStudy.CreateDefinition

Creates the definition for the simulation feature data object.

## Signature

```csharp
System.Object CreateDefinition(System.Int32 Type)
```

## Parameters

- `Type` (System.Int32):

  Type of simulation feature as defined in swFeatureNameID_e:
  - swFmAEMGravity (ISimulationGravityFeatureData)
  - swFmAEMLinearForce (ISimulationForceFeatureData)
  - swFmAEMTorque (ISimulationForceFeatureData)
  - swFmAEMLinearMotor (ISimulationMotorFeatureData)
  - swFmAEMRotationalMotor (ISimulationMotorFeatureData)
  - swFmAEMLinearDamper (ISimulationDamperFeatureData)
  - swFmAEMTorsionalDamper (ISimulationDamperFeatureData)
  - swFmAEM3DContact (ISimulation3DContactFeatureData)
  - swFmAEMLinearMotionSpring (ISimulationSpringFeatureData)
  - swFmAEMTorsionalMotionSpring (ISimulationSpringFeatureData)
  - swFmAEMLinearSpring (ISimulationLinearSpringFeatureData)

## Return Value

Feature data object

## Remarks

You can use this method to define a simulation feature data object that is used by IMotionStudy::CreateFeature to create these simulation features:
- 3DContact
- Damper
- Force
- Gravity
- Motor
- Spring

A motion study must be active when defining and creating a simulation feature. If a motion study is not active, then this method returns null or Nothing.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Add Spring to Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Add_Spring_to_Motion_Study_Example_CSharp.htm)
- [Add Spring to Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Add_Spring_to_Motion_Study_Example_VBNET.htm)
- [Add Spring to Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Add_Spring_to_Motion_Study_Example_VB.htm)
