---
type: property
interface: IDisplayDimension
member: Elevation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.Elevation

Gets or sets whether to display an elevation symbol, which is controlled by IDisplayDimension::EndSymbol, at the end of ordinate dimension extension lines.

## Signature

```csharp
System.Boolean Elevation {get; set;}
```

## Return Value

True to display elevation symbol, false to not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Display Elevation Symbol (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Display_Elevation_Symbol_Example_VB.htm)

## See Also

- `IDisplayDimension.Jogged`
- `IDisplayDimension.GridBubble`
- `IDisplayDimension.AutoJogOrdinate`
- `IDisplayDimension.DisplayAsChain`
- `IModelDocExtension.AddOrdinateDimension`
- `IDisplayDimension.GetOrdinateDimensionArrowSize`
- `IDisplayDimension.SetOrdinateDimensionArrowSize`
