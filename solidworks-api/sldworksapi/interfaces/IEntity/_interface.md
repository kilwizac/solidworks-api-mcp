---
type: interface
interface: IEntity
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IEntity

Allows access to an attribute instance that is stored on an entity.

## Remarks

In Microsoft Visual Studio 2008/MFC 9.0 or later, Microsoft added a new interface called IEntity. Your add-in might not compile if it uses both this interface and the SOLIDWORKS IEntity interface.

Possible errors are:
- error C3121: cannot change GUID for class 'IEntity'
- error C2011: 'IEntity': 'struct' type redefinition
- undefined symbol errors when linking add-ins that do a QueryInterface on IEntity

To avoid errors, you can:
- Include the namespace when declaring an IEntity variable:

```
             SldWorks::IEntity ent
```

- Rename IEntity by adding the rename function to the import of sldworks.tlb:
  #import "sldworks.tlb" rename("IEntity", "SWEntity")

and do any of the following:
- use SWEntity instead of IEntity in your code
- do a QueryInterface using the GUID constant of the renamed interface:

```
                      pFace->QueryInterface(IID_SWEntity, (LPVOID*)&entity);
```

- do a QueryInterface using a GUID lookup of the renamed interface:

```
                      pFace->QueryInterface(__uuidof(SWEntity), (LPVOID*)&entity);
```

## Examples

- [Get Offset Surface Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Offset_Surface_Data_Example_CSharp.htm)
- [Get Offset Surface Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Offset_Surface_Data_Example_VBNET.htm)
- [Get Offset Surface Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Offset_Surface_Data_Example_VB.htm)
- [Select Edges of All Holes on Face (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_CSharp.htm)
- [Select Edges of All Holes on Face (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_VBNET.htm)
- [Select Edges of All Holes on Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_VB.htm)

## Accessors

- `IAttribute.GetEntity`
- `IAttribute.IGetEntity2`
- `IBrokenOutSectionFeatureData.DepthReference`
- `ICoincidentMateFeatureData.EntitiesToMate`
- `IComponent2.GetCorrespondingEntity`
- `IComponent2.IGetCorrespondingEntity`
- `IDraftFeatureData2.GetDraftedEntities`
- `IDraftFeatureData2.IGetDraftedEntities`
- `IEntity.GetSafeEntity`
- `IFaultEntity.Entity`
- `IHoleSeriesFeatureData2.GetHoleBottomMateEntity`
- `IHoleSeriesFeatureData2.IGetHoleBottomMateEntity`
- `IHoleSeriesFeatureData2.GetHoleTopMateEntity`
- `IHoleSeriesFeatureData2.IGetHoleTopMateEntity`
- `IMateReference.ReferenceEntity`
- `IModelDocExtension.GetCorrespondingEntity`
- `IMotionPlotAxisFeatureData.Entities`
- `IPartDoc.GetEntityByName`
- `IPartDoc.IGetEntityByName`
- `IPartDoc.GetNamedEntities`
- `IPartDoc.IGetNamedEntities`
- `ISurfaceOffsetFeatureData.Entities`
- `ISurfaceOffsetFeatureData.IGetEntities`
- `IView.GetCorrespondingEntity`
- `IView.GetVisibleEntities`
- `IView.IGetVisibleEntities`
