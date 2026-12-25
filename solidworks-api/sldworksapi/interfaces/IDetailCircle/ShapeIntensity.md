---
type: property
interface: IDetailCircle
member: ShapeIntensity
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings]
readonly: false
---

# IDetailCircle.ShapeIntensity

Gets or sets the shape intensity of the jagged outline in the detail view.

## Signature

```csharp
System.Int32 ShapeIntensity {get; set;}
```

## Return Value

Shape intensity of the jagged outline; valid range is 1 (most) to 5 (least) (see Remarks)

## Remarks

This property is only available when IDetailCircle::JaggedOutline is true and IDetailCircle::NoOutline is false.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create Detail Circle and Detail View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_CSharp.htm)
- [Create Detail Circle and Detail View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_VBNET.htm)
- [Create Detail Circle and Detail View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_VB.htm)
