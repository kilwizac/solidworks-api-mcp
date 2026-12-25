---
type: method
interface: IDetailCircle
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [drawings, selections]
---

# IDetailCircle.Select

Selects the detail circle.

## Signature

```csharp
System.Boolean Select(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean):

  True appends the detail circle to the selection list, false replaces the selection
  list with this detail circle
- `Data` (SelectData): Pointer to the ISelectData object

## Return Value

True if the detail circle is selected, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Create Detail Circle and Detail View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_CSharp.htm)
- [Create Detail Circle and Detail View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_VBNET.htm)
- [Create Detail Circle and Detail View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_VB.htm)
