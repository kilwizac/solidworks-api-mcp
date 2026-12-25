---
type: method
interface: IDrawingDoc
member: CreateBreakOutSection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateBreakOutSection

Creates a broken-out section in a drawing document.

## Signature

```csharp
System.Boolean CreateBreakOutSection(System.Double Depth)
```

## Parameters

- `Depth` (System.Double): Depth of the broken-out section

## Return Value

True if the broken-out section was created, false if not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Create Broken-Out Section (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_BreakOut_Section_Example_VB.htm)
- [Create Broken-Out Section (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_BreakOut_Section_Example_VBNET.htm)
- [Create Broken-Out Section (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_BreakOut_Section_Example_CSharp.htm)

## See Also

- `IDrawingDoc.CreateSectionViewAt4`
- `IDrawingDoc.ICreateSectionViewAt4`
