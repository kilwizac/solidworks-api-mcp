---
type: property
interface: ICallout
member: Label2
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
readonly: false
---

# ICallout.Label2

Gets or sets the text for the label in the specified row of this callout.

## Signature

```csharp
System.String Label2(System.Int32 RowID) {get; set;}
```

## Parameters

- `RowID` (System.Int32): Row for label

## Return Value

Text for label

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15

## Examples

- [Create Multi-row Callouts (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multi-row_Callouts_Example_VB.htm)
- [Create a Callout Independent of a Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_CSharp.htm)
- [Create a Callout Independent of a Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VBNET.htm)
- [Create a Callout Independent of a Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VB.htm)

## See Also

- `ICallout.SkipColon`
