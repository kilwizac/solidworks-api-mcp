---
type: property
interface: ISimulationForceFeatureData
member: InterpolationScheme
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulationForceFeatureData.InterpolationScheme

Gets the interopolation scheme for this Force feature.

## Signature

```csharp
System.Int32 InterpolationScheme {get; set;}
```

## Return Value

Interpolation scheme as defined by swInterpolationType_e

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISimulationForceFeatureData.GetInterpolatedValue`
- `ISimulationForceFeatureData.FunctionInterpolatedValues`
