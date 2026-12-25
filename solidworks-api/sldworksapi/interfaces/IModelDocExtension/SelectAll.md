---
type: method
interface: IModelDocExtension
member: SelectAll
returns: void
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, selections, ui]
---

# IModelDocExtension.SelectAll

Selects all edges in a part, all components in an assembly, or all entities (by default, sketch entities, dimensions, and annotations) in a drawing.

## Signature

```csharp
void SelectAll()
```

## Remarks

This method behaves the same as box selecting everything in the graphics area of a part or assembly document or in a sheet of a drawing document.

To select entities different from the defaults, use selection filters. The See Also section contains links to methods related to selection filters.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Select All in Part, Assembly, or Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_in_Part_Assembly_or_Drawing_Example_CSharp.htm)
- [Select All in Part, Assembly, or Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_in_Part_Assembly_or_Drawing_Example_vbnet.htm)
- [Select All in Part, Assembly, or Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_in_Part_Assembly_or_Drawing_Example_vb.htm)

## See Also

- `IModelDocExtension.MultiSelect`
- `IModelDocExtension.IMultiSelect`
- `IModelDocExtension.SelectByID2`
- `IComponent2.Select4`
- `IBody2.GetEdges`
- `IBody2.IGetEdges`
- `IView.ISelectEntity`
- `IView.SelectEntity`
- `ISldWorks.GetSelectionFilter`
- `ISldWorks.GetSelectionFilters`
- `ISldWorks.IGetSelectionFilters`
- `ISldWorks.IGetSelectionFiltersCount`
- `ISldWorks.ISetSelectionFilters`
- `ISldWorks.SetSelectionFilter`
- `ISldWorks.SetSelectionFilters`
- `ISldWorks.GetApplySelectionFilter`
- `ISldWorks.SetApplySelectionFilter`
- `ISelectData`
- `ISelectionMgr`
- `IAssemblyDoc.SelectComponentsBySize`
