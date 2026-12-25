---
type: method
interface: ISimulationForceFeatureData
member: SetFunctionStepValues
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# ISimulationForceFeatureData.SetFunctionStepValues

Sets the step function, whose magnitude transitions smoothly from one value to another value, for this Force feature.

## Signature

```csharp
System.Boolean SetFunctionStepValues(System.Double F1InitialValue, System.Double T1StartStepTime, System.Double F2InitialValue, System.Double T2EndStepTime)
```

## Parameters

- `F1InitialValue` (System.Double): Value of the function before the step
- `T1StartStepTime` (System.Double): Time at which the step begins
- `F2InitialValue` (System.Double): Value of the function after the step
- `T2EndStepTime` (System.Double): Time at which the step ends

## Return Value

True if the operation succeeds, false if it fails

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISimulationForceFeatureData.GetFunctionStepValues`
- `ISimulationForceFeatureData.GetFunctionHarmonicValues`
- `ISimulationForceFeatureData.SetFunctionHarmonicValues`
- `ISimulationForceFeatureData.FunctionConstantValue`
- `ISimulationForceFeatureData.FunctionExpression`
- `ISimulationForceFeatureData.ForceFunctionType`
