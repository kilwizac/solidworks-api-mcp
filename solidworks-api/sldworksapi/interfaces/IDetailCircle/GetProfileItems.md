---
type: method
interface: IDetailCircle
member: GetProfileItems
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [drawings]
---

# IDetailCircle.GetProfileItems

Gets the sketch segments that make up this detail circle profile.

## Signature

```csharp
System.Object GetProfileItems()
```

## Return Value

Array of the sketch segments that make up this detail circle profile

## Remarks

Do not modify the sketch segments returned by this method. This method only provides information about the profile geometry of the detail circle. To modify a detail circle, use IDetailCircle::SetParameters.

## Availability

SOLIDWORKS 2007 FCS, Revision Number

## See Also

- `IDetailCircle.IGetProfileItems`
- `IDetailCircle.GetProfileItemsCount`
