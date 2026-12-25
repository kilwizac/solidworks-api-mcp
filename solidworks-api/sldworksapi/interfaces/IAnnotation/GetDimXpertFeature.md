---
type: method
interface: IAnnotation
member: GetDimXpertFeature
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [dimensions, features]
---

# IAnnotation.GetDimXpertFeature

Gets the DimXpert feature associated with this annotation.

## Signature

```csharp
System.Object GetDimXpertFeature()
```

## Return Value

DimXpert feature

## Remarks

If an annotation is a display dimension, then use IAnnotation::IsDimXpert to determine if it is a DimXpert annotation. If it is, then use IAnnotation::GetDimXpertFeature to access the DimXpert feature, which provides access to the display dimension information.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Display Dimensions and Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_CSharp.htm)
- [Get DimXpert Display Dimensions and Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VBNET.htm)
- [Get DimXpert Display Dimensions and Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VB.htm)

## See Also

- `IDisplayDimension.IsDimXpert`
