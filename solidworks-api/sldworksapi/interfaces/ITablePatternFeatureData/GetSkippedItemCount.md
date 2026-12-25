---
type: method
interface: ITablePatternFeatureData
member: GetSkippedItemCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# ITablePatternFeatureData.GetSkippedItemCount

Gets the number of skipped items in this table-driven pattern feature.

## Signature

```csharp
System.Int32 GetSkippedItemCount()
```

## Return Value

Number of skipped items

## Remarks

Call this method before calling ITablePatternFeatureData::IGetSkippedItemArray to get the size of the array.

## Availability

SOLIDWORKS 2004 SP0 and later

## See Also

- `ITablePatternFeatureData.IGetSkippedItemArray`
- `ITablePatternFeatureData.ISetSkippedItemArray`
- `ITablePatternFeatureData.SkippedItemArray`
