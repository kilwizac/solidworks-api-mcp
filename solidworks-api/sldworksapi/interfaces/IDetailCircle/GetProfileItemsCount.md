---
type: method
interface: IDetailCircle
member: GetProfileItemsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [drawings]
---

# IDetailCircle.GetProfileItemsCount

Gets the number of sketch segments that make up this detail circle profile.

## Signature

```csharp
System.Int32 GetProfileItemsCount()
```

## Return Value

Number of sketch segments that make up this detail circle profile

## Remarks

Call this method before calling IDetailCircle::IGetProfileItems to determine the size of the array.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IDetailCircle.GetProfileItems`
