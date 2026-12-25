---
type: method
interface: INote
member: GetBendLineValues2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [dimensions]
---

# INote.GetBendLineValues2

Gets the values of a bend line note.

## Signature

```csharp
System.Boolean GetBendLineValues2(ref System.Boolean Up, ref System.Double Angle, ref System.Double Radius, ref System.Object Points)
```

The help page gives `Angle`, `Points`, `Radius` and `Up` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Up` (System.Boolean): True if the bend is up, false if the bend is down
- `Angle` (System.Double): Angle of the bend
- `Radius` (System.Double): Radius of the bend
- `Points` (System.Object): Array of doubles (see Remarks)

## Return Value

True if the note is a bend note, false if not

## Remarks

Points will contain six (6) doubles (three (3) each for the start point and endpoint), one set for each segment in the bend line:

[ x, y, z, x, y, z ]

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IMathPoint`
