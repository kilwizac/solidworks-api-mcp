---
type: method
interface: IDisplayDimension
member: GetNameForSelection
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions, selections]
---

# IDisplayDimension.GetNameForSelection

Gets the name of the selected display dimension needed by IModelDocExtension::SelectByID2.

## Signature

```csharp
System.String GetNameForSelection()
```

## Return Value

Name of selected display dimension

## Availability

SOLIDWORKS 2009 FCS, Revision Numbe 17.0

## Examples

- [Get Chamfer Display Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_CSharp.htm)
- [Get Chamfer Display Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VBNET.htm)
- [Get Chamfer Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VB.htm)

## See Also

- `IDimension.GetNameForSelection`
