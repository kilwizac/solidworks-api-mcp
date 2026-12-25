---
type: property
interface: IDisplayDimension
member: Jogged
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.Jogged

Gets or sets whether this ordinate or angular running dimension is jogged.

## Signature

```csharp
System.Boolean Jogged {get; set;}
```

## Return Value

True if dimension is jogged, false if it is not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Insert Angular Running Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VB.htm)
- [Insert Angular Running Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VBNET.htm)
- [Insert Angular Running Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_CSharp.htm)

## See Also

- `IDisplayDimension.AutoJogOrdinate`
- `IDisplayDimension.DisplayAsChain`
- `IDisplayDimension.Elevation`
- `IDisplayDimension.EndSymbol`
- `IDisplayDimension.GridBubble`
- `IDisplayDimension.ExtensionLineExtendsFromCenterOfSet`
- `IDisplayDimension.RunBidirectionally`
- `IDisplayDimension.ExtensionLineSameAsLeaderStyle`
- `IDisplayDimension.ExtensionLineUseDocumentDisplay`
- `IDisplayDimension.ResetExtensionLineStyle`
- `IModelDocExtension.AddOrdinateDimension`
- `IDisplayDimension.SetOrdinateDimensionArrowSize`
- `IDisplayDimension.GetOrdinateDimensionArrowSize`
