---
type: method
interface: IPartingLineFeatureData
member: GetPartingLinesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IPartingLineFeatureData.GetPartingLinesCount

Gets the number of edges used as parting lines.

## Signature

```csharp
System.Int32 GetPartingLinesCount()
```

## Return Value

Number of edges

## Remarks

Call this method before calling IPartingLineFeatureData::IGetPartingLines.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IPartingLineFeatureData.ISetPartingLines`
- `IPartingLineFeatureData.PartingLines`
