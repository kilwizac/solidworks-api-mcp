---
type: property
interface: IDisplayDimension
member: Split
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.Split

Gets or sets whether to split a dual dimension above and below an unbroken dimension line (also called a leader).

## Signature

```csharp
System.Boolean Split {get; set;}
```

## Return Value

True to split a dual dimension above and below an unbroken dimension line, false to not

## Remarks

Setting this method to true only affects the following types of dual dimensions when the Split when text position is "Solid Leader, Aligned Text" option is selected in their Tools > Options > Dimensions dialog boxes:
- Arc Length
- Chamfer
- Diameter
- Linear
- Radius

To open the Help topic containing instructions on how to get and set the Split when text position is "Solid Leader, Aligned Text" option programmatically:
1. Click Help > Use SOLIDWORKS Web Help, if this menu item is checked.
2. Click Help > API Help.
3. Type Document.
4. Scroll down to the properties index subentry.
5. Scroll down to the dimensions index sub-subentry.
6. Double-click the type of dimension listed below dimensions whose dual dimension's Split when text position is "Solid Leader, Aligned Text" option you want to get or set.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get Chamfer Display Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_CSharp.htm)
- [Get Chamfer Display Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VBNET.htm)
- [Get Chamfer Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VB.htm)

## See Also

- `IDisplayDimension.GetUseDocDual`
- `IDisplayDimension.SetDual`
