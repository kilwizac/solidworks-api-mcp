---
type: method
interface: IHoleSeriesFeatureData
member: IGetComponents
returns: Component2
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [features]
---

# IHoleSeriesFeatureData.IGetComponents

Obsolete. Superseded by IHoleSeriesFeatureData2::IGetComponents.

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

Before calling this method, call IHoleSeriesFeatureData::GetComponentsCount to get the value for NCount.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IHoleSeriesFeatureData.GetComponents`
