---
type: property
interface: IDisplayDimension
member: DisplayAsChain
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.DisplayAsChain

Gets or sets whether the extension lines of every dimension in this set of angular running or ordinate dimensions are chained together.

## Signature

```csharp
System.Boolean DisplayAsChain {get; set;}
```

## Return Value

True if extension lines are chained together, false if not

## Remarks

This property applies only to ordinate and angular running dimensions. This method does not affect other types of dimensions.

This property corresponds to:
- Display as chain dimension check box in the Witness/Leader Display panel of the Leaders tab of the Dimension PropertyManager page that appears when you right-click in a drawing and select More Dimensions > Angular Running Dimension.
- Ordinate chain check box in the Witness/Leader Display panel of the Leaders tab of the Dimension PropertyManager page that appears when you right-click in a drawing and select More Dimensions > Ordinate.

After using this property, use IModelView::GraphicsRedraw to redraw the graphics window to see your changes.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Insert Angular Running Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VB.htm)
- [Insert Angular Running Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VBNET.htm)
- [Insert Angular Running Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_CSharp.htm)

## See Also

- `IDisplayDimension.AutoJogOrdinate`
- `IDisplayDimension.Elevation`
- `IDisplayDimension.EndSymbol`
- `IDisplayDimension.GridBubble`
- `IDisplayDimension.Jogged`
- `IDisplayDimension.ExtensionLineExtendsFromCenterOfSet`
- `IDisplayDimension.RunBidirectionally`
- `IDisplayDimension.ExtensionLineSameAsLeaderStyle`
- `IDisplayDimension.ExtensionLineUseDocumentDisplay`
- `IDisplayDimension.ResetExtensionLineStyle`
- `IModelDocExtension.AddOrdinateDimension`
- `IDisplayDimension.SetOrdinateDimensionArrowSize`
- `IDisplayDimension.GetOrdinateDimensionArrowSize`
