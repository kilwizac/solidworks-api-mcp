---
type: property
interface: ICurveDrivenPatternFeatureData
member: SkippedItemArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ICurveDrivenPatternFeatureData.SkippedItemArray

Gets or sets the skipped items for this curve-driven pattern feature.

## Signature

```csharp
System.Object SkippedItemArray {get; set;}
```

## Return Value

Array of integers representing the skipped items

## Remarks

This array is 0-based. If you skip the third and fifth items, then the array looks like ArrayOut[0]=3 and ArrayOut[1]=5.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ICurveDrivenPatternFeatureData.GetSkippedItemCount`
- `ICurveDrivenPatternFeatureData.IGetSkippedItemArray`
- `ICurveDrivenPatternFeatureData.ISetSkippedItemArray`
