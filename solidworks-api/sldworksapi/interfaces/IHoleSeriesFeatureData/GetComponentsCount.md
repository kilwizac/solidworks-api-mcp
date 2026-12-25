---
type: method
interface: IHoleSeriesFeatureData
member: GetComponentsCount
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [features]
---

# IHoleSeriesFeatureData.GetComponentsCount

Obsolete. Superseded by IHoleSeriesFeatureData2::GetComponentsCount.

## Signature

```csharp
System.Int32 GetComponentsCount()
```

## Return Value

Number of components in this hole series

## Remarks

Call this method before calling IHoleSeriesFeatureData::IGetComponents to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IHoleSeriesFeatureData.GetComponents`
