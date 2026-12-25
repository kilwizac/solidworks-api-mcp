---
type: method
interface: IEntity
member: GetType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [documents]
---

# IEntity.GetType

Gets the type of the entity.

## Signature

```csharp
System.Int32 GetType()
```

## Return Value

Type of entity as defined in swSelectType_e

## Remarks

You can use this method to determine the entity type and the appropriate function calls allowed for the specific type. For example, if this entity is a face, you can call IFace2::GetArea. However, you cannot call IEdge::GetCurve or IEdge::IGetCurve because it is on IEdge object. COM implementations can also use QueryInterface to determine the underlying interface supported by this IEntity object.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Knit Surface Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Knit_Surface_Data_Example_VB.htm)
- [Get Mirror Solid Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Data_Example_VB.htm)
- [Get Component from Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_from_Feature_Example_VB.htm)
- [Get Component from Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_from_Feature_Example_VBNET.htm)
- [Get Component from Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_from_Feature_Example_CSharp.htm)

## See Also

- `IAnnotation.GetAttachedEntities2`
- `IAttribute.GetEntity`
- `IAttribute.IGetEntity2`
- `IAttribute.GetEntityState`
- `IComponent2.GetCorrespondingEntity`
- `IComponent2.IGetCorrespondingEntity`
