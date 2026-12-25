---
type: method
interface: IFeature
member: GetSpecificFeature2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeature.GetSpecificFeature2

Gets the more specific interface to a selected feature.

## Signature

```csharp
System.Object GetSpecificFeature2()
```

## Return Value

Specific interface (see Remarks)

## Remarks

This method gets these interfaces to a corresponding selected feature:

- IAttribute
- IBodyFolder
- IBomFeature
- ICamera
- ICommentFolder
- ICosmeticWeldBeadFolder
- IDetailCircle
- IDrSection
- IFeatureFolder
- IFlatPatternFolder
- ILight
- IMate2
- IMateInPlace

- IMateReference
- IMidSurface3
- IProfileGroupFolder
- IRefAxis
- IReferenceCurve
- IRefPlane
- IRefPoint
- ISelectionSetFolder
- ISensor

- ISheetMetalFolder
- ISketch
- ISketchBlockDefinition
- ISketchBlockInstance
- ISketchPicture
- IStructureSystemFolder
- IWeldmentCutListFeature

| If... | Then... |
|---|---|
| You start with an IFeature object and want to get a more specific object | A call to IFeature::GetSpecificFeature2 is required. If you have the more specific object, then a call to QueryInterface in C++ or an assignment to a IFeature-typed variable allows an application to get back to the IFeature object. |
| You are writing a Dispatch application | You can use IFeature::GetTypeName or IFeature::GetTypeName2 to identify the type of Dispatch object returned so that you can call the appropriate properties and methods for that object. |
| You are writing a COM application | You can use the return value with QueryInterface to determine the object returned. |
| No interface exists or there is no specific object for the type of feature | This method returns Nothing or null. |

For some feature types, this method returns Nothing or null because there is no specific object for that type of feature (e.g., features such as extrusions, lofts, fillets, chamfers, etc.). For these types of features, call IFeature::GetDefinition to get their feature data objects.

For other entities selected in the FeatureManager design tree, you must know its interface in advance and cast the return value of ISelectionMgr::GetSelectedObject6 to the correct interface.

For all functions that return objects, always check whether the return value is Nothing or null before you try to use it.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Spline Points (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline_Points_Example_CPlusPlus_COM.htm)
- [Determine if Sketch Suitable for Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_If_Sketch_Suitable_for_Feature_Example_VB.htm)
- [Find Total Length of Sketch Segments in Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Total_Length_of_Sketch_Segments_in_Sketch_Example_VB.htm)
- [Get Parameters for Reference Axis (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parameters_for_Reference_Axis_Example_VB.htm)
- [Get Sketch Constraints (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Constraints_Example_VB.htm)
- [Insert and Position DXF File in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_VB.htm)
- [Insert DXF File and Add Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimension_Example_VB.htm)
- [Insert Reference Points (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Reference_Points_Example_VB.htm)
- [Get Areas of MidSurface Faces (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_Faces_Example_CSharp.htm)
- [Get Areas of MidSurface Faces (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_FAces_Example_VBNET.htm)
- [Get Areas of MidSurface Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_Faces_Example_VB.htm)
