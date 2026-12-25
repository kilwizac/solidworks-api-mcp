---
type: method
interface: IAnnotation
member: GetType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IAnnotation.GetType

Gets the type of the annotation.

## Signature

```csharp
System.Int32 GetType()
```

## Return Value

Type of the annotation as defined in swAnnotationType_e

## Remarks

If this annotation contains only Product and Manufacturing Information (PMI), then this method returns swAnnotationType_e.swPMIOnly. In that case, use IAnnotation::GetPMIType and IAnnotation::GetPMIData to obtain the PMI data associated with this annotation.

This method is useful when the IAnnotation object is obtained with IAnnotation::GetSpecificAnnotation or IAnnotation::IGetSpecificAnnotation.

## Examples

- [Change Text Format (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Text_Format_Example_VB.htm)
- [Get Display Dimensions, GTols, and Surface-finish Symbols (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_Dimensions,_Gtols,_and_Surface-Finish_Symbols_Example_VB.htm)
- [Get Entities Attached to Cosmetic Thread (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Entities_Attached_To_Cosmetic_Thread_Example_VB.htm)
- [Get Types of Entities for Selected Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Types_of_Entities_for_Selected_Dimension_Example_VB.htm)
- [Show Dimensions in Drawing Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Show_Dimensions_in_Drawing_Sheet_Example_VB.htm)
- [Get DimXpert Display Dimensions and Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_CSharp.htm)
- [Get DimXpert Display Dimensions and Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VBNET.htm)
- [Get DimXpert Display Dimensions and Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VB.htm)
