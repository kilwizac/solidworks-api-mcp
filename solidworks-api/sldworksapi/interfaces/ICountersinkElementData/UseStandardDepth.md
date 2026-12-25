---
type: property
interface: ICountersinkElementData
member: UseStandardDepth
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# ICountersinkElementData.UseStandardDepth

Gets or sets whether to use the standard offset distance for the end condition of this countersink hole element.

## Signature

```csharp
System.Boolean UseStandardDepth {get; set;}
```

## Return Value

True to use the standard offset distance, false to not (see Remarks)

## Remarks

This property is valid only if IAdvancedHoleFeatureData::UseBaselineDimensions is set to true.

If this property is set to false, then use IAdvancedHoleElementData::OffsetDistance to set the custom offset distance.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IAdvancedHoleElementData.OffsetReverseDirection`
