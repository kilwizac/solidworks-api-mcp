---
type: method
interface: IHoleSeriesFeatureData2
member: IGetComponents
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# IHoleSeriesFeatureData2.IGetComponents

Gets the components in this hole series.

## Signature

```csharp
Component2 IGetComponents(System.Int32 NCount)
```

## Parameters

- `NCount` (System.Int32): Number of components in this hole series

## Return Value

- in-process, unmanaged C++: Pointer to an array of components in this hole series

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IHoleSeriesFeatureData2::GetComponentsCount to get the value for NCount.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IHoleSeriesFeatureData2.GetComponents`
