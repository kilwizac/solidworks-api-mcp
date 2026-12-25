---
type: property
interface: IDisplayDimension
member: ExtensionLineSameAsLeaderStyle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.ExtensionLineSameAsLeaderStyle

Gets or sets whether to use leader line styles for extension line styles.

## Signature

```csharp
System.Boolean ExtensionLineSameAsLeaderStyle {get; set;}
```

## Return Value

True to use leader line styles for extension line styles, false to not

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Insert Angular Running Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VB.htm)
- [Insert Angular Running Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VBNET.htm)
- [Insert Angular Running Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_CSharp.htm)

## See Also

- `IDisplayDimension.ExtensionLineExtendsFromCenterOfSet`
- `IDisplayDimension.ExtensionLineUseDocumentDisplay`
- `IDisplayDimension.ResetExtensionLineStyle`
- `IDisplayDimension.DisplayAsChain`
- `IDisplayDimension.RunBidirectionally`
- `IDisplayDimension.Jogged`
- `IDisplayDimension.SetLineFontExtensionStyle`
- `IDisplayDimension.SetLineFontExtensionThickness`
