---
type: method
interface: ISplitBodyFeatureData
member: GetTrimToolsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# ISplitBodyFeatureData.GetTrimToolsCount

Gets the number of trimming surfaces used as trim tools in this Split feature.

## Signature

```csharp
System.Int32 GetTrimToolsCount()
```

## Return Value

Number of trimming surfaces used as trim tools in this Split feature

## Remarks

Call this method before calling ISplitBodyFeatureData::IGetTrimTools to determine the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitBodyFeatureData.TrimTools`
- `ISplitBodyFeatureData.ISetTrimTools`
