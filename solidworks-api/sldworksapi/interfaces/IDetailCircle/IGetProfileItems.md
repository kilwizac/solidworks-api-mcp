---
type: method
interface: IDetailCircle
member: IGetProfileItems
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [drawings]
---

# IDetailCircle.IGetProfileItems

Gets the sketch segments that make up this detail circle profile.

## Signature

```csharp
SketchSegment IGetProfileItems(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch segments that make up this detail circle profile

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch segments that make up this detail circle profile

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IDetailCircle::GetProfileItemsCount before calling this method to determine the size of the array.

Do not modify the sketch segments returned by this method. This method only provides information about the profile geometry of the detail circle. To modify a detail circle, use IDetailCircle::SetParameters.

## Availability

SOLIDWORKS 2007 FCS, Revision Number

## See Also

- `IDetailCircle.GetProfileItems`
