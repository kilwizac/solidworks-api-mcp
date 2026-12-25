---
type: property
interface: ISimulationForceFeatureData
member: FunctionInterpolatedValues
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulationForceFeatureData.FunctionInterpolatedValues

Gets or sets the interpolated values for this Force feature.

## Signature

```csharp
System.Object FunctionInterpolatedValues {get; set;}
```

## Return Value

Array of interpolated values (time and force)

## Remarks

SOLIDWORKS interpolates a spline betweeen the data points.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISimulationForceFeatureData.GetInterpolatedValue`
- `ISimulationForceFeatureData.InterpolationScheme`
