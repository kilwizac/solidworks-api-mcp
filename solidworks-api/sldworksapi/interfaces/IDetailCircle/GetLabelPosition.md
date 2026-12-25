---
type: method
interface: IDetailCircle
member: GetLabelPosition
returns: void
docset: sldworksapi
deprecated: false
since_version: 2014 SP3
categories: [drawings]
---

# IDetailCircle.GetLabelPosition

Gets the position of the label of this detail circle.

## Signature

```csharp
void GetLabelPosition(out System.Double XPosition, out System.Double YPosition)
```

## Parameters

- `XPosition` (System.Double): x coordinate of the label
- `YPosition` (System.Double): y coordinate of the label

## Availability

SOLIDWORKS 2014 SP3, Revision Number 22.3

## Examples

- [Create Detail Circle and Detail View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_VB.htm)
- [Create Detail Circle and Detail View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_VBNET.htm)
- [Create Detail Circle and Detail View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_CSharp.htm)

## See Also

- `IDetailCircle.SetLabelPosition`
- `IDetailCircle.GetLabel`
