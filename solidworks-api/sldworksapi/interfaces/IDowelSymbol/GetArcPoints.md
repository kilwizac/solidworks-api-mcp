---
type: method
interface: IDowelSymbol
member: GetArcPoints
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [dimensions]
---

# IDowelSymbol.GetArcPoints

Gets the start, mid, and end points (in 2D only) of the arc segment on which this dowel symbol is based.

## Signature

```csharp
System.Object GetArcPoints()
```

## Return Value

Array of start, mid, and end point x and y coordinates

## Remarks

If the arc segment is a complete circle, the start and end points are the same, and the midpoint is at the 180 position.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDowelSymbol.IGetArcPoints`
