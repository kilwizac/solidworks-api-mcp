---
type: property
interface: IDisplayDimension
member: LeaderVisibility
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
readonly: false
---

# IDisplayDimension.LeaderVisibility

Gets or sets which leader lines (dimension lines) are visible on a display dimension.

## Signature

```csharp
System.Int32 LeaderVisibility {get; set;}
```

## Return Value

Leader visibility state as defined in swLeaderLineVisibility_e

## Remarks

After using this property, use IModelDoc2::GraphicsRedraw2 to redraw the graphics window to see your changes.

## Examples

- [Get Display Dimension Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_Dimension_Properties_Example_VB.htm)
