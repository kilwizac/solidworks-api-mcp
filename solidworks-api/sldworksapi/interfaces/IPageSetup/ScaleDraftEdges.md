---
type: property
interface: IPageSetup
member: ScaleDraftEdges
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents, geometry]
readonly: false
---

# IPageSetup.ScaleDraftEdges

Gets or sets whether to scale draft edges when printing a drawing in high quality.

## Signature

```csharp
System.Boolean ScaleDraftEdges {get; set;}
```

## Return Value

True to scale draft edges when printing a drawing in high quality, false to not

## Remarks

This property is only valid when IPageSetup::HighQuality is set to true.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Whether Draft Edges Scaled in Printed Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Draft_Edges_Scaled_in_Printed_Drawing_Example_CSharp.htm)
- [Get Whether Draft Edges Scaled in Printed Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Draft_Edges_Scaled_in_Printed_Drawing_Example_VBNET.htm)
- [Get Whether Draft Edges Scaled in Printed Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Draft_Edges_Scaled_in_Printed_Drawing_Example_VB.htm)
