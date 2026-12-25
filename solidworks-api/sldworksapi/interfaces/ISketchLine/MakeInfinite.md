---
type: method
interface: ISketchLine
member: MakeInfinite
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchLine.MakeInfinite

Makes a line infinite.

## Signature

```csharp
System.Boolean MakeInfinite()
```

## Return Value

True if the line is changed to infinite, false if not

## Remarks

When you change a line from finite to infinite, you cannot change it back to finite.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Make Line Infinite (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Line_Infinite_Example_VB.htm)

## See Also

- `ISketchLine.Infinite`
