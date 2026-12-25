---
type: property
interface: IConcentricMateFeatureData
member: EntitiesToMate
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IConcentricMateFeatureData.EntitiesToMate

Gets or sets the entities to mate in this concentric mate.

## Signature

```csharp
System.Object EntitiesToMate {get; set;}
```

## Return Value

Entities to mate (see Remarks)

## Remarks

You can create concentric mates with the following mate entity combinations:

| Mate entity/Mate entity | IEdge; (arc, circular edge) | IRefAxis, (cone) | IRefAxis, (cylinder) | IEdge, IRefAxis, ICenterLine, ISketchLine; (line) | IRefPoint, IVertex, ISketchPoint | IRefAxis, ISketchPoint, IRefPoint, IVertex; (sphere) |
|---|---|---|---|---|---|---|
| IEdge (arc, circular edge) | ● | ● | ● | ● |  |  |
| IRefAxis (cone) | ● | ● | ● | ● | ● |  |
| IRefAxis (cylinder) | ● | ● | ● | ● | ● | ● |
| IEdge, IRefAxis, ICenterLine, ISketchLine (line) | ● | ● | ● |  |  | ● |
| IRefPoint, IVertex, ISketchPoint |  | ● | ● |  |  | ● |
| IRefAxis, IRefPoint, ISketchPoint, IVertex (sphere) |  |  | ● | ● | ● | ● |

Instead of specifying this property, you can use IModelDocExtension::SelectByID2 to pre-select the entities to mate using Mark = 1. You can pre-select mate entities during mate creation, but not during mate editing.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IConcentricMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IConcentricMateFeatureData.html)
