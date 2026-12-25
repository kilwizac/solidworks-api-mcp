---
type: property
interface: ICallout
member: TextColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
readonly: false
---

# ICallout.TextColor

Gets or sets the color of the text in the specified row in this callout.

## Signature

```csharp
System.Int32 TextColor(System.Int32 RowID) {get; set;}
```

## Parameters

- `RowID` (System.Int32): Row in callout

## Return Value

System color

## Remarks

You must use a system color; you cannot use any other RGB values. To see system colors, click Tools > Options > Colors in the SOLIDWORKS Design user interface.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15

## Examples

- [Create Multi-row Callouts (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multi-row_Callouts_Example_VB.htm)

## See Also

- `ICallout.OpaqueColor`
