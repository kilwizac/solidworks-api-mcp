---
type: property
interface: IDisplayDimension
member: ExtensionLineUseDocumentDisplay
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.ExtensionLineUseDocumentDisplay

Gets or sets whether to use the document settings for extension lines.

## Signature

```csharp
System.Boolean ExtensionLineUseDocumentDisplay {get; set;}
```

## Return Value

True to use the document settings for extension lines, false to not

## Remarks

This property is valid only if IDisplayDimension::ExtensionLineSameAsLeaderStyle is set to false.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Insert Angular Running Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VB.htm)
- [Insert Angular Running Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VBNET.htm)
- [Insert Angular Running Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_CSharp.htm)

## See Also

- `IDisplayDimension.ExtensionLineExtendsFromCenterOfSet`
- `IDisplayDimension.ResetExtensionLineStyle`
- `IDisplayDimension.DisplayAsChain`
- `IDisplayDimension.RunBidirectionally`
- `IDisplayDimension.Jogged`
- `IDisplayDimension.SetLineFontExtensionStyle`
- `IDisplayDimension.SetLineFontExtensionThickness`
