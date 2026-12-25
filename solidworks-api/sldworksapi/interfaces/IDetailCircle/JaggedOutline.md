---
type: property
interface: IDetailCircle
member: JaggedOutline
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings]
readonly: false
---

# IDetailCircle.JaggedOutline

Gets or sets whether to show a jagged outline in the detail view.

## Signature

```csharp
System.Boolean JaggedOutline {get; set;}
```

## Return Value

True to show a jagged outline in the detail view, false to not (see Remarks)

## Remarks

This property is only available when IDetailCircle::NoOutline is false.

To set the intensity of the jagged outline, call IDetailCircle::ShapeIntensity.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create Detail Circle and Detail View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_CSharp.htm)
- [Create Detail Circle and Detail View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_VBNET.htm)
- [Create Detail Circle and Detail View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_VB.htm)
