---
type: method
interface: ISplitLineFeatureData
member: GetSplitTargetsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ISplitLineFeatureData.GetSplitTargetsCount

Gets the number of faces or bodies to split.

## Signature

```csharp
System.Int32 GetSplitTargetsCount()
```

## Return Value

Number of faces or bodies to split

## Remarks

Call this method before calling ISplitLineFeatureData::IGetSplitTargets to get the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.ISetSplitTargets`
- `ISplitLineFeatureData.SplitTargets`
- `ISplitLineFeatureData.SplitAll`
