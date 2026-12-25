---
type: property
interface: IBreakLine
member: ShapeIntensity
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings]
readonly: false
---

# IBreakLine.ShapeIntensity

Gets or sets the shape intensity of a jagged cut break line.

## Signature

```csharp
System.Int32 ShapeIntensity {get; set;}
```

## Return Value

Shape intensity of a jagged cut break line; valid range is 1 (most) to 5 (least) (see Remarks)

## Remarks

Call IBreakLine::Style to determine if this break line is a jagged cut break line.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Insert Jagged Cut Break (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Jagged_Cut_Break_Example_CSharp.htm)
- [Insert Jagged Cut Break (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Jagged_Cut_Break_Example_VBNET.htm)
- [Insert Jagged Cut Break (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Jagged_Cut_Break_Example_VB.htm)
