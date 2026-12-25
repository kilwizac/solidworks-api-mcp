---
type: property
interface: IModelDoc2
member: SelectionManager
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, selections, ui]
readonly: false
---

# IModelDoc2.SelectionManager

Gets the ISelectionMgr object for this document, which makes the currently selected object available.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Object SelectionManager {get; set;}
```

## Remarks

ISelectionMgr objects are transient because they are invalid as soon as another selection is made. So, do not hold on to these pointers for any length of time.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Object's Persistent Reference ID (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Object_s_Persistent_Reference_ID_Example_CPlusPlus_COM.htm)
- [Create Plane Thru 3 Points In-context (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Plane_Thru_3_Points_In-context_Example_VB.htm)
- [Determine If Sketch Suitable for Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_If_Sketch_Suitable_for_Feature_Example_VB.htm)
- [Find Total Length of Sketch Segments in Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Total_Length_of_Sketch_Segments_in_Sketch_Example_VB.htm)
- [Create Equation-driven Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_CSharp.htm)
- [Create Equation-driven Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VBNET.htm)
- [Create Equation-driven Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VB.htm)

## See Also

- `IModelDoc2.ISelectionManager`
