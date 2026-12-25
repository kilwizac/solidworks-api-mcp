---
type: property
interface: IDistanceMateFeatureData
member: MaximumDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IDistanceMateFeatureData.MaximumDistance

Gets or sets the maximum distance of this limit distance mate.

## Signature

```csharp
System.Double MaximumDistance {get; set;}
```

## Return Value

Maximum distance

## Remarks

This property is valid only if IDistanceMateFeatureData::IsAdvancedMate is set to true.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

See the IDistanceMateFeatureData examples.

## See Also

- `IDistanceMateFeatureData.Distance`
