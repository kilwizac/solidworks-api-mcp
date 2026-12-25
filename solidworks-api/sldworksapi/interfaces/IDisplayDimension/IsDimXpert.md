---
type: method
interface: IDisplayDimension
member: IsDimXpert
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2009 SP0
categories: [dimensions]
---

# IDisplayDimension.IsDimXpert

Obsolete. Superseded by IAnnotation::IsDimXpert.

## Signature

```csharp
System.Boolean IsDimXpert()
```

## Return Value

True if the display dimension is a DimXpert dimension, false if not

## Remarks

Use this method to determine if the display dimension is a DimXpert display dimension. If it is, then use IAnnotation::GetDimXpertFeature to access the DimXpert feature, which provides access to the display dimension information.

DimXpert dimensions can be hidden shown or hidden as a group, which can be important when exporting to a DXF/DWG file.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get DimXpert Display Dimensions and Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_CSharp.htm)
- [Get DimXpert Display Dimensions and Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VBNET.htm)
- [Get DimXpert Display Dimensions and Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VB.htm)

## See Also

- `IAnnotation.IsDimXpert`
