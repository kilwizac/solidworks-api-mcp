---
type: property
interface: IModelDoc2
member: ISelectionManager
returns: SelectionMgr
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, selections, ui]
readonly: true
---

# IModelDoc2.ISelectionManager

Gets the ISelectionMgr object for this document, which makes the currently selected object available.

## Signature

```csharp
SelectionMgr ISelectionManager {get;}
```

## Return Value

ISelectionMgr object

## Remarks

ISelectionMgr objects are transient because they are invalid as soon as another selection is made. So, do not hold on to these pointers for any length of time.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
- [Deselect Every Other Selected Object (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Deselect_Every_Other_Selected_Object_Example_CPlusPlus_COM.htm)
- [Display of Item in FeatureManager Design Tree (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Display_of_Item_in_Feature_Manager_Example_CPlusPlus_COM.htm)
- [Get Curve Spline Points (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Curve_Spline_Points_Example_CPlusPlus_COM.htm)
- [Get Parent Features (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parent_Features_Example_CPlusPlus_COM.htm)
- [Get Selected Feature (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selected_Feature_Example_CPlusPlus_COM.htm)
- [Get Sketch Segment Constraints (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Segment_Constraints_Example_CPlusPlus_COM.htm)
- [Get Spline Points (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline_Points_Example_CPlusPlus_COM.htm)

## See Also

- `IModelDoc2.SelectionManager`
