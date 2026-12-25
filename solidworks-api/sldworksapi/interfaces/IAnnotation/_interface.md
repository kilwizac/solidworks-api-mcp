---
type: interface
interface: IAnnotation
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IAnnotation

Allows access to notes, weld symbols, datum tags, display dimensions, blocks, cosmetic threads, center marks, centerlines, and other annotation types.

## Remarks

Because IAnnotation is a high-level representation of all annotation types, it provides functions that are generic to all types of annotations. For example, every annotation has a name and position, so IAnnotation provides functions that access this data.

Although IAnnotation has specific lower-level objects (such as INote), it does not have any derived classes in the SOLIDWORKS API. This means that you cannot use an IAnnotation pointer to call functions in the lower-level objects. You also cannot use QueryInterface to obtain the underlying classes. Instead, SOLIDWORKS provides IAnnotation::GetSpecificAnnotation, which accesses underlying objects.

Similarly if you are holding onto a lower-level class, then you can obtain the corresponding IAnnotation object using the GetAnnotation method of that class (see the Accessors list in this topic).

## Examples

- [Get Whether Note Contains Rich-embedded Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Note_Contains_Rich-embedded_Text_Example_VB.htm)
- [Get DimXpert Display Dimensions and Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_CSharp.htm)
- [Get DimXpert Display Dimensions and Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VBNET.htm)
- [Get DimXpert Display Dimensions and Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VB.htm)
- [Select Table Cells (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Table_Cells_Example_CSharp.htm)
- [Select Table Cells (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Table_Cells_Example_VBNET.htm)
- [Select Table Cells (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Table_Cells_Example_VB.htm)

## See Also

- `IModelDocExtension.GetObjectId`

## Accessors

- `IAnnotation.GetNext3`
- `IAnnotationView.Annotations`
- `IAnnotationView.IGetAnnotations`
- `ICenterLine.GetAnnotation`
- `ICenterMark.GetAnnotation`
- `ICenterOfMass.GetAnnotation`
- `ICenterOfMass.IGetAnnotation`
- `ICThread.GetAnnotation`
- `ICThread.IGetAnnotation`
- `IDatumOrigin.GetAnnotation`
- `IDatumTag.GetAnnotation`
- `IDatumTag.IGetAnnotation`
- `IDatumTargetSym.GetAnnotation`
- `IDatumTargetSym.IGetAnnotation`
- `IDisplayDimension.GetAnnotation`
- `IDisplayDimension.IGetAnnotation`
- `IDowelSymbol.GetAnnotation`
- `IDowelSymbol.IGetAnnotation`
- `IGtol.GetAnnotation`
- `ILayer.GetItems`
- `IModelDoc2.GetFirstAnnotation2`
- `IModelDocExtension.GetAnnotations`
- `IModelDocExtension.InsertAnnotationFavorite`
- `IMultiJogLeader.GetAnnotation`
- `IMultiJogLeader.IGetAnnotation`
- `INote.GetAnnotation`
- `INote.IGetAnnotation`
- `IRevisionCloud.GetAnnotation`
- `IRevisionCloud.IGetAnnotation`
- `ISFSymbol.GetAnnotation`
- `ITableAnnotation.GetAnnotation`
- `IView.GetAnnotations`
- `IView.GetFirstAnnotation3`
- `IWeldBead.GetAnnotation`
- `IWeldSymbol.GetAnnotation`
- `IWeldSymbol.IGetAnnotation`
