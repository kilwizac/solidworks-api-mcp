---
type: method
interface: ISimulationMotorFeatureData
member: InterpolatedMotor
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# ISimulationMotorFeatureData.InterpolatedMotor

Sets the drive type and interpolation scheme for this motor feature.

## Signature

```csharp
void InterpolatedMotor(System.Int32 DriveType, System.Int32 InterpolationScheme)
```

## Parameters

- `DriveType` (System.Int32): Drive type as defined in swSimulationMotorDriveType_e
- `InterpolationScheme` (System.Int32): Interpolation scheme

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Linear Motor Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Linear_Motor_Feature_Example_VB.htm)

## See Also

- `ISimulationMotorFeatureData.GetInterpolatedValue`
- `ISimulationMotorFeatureData.InterpolationScheme`
- `ISimulationMotorFeatureData.ConstantSpeedMotor`
- `ISimulationMotorFeatureData.DistanceMotor`
- `ISimulationMotorFeatureData.OscillatingMotor`
- `ISimulationMotorFeatureData.Expression`
