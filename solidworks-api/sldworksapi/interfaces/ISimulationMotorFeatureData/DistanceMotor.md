---
type: method
interface: ISimulationMotorFeatureData
member: DistanceMotor
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# ISimulationMotorFeatureData.DistanceMotor

Sets the distance and time for which to operate this motor feature.

## Signature

```csharp
void DistanceMotor(System.Double Displacement, System.Double StartTime, System.Double Duration)
```

## Parameters

- `Displacement` (System.Double): Displacement in degrees
- `StartTime` (System.Double): Start time in seconds
- `Duration` (System.Double): Duration in seconds

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISimulationMotorFeatureData.ConstantSpeedMotor`
- `ISimulationMotorFeatureData.InterpolatedMotor`
- `ISimulationMotorFeatureData.OscillatingMotor`
- `ISimulationMotorFeatureData.Expression`
