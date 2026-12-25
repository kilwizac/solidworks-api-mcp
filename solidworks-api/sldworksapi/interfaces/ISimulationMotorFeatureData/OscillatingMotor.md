---
type: method
interface: ISimulationMotorFeatureData
member: OscillatingMotor
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# ISimulationMotorFeatureData.OscillatingMotor

Sets the displacement and frequency for oscillating motion for this motor feature.

## Signature

```csharp
void OscillatingMotor(System.Double Displacement, System.Double Frequency)
```

## Parameters

- `Displacement` (System.Double): Displacement in degrees
- `Frequency` (System.Double): Frequency in Hz

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISimulationMotorFeatureData.ConstantSpeedMotor`
- `ISimulationMotorFeatureData.DistanceMotor`
- `ISimulationMotorFeatureData.InterpolatedMotor`
- `ISimulationMotorFeatureData.Expression`
