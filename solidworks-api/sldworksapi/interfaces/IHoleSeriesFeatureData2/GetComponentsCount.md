---
type: method
interface: IHoleSeriesFeatureData2
member: GetComponentsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# IHoleSeriesFeatureData2.GetComponentsCount

Gets the number of components in this hole series.

## Signature

```csharp
System.Int32 GetComponentsCount()
```

## Return Value

Number of components in this hole series

## Remarks

Call this method before calling IHoleSeriesFeatureData2::IGetComponents to get the size of the array for that method.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the examples in IHoleSeriesFeatureData2.

## See Also

- `IHoleSeriesFeatureData2.GetComponents`
