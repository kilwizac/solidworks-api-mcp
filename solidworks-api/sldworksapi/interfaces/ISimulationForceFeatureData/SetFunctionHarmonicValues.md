---
type: method
interface: ISimulationForceFeatureData
member: SetFunctionHarmonicValues
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# ISimulationForceFeatureData.SetFunctionHarmonicValues

Sets the harmonic function values for this Force feature.

## Signature

```csharp
System.Boolean SetFunctionHarmonicValues(System.Double Amplitude, System.Double Frequency, System.Double Average, System.Double PhaseShift)
```

## Parameters

- `Amplitude` (System.Double): Amplitude of the function measured peak to peak
- `Frequency` (System.Double): Frequency of the function
- `Average` (System.Double): Average value of the function; the function oscillates about this value
- `PhaseShift` (System.Double): Phase shift for the function

## Return Value

True if the operation succeeds, false if it fails

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISimulationForceFeatureData.GetFunctionHarmonicValues`
- `ISimulationForceFeatureData.GetFunctionStepValues`
- `ISimulationForceFeatureData.SetFunctionStepValues`
- `ISimulationForceFeatureData.FunctionConstantValue`
- `ISimulationForceFeatureData.FunctionExpression`
- `ISimulationForceFeatureData.ForceFunctionType`
