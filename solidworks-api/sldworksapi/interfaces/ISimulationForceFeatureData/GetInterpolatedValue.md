---
type: method
interface: ISimulationForceFeatureData
member: GetInterpolatedValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# ISimulationForceFeatureData.GetInterpolatedValue

Gets the interpolated value at the specified time for this Force feature.

## Signature

```csharp
System.Double GetInterpolatedValue(System.Double Time)
```

## Parameters

- `Time` (System.Double): Time at which to get the interpolated value

## Return Value

Interpolated value

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISimulationForceFeatureData.InterpolationScheme`
- `ISimulationForceFeatureData.FunctionInterpolatedValues`
