---
type: method
interface: IFeature
member: Select2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# IFeature.Select2

Selects and marks this feature.

## Signature

```csharp
System.Boolean Select2(System.Boolean Append, System.Int32 Mark)
```

## Parameters

- `Append` (System.Boolean): True appends the feature to the current selection list, false replaces the current selection list
- `Mark` (System.Int32): Value you want to use as a mark; this number is used by functions that require ordered selection

## Return Value

True if the feature was selected, false if not

## Remarks

If an object is already selected with a mark of x and you attempt to select the same object again using this method with Append = true and Mark = y, then that object remains selected with a mark with x. Reselecting a previously selected object does not assign a new mark value.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Numbe 10.0

## Examples

- [Get Plane or Face for Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Plane_or_Face_for_Sketch_Example_VB.htm)
- [Insert DXF File and Add Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimension_Example_VB.htm)
- [Traverse Assembly and Hide All Sketches (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_and_Hide_All_Sketches_Example_VB.htm)
- [Suppress Component Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Suppress_Component_Feature_Example_CSharp.htm)
- [Suppress Component Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Suppress_Component_Feature_Example_VBNET.htm)
- [Suppress Component Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Suppress_Component_Feature_Example_VB.htm)
- [Select Plane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Plane_Example_VB.htm)
- [Select Plane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Plane_Example_VBNET.htm)
- [Select Plane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Plane_Example_CSharp.htm)

## See Also

- `IFeature.DeSelect`
- `IFeature.GetSpecificFeature2`
