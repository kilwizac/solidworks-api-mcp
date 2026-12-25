---
type: method
interface: INote
member: GetBendLineValues
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2007 SP2
categories: [dimensions]
---

# INote.GetBendLineValues

Obsolete. Superseded by INote::GetBendLineValues2.

## Signature

```csharp
System.Boolean GetBendLineValues(ref System.Boolean Up, ref System.Double Angle, ref System.Double Radius, ref MathPoint StartPt, ref MathPoint EndPt)
```

The help page gives `Angle`, `EndPt`, `Radius`, `StartPt` and `Up` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Up` (System.Boolean): True if the bend is up, false if the bend is down
- `Angle` (System.Double): Angle of the bend
- `Radius` (System.Double): Radius of the bend
- `StartPt` (MathPoint): Start point of the bend line
- `EndPt` (MathPoint): End point of the bend line

## Return Value

True if the note is a bend note, false if not

## Availability

SolidWorisk 2007 SP2, Revision Number 15.2

## Examples

- [Get Bend Line Note Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bend_Line_Note_Values_Example_VB.htm)

## See Also

- `INote.IsBendLineNote`
