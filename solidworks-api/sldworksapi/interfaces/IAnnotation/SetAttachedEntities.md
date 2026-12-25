---
type: method
interface: IAnnotation
member: SetAttachedEntities
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [dimensions]
---

# IAnnotation.SetAttachedEntities

Attaches this annotation to the specified entities.

## Signature

```csharp
System.Boolean SetAttachedEntities(System.Object AttachedEnts)
```

## Parameters

- `AttachedEnts` (System.Object): Array of entities to attach this annotation to (see Remarks)

## Return Value

True if the annotation is attached to the entities, false if not

## Remarks

Not all annotations can be attached to a different entity (i.e., face, edge, or vertex). Experiment with this method to determine which annotations can be attached to which entities.

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [Attach Annotation to Entity (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Attach_Annotation_to_Entity_Example_CSharp.htm)
- [Attach Annotation to Entity (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Attach_Annotation_to_Entity_Example_VBNET.htm)
- [Attach Annotation to Entity (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Attach_Annotation_to_Entity_Example_VB.htm)

## See Also

- `IAnnotation.ISetAttachedEntities`
- `IAnnotation.GetAttachedEntities2`
