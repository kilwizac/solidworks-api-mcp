---
type: property
interface: IDisplayDimension
member: ExtensionLineExtendsFromCenterOfSet
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.ExtensionLineExtendsFromCenterOfSet

Gets or sets whether extension lines extend from the center of this set of angular running dimensions.

## Signature

```csharp
System.Boolean ExtensionLineExtendsFromCenterOfSet {get; set;}
```

## Return Value

True if extension lines extend from the center of the set of angular running dimensions, false if they extend from the selection point

## Remarks

This property corresponds to the Extension line extends from center of set check box in the Witness/Leader Display panel of the Leaders tab of the Dimension PropertyManager page that appears when you right-click in a drawing and select More Dimensions > Angular Running Dimension.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Insert Angular Running Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VB.htm)
- [Insert Angular Running Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VBNET.htm)
- [Insert Angular Running Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_CSharp.htm)

## See Also

- `IDisplayDimension.DisplayAsChain`
- `IDisplayDimension.RunBidirectionally`
- `IDisplayDimension.Jogged`
- `IDisplayDimension.ExtensionLineSameAsLeaderStyle`
- `IDisplayDimension.ExtensionLineUseDocumentDisplay`
- `IDisplayDimension.ResetExtensionLineStyle`
- `IDisplayDimension.SetLineFontExtensionStyle`
- `IDisplayDimension.SetLineFontExtensionThickness`
