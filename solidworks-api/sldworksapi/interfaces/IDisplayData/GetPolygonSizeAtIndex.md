---
type: method
interface: IDisplayData
member: GetPolygonSizeAtIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [documents]
---

# IDisplayData.GetPolygonSizeAtIndex

Gets the number of array elements returned by IDisplayData::GetPolygonAtIndex and IDisplayData::IGetPolygonAtIndex.

## Signature

```csharp
System.Int32 GetPolygonSizeAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index for the polygon

## Return Value

Number of array elements returned by IDisplayData::GetPolygonAtIndex and IDisplayData::IGetPolygonAtIndex

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDisplayData.GetPolygonCount`
