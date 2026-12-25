---
type: method
interface: ISimulationForceFeatureData
member: GetFunctionHarmonicValues
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# ISimulationForceFeatureData.GetFunctionHarmonicValues

Gets the harmonic function values for this Force feature.

## Signature

```csharp
System.Boolean GetFunctionHarmonicValues(out System.Double Amplitude, out System.Double Frequency, out System.Double Average, out System.Double PhaseShift)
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

- `ISimulationForceFeatureData.SetFunctionHarmonicValues`
- `ISimulationForceFeatureData.GetFunctionStepValues`
- `ISimulationForceFeatureData.SetFunctionStepValues`
- `ISimulationForceFeatureData.FunctionConstantValue`
- `ISimulationForceFeatureData.FunctionExpression`
- `ISimulationForceFeatureData.ForceFunctionType`
