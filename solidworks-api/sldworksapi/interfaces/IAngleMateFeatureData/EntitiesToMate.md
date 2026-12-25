---
type: property
interface: IAngleMateFeatureData
member: EntitiesToMate
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, features]
readonly: false
---

# IAngleMateFeatureData.EntitiesToMate

Gets or sets the entities to mate in this angle mate.

## Signature

```csharp
System.Object EntitiesToMate {get; set;}
```

## Return Value

Array of entities to mate (see Remarks)

## Remarks

You can create angle mates with the following mate entity combinations:

| Mate entity/Mate entity | IRefAxis; (cone, cylinder) | IFace2; (extrusion face, draft is not allowed) | IEdge, IRefAxis, ICenterLine, ISketchLine; (line) | IRefPlane |
|---|---|---|---|---|
| IRefAxis (cone, cylinder) | ● | ● | ● |  |
| IFace2 (extrusion face, draft is not allowed) | ● | ● | ● |  |
| IEdge, IRefAxis, ICenterLine, ISketchLine; (line) | ● | ● | ● |  |
| IRefPlane |  |  |  | ● |

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IAngleMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAngleMateFeatureData.html)
