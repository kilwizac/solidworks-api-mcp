---
type: property
interface: IBreakLine
member: Style
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings]
readonly: false
---

# IBreakLine.Style

Gets or sets the style of the break line in the drawing view.

## Signature

```csharp
System.Int32 Style {get; set;}
```

## Return Value

Break line style as defined in swBreakLineStyle_e

## Remarks

This property might automatically load the model in the view.

To get or set the shape intensity of a jagged cut break line, call IBreakLine::ShapeIntensity.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Create Break View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Broken_View_Example_CSharp.htm)
- [Create Break View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Broken_View_Example_VBNET.htm)
- [Create Break View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Broken_View_Example_VB.htm)
