---
type: property
interface: ILocalSketchPatternFeatureData
member: SkippedItemArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, sketches]
readonly: false
---

# ILocalSketchPatternFeatureData.SkippedItemArray

Gets or sets the array of skipped components in this sketch-driven component pattern feature.

## Signature

```csharp
System.Object SkippedItemArray {get; set;}
```

## Return Value

Array of integers representing skipped components

## Remarks

This array is 0-based. If you skip the third and fifth components, then the array looks like ArrayOut[0]=3 and ArrayOut[1]=5.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ILocalSketchPatternFeatureData.GetSkippedItemCount`
