---
type: method
interface: IPartingLineFeatureData
member: GetPartingLinesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, parts]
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

SOLIDWORKS 2005 SP0 and later

## See Also

- `IPartingLineFeatureData.ISetPartingLines`
- `IPartingLineFeatureData.PartingLines`
