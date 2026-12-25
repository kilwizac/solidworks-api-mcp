---
type: method
interface: ISimulationMotorFeatureData
member: GetInterpolatedValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# ISimulationMotorFeatureData.GetInterpolatedValue

Gets the interopolated value at the specified time for this motor feature.

## Signature

```csharp
System.Double GetInterpolatedValue(System.Double Time)
```

## Parameters

- `Time` (System.Double): Time for which you want the interpolated value

## Return Value

Interpolated value at the specfied time

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISimulationMotorFeatureData.InterpolatedMotor`
- `ISimulationMotorFeatureData.InterpolationScheme`
