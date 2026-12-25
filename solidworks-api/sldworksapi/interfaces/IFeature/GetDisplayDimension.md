---
type: method
interface: IFeature
member: GetDisplayDimension
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [dimensions, features]
---

# IFeature.GetDisplayDimension

Gets the display dimension object for the specified pattern property.

## Signature

```csharp
System.Object GetDisplayDimension(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Pattern property as defined by swFeatureDimensionParameter_e

## Return Value

IDisplayDimension

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Pattern Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Pattern_Display_Dimension_Example_VB.htm)
- [Get Pattern Display Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Pattern_Display_Dimension_Example_VBNET.htm)
- [Get Pattern Display Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Pattern_Display_Dimension_Example_CSharp.htm)

## See Also

- `IFeature.EnumDisplayDimensions`
- `IFeature.GetFirstDisplayDimension`
- `IFeature.GetNextDisplayDimension`
