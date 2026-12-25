---
type: property
interface: IMagneticLine
member: EqualSpacing
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IMagneticLine.EqualSpacing

Gets and sets whether to equally space the notes on this magnetic line.

## Signature

```csharp
System.Boolean EqualSpacing {get; set;}
```

## Return Value

True to equally space the notes, false to drag the notes to any location on the magnetic line (see Remarks)

## Remarks

If this property is set to true, then IMagneticLine::AddNote ignores any Position parameter value.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert Magnetic Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_VB.htm)
- [Insert Magnetic Line (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_VBNET.htm)
- [Insert Magnetic Line (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_CSharp.htm)

## See Also

- `IMagneticLine.Angle`
- `IMagneticLine.EndPoint`
- `IMagneticLine.StartPoint`
- `IMagneticLine.Length`
