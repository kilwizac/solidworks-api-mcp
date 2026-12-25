---
type: method
interface: IDraftFeatureData2
member: GetPartingLinesCount
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IDraftFeatureData2.GetPartingLinesCount

Gets the number of parting lines for this draft feature.

## Signature

```csharp
System.Int16 GetPartingLinesCount()
```

## Return Value

Number of parting lines

## Remarks

Call this method before calling IDraftFeatureData2::IGetPartingLines to determine the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDraftFeatureData2.ISetPartingLines`
- `IDraftFeatureData2.PartingLines`
