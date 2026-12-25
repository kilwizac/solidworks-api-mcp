---
type: method
interface: ISplitBodyFeatureData
member: GetSplitBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# ISplitBodyFeatureData.GetSplitBodiesCount

Gets the number of split bodies in this Split feature.

## Signature

```csharp
System.Int32 GetSplitBodiesCount()
```

## Return Value

Number of split bodies

## Remarks

Call this method before calling ISplitBodyFeatureData::IGetSplitBodies to determine the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitBodyFeatureData.GetSplitBodies`
- `ISplitBodyFeatureData.ISetSplitBodies`
- `ISplitBodyFeatureData.SetSplitBodies`
