---
type: property
interface: IDisplayDimension
member: EndSymbol
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.EndSymbol

Gets or sets the ordinate dimension end symbol.

## Signature

```csharp
System.Int32 EndSymbol {get; set;}
```

## Return Value

Ordinate dimension end symbol as defined in swOrdDimEndSymbol_e

## Remarks

IDisplayDimension::Elevation controls whether to display an elevation symbol controlled by this property.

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
