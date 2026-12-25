---
type: method
interface: ISheet
member: GetDrawingZone
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [drawings]
---

# ISheet.GetDrawingZone

Gets the name of the drawing zone for the specified x and y coordinates on the sheet.

## Signature

```csharp
System.String GetDrawingZone(System.Double X, System.Double Y)
```

## Parameters

- `X` (System.Double): x coordinate
- `Y` (System.Double): y coordinate

## Return Value

Name of the drawing zone

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get Name of Drawing Zone (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Name_of_Drawing_Zone_Example_CSharp.htm)
- [Get Name of Drawing Zone (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Name_of_Drawing_Zone_Example_VBNET.htm)
- [Get Name of Drawing Zone (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Name_of_Drawing_Zone_Example_VB.htm)

## See Also

- `IDrawingDoc.NewSheet4`
- `IDrawingDoc.SetupSheet6`
