---
type: method
interface: IBreakLine
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [drawings, selections]
---

# IBreakLine.Select

Selects the break line and marks it.

## Signature

```csharp
System.Boolean Select(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True appends the break line to the selection list, false replaces the selection list with this break line
- `Data` (SelectData): Pointer to the ISelectData object

## Return Value

True if the selection is successful, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## Examples

- [Create Break View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Broken_View_Example_CSharp.htm)
- [Create Break View (V.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Broken_View_Example_VBNET.htm)
- [Create Break View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Broken_View_Example_VB.htm)
