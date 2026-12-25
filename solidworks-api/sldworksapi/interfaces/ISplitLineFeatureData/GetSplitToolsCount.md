---
type: method
interface: ISplitLineFeatureData
member: GetSplitToolsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ISplitLineFeatureData.GetSplitToolsCount

Gets the number of tools used to make the split.

## Signature

```csharp
System.Int32 GetSplitToolsCount()
```

## Return Value

Number of tools used to make the split

## Remarks

Call this method before calling ISplitLineFeatureData::IGetSplitTools to determine the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.ISetSplitTools`
- `ISplitLineFeatureData.SplitTools`
