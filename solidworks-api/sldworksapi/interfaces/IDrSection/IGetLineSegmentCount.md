---
type: method
interface: IDrSection
member: IGetLineSegmentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings]
---

# IDrSection.IGetLineSegmentCount

Gets the number of line segments making up this section line.

## Signature

```csharp
System.Int32 IGetLineSegmentCount()
```

## Return Value

Number of line segments in this section line

## Remarks

Use this method to determine the size of the array you need to allocate for the output of IDrSection::IGetLineInfo. The size of the array to allocate is (6 * the value returned by this method).

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrSection.GetLineInfo`
- `IDrSection.ISetLineInfo`
- `IDrSection.SetLineInfo`
- `IView.GetSectionLines`
- `IView.EnumSectionLines`
